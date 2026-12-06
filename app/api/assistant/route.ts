const MAX_REQUEST_BYTES = 8 * 1024 * 1024;
const MAX_REQUEST_BODY_BYTES = MAX_REQUEST_BYTES + 64 * 1024;
const MAX_QUESTION_LENGTH = 4000;
const REQUEST_TIMEOUT_MS = 30_000;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 10;

type RateLimitEntry = { count: number; expiresAt: number };
const rateLimits = new Map<string, RateLimitEntry>();

const allowedFileTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function isRateLimited(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const clientId = request.headers.get("x-real-ip") || forwardedFor || "unknown";
  const now = Date.now();
  const current = rateLimits.get(clientId);

  if (rateLimits.size >= 5000) {
    for (const [key, entry] of rateLimits) {
      if (entry.expiresAt <= now) rateLimits.delete(key);
    }
  }

  if (!current || current.expiresAt <= now) {
    rateLimits.set(clientId, { count: 1, expiresAt: now + WINDOW_MS });
    return false;
  }

  current.count += 1;
  return current.count > MAX_REQUESTS_PER_WINDOW;
}

async function readFormData(request: Request) {
  const contentType = request.headers.get("content-type");
  if (!contentType?.startsWith("multipart/form-data")) {
    throw new Error("Invalid form content type");
  }

  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing request body");

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_REQUEST_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("Request body too large");
    }
    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new Response(body, { headers: { "content-type": contentType } }).formData();
}

export async function GET() {
  return Response.json({ configured: Boolean(process.env.OPENAI_API_KEY) });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const requestHost = (request.headers.get("x-forwarded-host") || request.headers.get("host"))?.split(",")[0].trim().toLowerCase();
  if (origin && requestHost) {
    try {
      if (new URL(origin).host.toLowerCase() !== requestHost) {
        return jsonError("Cross-origin requests are not accepted.", 403);
      }
    } catch {
      return jsonError("Cross-origin requests are not accepted.", 403);
    }
  }

  if (!process.env.OPENAI_API_KEY) {
    return jsonError("AI is not configured. Add OPENAI_API_KEY to the server environment to enable analysis.", 503);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_BODY_BYTES) {
    return jsonError("The request is too large. Keep uploads under 8 MB.", 413);
  }

  if (isRateLimited(request)) {
    return jsonError("Too many requests. Please wait a few minutes and try again.", 429);
  }

  let form: FormData;
  try {
    form = await readFormData(request);
  } catch (error) {
    if (error instanceof RangeError) {
      return jsonError("The request is too large. Keep uploads under 8 MB.", 413);
    }
    return jsonError("The request could not be read. Please try again.", 400);
  }

  const question = form.get("question");
  const upload = form.get("file");
  const rawHistory = form.get("history");
  if (typeof question !== "string" || question.trim().length === 0) {
    return jsonError("Enter a question before sending.", 400);
  }
  if (question.length > MAX_QUESTION_LENGTH) {
    return jsonError("Questions must be 4,000 characters or fewer.", 413);
  }
  if (upload !== null && !(upload instanceof File)) {
    return jsonError("That upload could not be read. Choose an image or PDF file.", 400);
  }

  let history: Array<{ role: "user" | "assistant"; content: string }> = [];
  if (typeof rawHistory === "string") {
    try {
      const parsedHistory: unknown = JSON.parse(rawHistory);
      if (!Array.isArray(parsedHistory) || parsedHistory.length > 10) {
        return jsonError("Conversation context is invalid. Start a new question and try again.", 400);
      }
      history = parsedHistory.map((message: unknown) => {
        if (
          typeof message !== "object" ||
          message === null ||
          !("role" in message) ||
          !("content" in message) ||
          (message.role !== "user" && message.role !== "assistant") ||
          typeof message.content !== "string" ||
          message.content.length > MAX_QUESTION_LENGTH
        ) {
          throw new Error("Invalid conversation context");
        }
        return { role: message.role, content: message.content };
      });
    } catch {
      return jsonError("Conversation context is invalid. Start a new question and try again.", 400);
    }
  }

  if (upload instanceof File) {
    if (!allowedFileTypes.has(upload.type)) {
      return jsonError("Choose a JPG, PNG, WebP image, or PDF document.", 415);
    }
    if (upload.size === 0 || upload.size > MAX_REQUEST_BYTES) {
      return jsonError("The file must be under 8 MB and cannot be empty.", 413);
    }

    const signature = new Uint8Array(await upload.slice(0, 12).arrayBuffer());
    const isValidSignature = upload.type === "image/jpeg"
      ? signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff
      : upload.type === "image/png"
        ? signature[0] === 0x89 && signature[1] === 0x50 && signature[2] === 0x4e && signature[3] === 0x47
        : upload.type === "image/webp"
          ? String.fromCharCode(...signature.slice(0, 4)) === "RIFF" && String.fromCharCode(...signature.slice(8, 12)) === "WEBP"
          : String.fromCharCode(...signature.slice(0, 5)) === "%PDF-";

    if (!isValidSignature) {
      return jsonError("The file contents do not match the selected file type.", 415);
    }
  }

  const userContent: Array<Record<string, string>> = [
    { type: "input_text", text: question.trim() },
  ];

  if (upload instanceof File) {
    const data = Buffer.from(await upload.arrayBuffer()).toString("base64");
    if (upload.type === "application/pdf") {
      userContent.push({
        type: "input_file",
        filename: upload.name,
        file_data: `data:application/pdf;base64,${data}`,
      });
    } else {
      userContent.push({
        type: "input_image",
        image_url: `data:${upload.type};base64,${data}`,
      });
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const providerResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        max_output_tokens: 800,
        input: [
          {
            role: "system",
            content: [
              {
                type: "input_text",
                text: "You are an educational health and beauty information assistant. Clearly distinguish visible text from interpretation, state when an image or document is unreadable or uncertain, and never invent ingredients, medicine identities, report values, or reference ranges. Do not diagnose, prescribe, or recommend starting, stopping, or changing medication or dosage. Encourage a qualified clinician for personal medical decisions. Keep health explanations general and concise.",
              },
            ],
          },
          ...history.map((message) => ({
            role: message.role,
            content: [{ type: "input_text", text: message.content }],
          })),
          { role: "user", content: userContent },
        ],
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!providerResponse.ok) {
      if (providerResponse.status === 429) {
        return jsonError("The AI provider is busy. Please wait a moment and try again.", 503);
      }
      return jsonError("The AI provider could not complete this request. Please try again later.", 502);
    }

    const result = await providerResponse.json();
    const answer = Array.isArray(result.output)
      ? result.output
          .flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content || [])
          .filter((item: { type?: string }) => item.type === "output_text")
          .map((item: { text?: string }) => item.text || "")
          .join("\n")
          .trim()
      : "";

    if (!answer) {
      return jsonError("The AI provider returned no readable answer. Please try a clearer question or file.", 502);
    }

    return Response.json({ answer });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return jsonError("The request took too long. Please try again with a shorter question or smaller file.", 504);
    }
    return jsonError("The AI service could not be reached. Check the server connection and try again.", 502);
  } finally {
    clearTimeout(timeout);
  }
}