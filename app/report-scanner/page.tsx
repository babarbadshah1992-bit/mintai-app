
"use client";

import { useState } from "react";

type ReportItem = {
  name: string;
  category: string;
  value: string;
  unit: string;
  reference: string;
  status: "High" | "Low" | "Within Range" | "Needs Review";
};

const TESTS = [
  { category: "Blood Sugar", names: ["glucose", "fasting blood sugar", "fbs", "rbs", "random blood sugar", "hba1c"] },
  { category: "CBC", names: ["hemoglobin", "haemoglobin", "wbc", "white blood cell", "rbc", "platelet", "hematocrit", "haematocrit"] },
  { category: "Lipid Profile", names: ["total cholesterol", "hdl", "ldl", "triglycerides", "vldl"] },
  { category: "Thyroid", names: ["tsh", "t3", "t4", "free t3", "free t4"] },
  { category: "Liver Function", names: ["sgot", "ast", "sgpt", "alt", "bilirubin", "alkaline phosphatase", "albumin"] },
  { category: "Kidney Function", names: ["creatinine", "urea", "blood urea", "bun", "egfr", "uric acid"] },
  { category: "Vitamin D & B12", names: ["vitamin d", "25-oh vitamin d", "vitamin b12", "cobalamin"] },
  { category: "Urine Test", names: ["urine ph", "urine protein", "urine glucose", "urine ketone", "specific gravity", "pus cells", "rbc urine"] },
];

function findCategory(name: string) {
  const lower = name.toLowerCase();
  return TESTS.find(group =>
    group.names.some(alias => lower.includes(alias))
  )?.category || "Other";
}

function getStatus(value: string, reference: string): ReportItem["status"] {
  const number = Number(value.replace(/,/g, ""));
  if (!Number.isFinite(number) || !reference) return "Needs Review";

  const range = reference.match(
    /(-?\d+(?:\.\d+)?)\s*(?:-|to)\s*(-?\d+(?:\.\d+)?)/i
  );

  if (range) {
    const low = Number(range[1]);
    const high = Number(range[2]);
    if (number < low) return "Low";
    if (number > high) return "High";
    return "Within Range";
  }

  const less = reference.match(/(?:<|less than)\s*(\d+(?:\.\d+)?)/i);
  if (less) return number < Number(less[1]) ? "Within Range" : "High";

  const greater = reference.match(/(?:>|more than)\s*(\d+(?:\.\d+)?)/i);
  if (greater) return number > Number(greater[1]) ? "Within Range" : "Low";

  return "Needs Review";
}

function extractItems(text: string): ReportItem[] {
  const items: ReportItem[] = [];
  const lines = text.split(/\r?\n/);

  for (const line of lines) {
    const cleaned = line.replace(/\s+/g, " ").trim();
    if (!cleaned) continue;

    const testName = TESTS.flatMap(group =>
      group.names.map(name => ({ name, category: group.category }))
    ).find(test => cleaned.toLowerCase().includes(test.name));

    if (!testName) continue;

    // Extract a number and a possible unit from the line.
    const afterName = cleaned.slice(
      cleaned.toLowerCase().indexOf(testName.name) + testName.name.length
    );

    const numbers = [...afterName.matchAll(/-?\d+(?:,\d{3})*(?:\.\d+)?/g)];
    if (numbers.length === 0) continue;

    const value = numbers[0][0].replace(/,/g, "");
    const reference = numbers.length >= 3
      ? `${numbers[1][0]} - ${numbers[2][0]}`
      : "";

    const unitMatch = afterName.match(
      /\b(mg\/dL|mmol\/L|g\/dL|g\/L|uIU\/mL|µIU\/mL|mIU\/L|U\/L|IU\/L|pg\/mL|ng\/mL|fL|%|\/HPF|\/hpf)\b/i
    );

    const item: ReportItem = {
      name: testName.name.toUpperCase(),
      category: testName.category,
      value,
      unit: unitMatch?.[0] || "",
      reference,
      status: getStatus(value, reference),
    };

    if (!items.some(existing => existing.name === item.name)) {
      items.push(item);
    }
  }

  return items;
}

function guidanceFor(category: string) {
  const guidance: Record<string, string[]> = {
    "Blood Sugar": [
      "Discuss the result with a qualified healthcare professional.",
      "Keep a record of fasting, post-meal or random glucose readings.",
      "Choose balanced meals and limit sugary drinks.",
    ],
    "CBC": [
      "Discuss abnormal haemoglobin, white-cell or platelet results with a doctor.",
      "Do not start iron or other supplements without appropriate assessment.",
    ],
    "Lipid Profile": [
      "Discuss cholesterol and triglyceride results with your doctor.",
      "Ask about heart-health risk, food choices and physical activity.",
    ],
    "Thyroid": [
      "Discuss thyroid results alongside symptoms and medical history.",
      "Do not start or change thyroid medicine based only on this scan.",
    ],
    "Liver Function": [
      "Discuss abnormal liver enzymes or bilirubin with a doctor.",
      "Avoid self-medicating or taking unverified supplements.",
    ],
    "Kidney Function": [
      "Discuss creatinine, eGFR and urea results with a doctor.",
      "Fluid and diet advice should be personalised to your medical condition.",
    ],
    "Vitamin D & B12": [
      "Discuss low or unusual vitamin levels with a healthcare professional.",
      "Ask whether further testing or supplementation is appropriate.",
    ],
    "Urine Test": [
      "Discuss unusual urine findings with a healthcare professional.",
      "Symptoms such as fever, pain or blood in urine need medical attention.",
    ],
  };

  return guidance[category] || [
    "Please discuss this result with a qualified healthcare professional."
  ];
}

export default function ReportScannerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [reportText, setReportText] = useState("");
  const [items, setItems] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function readReport() {
    if (!file) {
      setError("Please select a PDF, JPG or PNG report.");
      return;
    }

    setLoading(true);
    setError("");
    setDone(false);
    setItems([]);

    try {
      let extractedText = "";

      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/legacy/build/pdf.worker.mjs",
          import.meta.url
        ).toString();

        const buffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: buffer }).promise;

        for (let pageNo = 1; pageNo <= pdf.numPages; pageNo++) {
          const page = await pdf.getPage(pageNo);
          const content = await page.getTextContent();
          extractedText += content.items
            .map((item) => ("str" in item ? item.str : ""))
            .join(" ") + "\n";
        }

        if (!extractedText.trim()) {
          throw new Error("This PDF has no selectable text. Please use a clear JPG or PNG scan for now.");
        }
      } else if (file.type.startsWith("image/")) {
        const Tesseract = await import("tesseract.js");
        const result = await Tesseract.recognize(file, "eng");
        extractedText = result.data.text;
      } else {
        throw new Error("Only PDF, JPG and PNG files are supported.");
      }

      setReportText(extractedText);
      const found = extractItems(extractedText);
      setItems(found);
      setDone(true);

      if (found.length === 0) {
        setError("Text was read, but no supported test values were confidently identified. Please check the extracted text below.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not read this report.");
    } finally {
      setLoading(false);
    }
  }

  function updateItem(index: number, field: keyof ReportItem, value: string) {
    setItems(old => old.map((item, i) => {
      if (i !== index) return item;
      const updated = { ...item, [field]: value };
      updated.status = getStatus(updated.value, updated.reference);
      return updated;
    }));
  }

  const categories = [...new Set(items.map(item => item.category))];

  return (
    <main className="min-h-screen bg-[#f6faf8] px-4 py-12 text-slate-800">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold tracking-wide text-emerald-800">
            MINTAI HEALTH INTELLIGENCE
          </span>
          <h1 className="mt-5 text-3xl font-bold md:text-5xl">
            Health Report Scanner
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Upload your blood test or health report. Understand extracted
            values and learn what questions to discuss with your doctor.
          </p>
        </header>

        <section className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm md:p-9">
          <h2 className="text-xl font-bold">Upload Your Health Report</h2>
          <p className="mt-2 text-sm text-slate-500">Supported formats: PDF, JPG, PNG. Maximum size: 10 MB.</p>

          <div className="mt-6 rounded-2xl border-2 border-dashed border-teal-300 bg-gradient-to-b from-teal-50 to-white p-8 text-center">
  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-4xl font-light text-teal-700">
    +
  </div>

  <h3 className="mt-4 text-xl font-bold text-slate-800">
    Upload Health Report
  </h3>

  <p className="mt-2 text-sm text-slate-500">
    Choose how you want to add your report
  </p>

  {file && (
    <p className="mt-3 break-all text-sm font-medium text-teal-700">
      Selected: {file.name}
    </p>
  )}

  <div className="mx-auto mt-6 grid max-w-md grid-cols-2 gap-3">

  {/* Camera Option */}
  <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:border-teal-500 hover:bg-teal-50">
    <span className="text-3xl">📷</span>
    <span className="font-semibold text-slate-800">Take Photo</span>
    <span className="text-xs text-slate-500">Use camera</span>
    <input
      type="file"
      accept="image/*"
      capture="environment"
      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      className="hidden"
    />
  </label>

  {/* Choose File Option */}
  <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:border-teal-500 hover:bg-teal-50">
    <span className="text-3xl">🖼️</span>
    <span className="font-semibold text-slate-800">Choose File</span>
    <span className="text-xs text-slate-500">Photo or PDF</span>
    <input
      type="file"
      accept=".pdf,.jpg,.jpeg,.png"
      onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      className="hidden"
    />
  </label>

</div>

  <p className="mt-5 text-xs text-slate-500">
    Supported: PDF, JPG, PNG · Maximum size: 10 MB
  </p>
</div>

          <button
            onClick={readReport}
            disabled={loading || !file}
            style={{ color: "#ffffff" }}
            className="mt-6 w-full rounded-xl bg-teal-700 px-6 py-4 font-bold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-100"
          >
            {loading ? "Reading your report..." : "Analyse My Report →"}
          </button>

          {error && (
            <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              {error}
            </p>
          )}
        </section>

        {done && (
          <section className="mt-8 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-bold">Your Report Results</h2>
              <p className="mt-2 text-sm text-slate-500">
                Check every extracted value, unit and reference range against your original report.
              </p>

              {items.length === 0 ? (
                <p className="mt-5 text-slate-600">
                  No supported values were confidently detected. Please check the extracted text and consult your report.
                </p>
              ) : (
                <div className="mt-5 space-y-4">
                  {items.map((item, index) => (
                    <div key={`${item.name}-${index}`} className="rounded-xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-bold">{item.name}</p>
                          <p className="text-xs text-slate-500">{item.category}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.status === "High" ? "bg-red-100 text-red-700" :
                          item.status === "Low" ? "bg-amber-100 text-amber-800" :
                          item.status === "Within Range" ? "bg-emerald-100 text-emerald-700" :
                          "bg-slate-100 text-slate-600"
                        }`}>
                          {item.status}
                        </span>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        <label className="text-xs font-semibold text-slate-500">
                          Result
                          <input
                            value={item.value}
                            onChange={e => updateItem(index, "value", e.target.value)}
                            className="mt-1 w-full rounded-lg border p-2 text-sm text-slate-800"
                          />
                        </label>
                        <label className="text-xs font-semibold text-slate-500">
                          Unit
                          <input
                            value={item.unit}
                            onChange={e => updateItem(index, "unit", e.target.value)}
                            className="mt-1 w-full rounded-lg border p-2 text-sm text-slate-800"
                          />
                        </label>
                        <label className="text-xs font-semibold text-slate-500">
                          Lab reference range
                          <input
                            value={item.reference}
                            placeholder="Enter range from report"
                            onChange={e => updateItem(index, "reference", e.target.value)}
                            className="mt-1 w-full rounded-lg border p-2 text-sm text-slate-800"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {categories.map(category => (
              <div key={category} className="rounded-2xl border border-emerald-100 bg-white p-6">
                <h3 className="text-lg font-bold">{category} – Guidance</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                  {guidanceFor(category).map((tip, i) => <li key={i}>{tip}</li>)}
                </ul>
                <a href="/doctors" className="mt-4 inline-block font-bold text-teal-700 hover:underline">
                  Find a Doctor →
                </a>
              </div>
            ))}
          </section>
        )}

        <section className="mt-10 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6">
            <div className="text-3xl">📊</div>
            <h3 className="mt-3 font-bold">Understand Results</h3>
            <p className="mt-2 text-sm text-slate-500">
              Review extracted values and compare them with your lab's reference ranges.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <div className="text-3xl">🥗</div>
            <h3 className="mt-3 font-bold">Diet Guidance</h3>
            <p className="mt-2 text-sm text-slate-500">
              Explore general food and lifestyle information relevant to your report category.
            </p>
            <a href="/blogs" className="mt-3 inline-block text-sm font-bold text-teal-700">
              Explore Health Blogs →
            </a>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <div className="text-3xl">🩺</div>
            <h3 className="mt-3 font-bold">Next Steps</h3>
            <p className="mt-2 text-sm text-slate-500">
              Learn what to discuss with a qualified healthcare professional.
            </p>
            <a href="/doctors" className="mt-3 inline-block text-sm font-bold text-teal-700">
              Find a Doctor →
            </a>
          </div>
        </section>

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          MintAI provides educational information only. It does not diagnose,
          prescribe treatment or replace a qualified healthcare professional.
          Never start, stop or change medicines based on an automated report scan.
          If you have severe or sudden symptoms, seek urgent medical care.
        </p>
      </div>
    </main>
  );
}
