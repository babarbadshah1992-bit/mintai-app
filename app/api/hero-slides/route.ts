
import { NextResponse } from "next/server";
import { getSupabase } from "@/app/lib/supabase";

export async function GET() {
  try {
    const { data, error } = await getSupabase ()
      .from("hero_slides")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("Hero slides fetch error:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to load hero slides" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      total: data.length,
      slides: data,
    });
  } catch (error) {
    console.error("Hero slides API error:", error);

    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
