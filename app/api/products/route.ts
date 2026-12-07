
import { NextResponse } from "next/server";
import { getSupabase } from "@/app/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await getSupabase ()
      .from("products")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.error("Products fetch error:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to load products" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      total: data.length,
      products: data,
    });
  } catch (error) {
    console.error("Products API error:", error);

    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
