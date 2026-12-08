"use client";

import { useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabase } from "../../lib/supabase";

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "user";

  useEffect(() => {
    const handleAuth = async () => {
      const { data: { user }, error } = await getSupabase().auth.getUser();
      if (error || !user) {
        router.push("/login");
        return;
      }

      if (role === "partner") {
        // Check if partner exists in the database
        const { data: existingPartner } = await getSupabase ()
          .from("partners")
          .select("*")
          .eq("email", user.email) // Email se check kar rahe hain
          .single();

        if (!existingPartner) {
          // Agar partner nahi hai, toh apply page par bhejo
          router.push("/partner-apply");
        } else {
          // Agar partner hai, toh dashboard par bhejo
          router.push("/partner-dashboard");
        }
      } else {
        // User logic
        const { data: existingUser } = await getSupabase().from("users").select("*").eq("id", user.id).single();
        if (!existingUser) {
          await getSupabase().from("users").insert([{ id: user.id, full_name: user.user_metadata?.full_name || "User", phone: "", role: "user" }]);
        }
        router.push("/");
      }
    };

    handleAuth();
  }, [router, role]);

  return (
    <div className="min-h-screen bg-[#f5f9f7] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#087f70] border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-sm font-bold text-[#17382f]">Setting up your account...</p>
      </div>
    </div>
  );
}
export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthCallbackContent />
    </Suspense>
  );
}