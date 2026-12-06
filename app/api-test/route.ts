import { NextResponse } from "next/server";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!url) {
    return NextResponse.json({
      connected: false,
      message: "Supabase URL missing",
    });
  }

  try {
    const response = await fetch(`${url}/auth/v1/health`, {
  headers: {
    apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  },
});

    return NextResponse.json({
      connected: response.ok,
      status: response.status,
      message: response.ok
        ? "Supabase connection successful"
        : "Supabase connection failed",
    });
  } catch {
    return NextResponse.json({
      connected: false,
      message: "Could not reach Supabase",
    });
  }
}