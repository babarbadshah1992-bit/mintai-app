"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "../lib/supabase";

export default function PartnerDashboardPage() {
  const router = useRouter();
  const [partner, setPartner] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPartner = async () => {
      const { data: { user } } = await getSupabase().auth.getUser();
      
      if (!user) {
        router.push("/login");
        return;
      }

      const { data } = await getSupabase()
        .from("partners")
        .select("*")
        .eq("email", user.email)
        .single();

      if (!data) {
        router.push("/partner-apply");
        return;
      }

      setPartner(data);
      setIsLoading(false);
    };

    fetchPartner();
  }, [router]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  // If partner is not approved yet
  if (!partner.is_approved) {
    return (
      <div className="min-h-screen bg-[#f5f9f7] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-4xl text-amber-600 mb-6">⏳</div>
          <h1 className="text-2xl font-black text-[#17382f]">Approval Pending</h1>
          <p className="text-sm text-gray-500 mt-3 mb-6">
            Hello <strong>{partner.business_name}</strong>, your application is currently under review by the MintAI team. You will get access to the dashboard once approved.
          </p>
          <button onClick={() => getSupabase().auth.signOut().then(() => router.push("/"))} className="w-full rounded-xl border-2 border-gray-200 py-3 font-bold text-gray-600 hover:bg-gray-50">
            Logout
          </button>
        </div>
      </div>
    );
  }

  // If Approved - Show Dashboard
  return (
    <div className="min-h-screen bg-[#f5f9f7] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-[#17382f]">Partner Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome back, {partner.business_name}</p>
          </div>
          <button onClick={() => getSupabase().auth.signOut().then(() => router.push("/"))} className="rounded-xl bg-red-100 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-200">
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Total Bookings</p>
            <h2 className="text-3xl font-black text-[#087f70] mt-2">0</h2>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Status</p>
            <h2 className="text-xl font-bold text-emerald-600 mt-2 bg-emerald-50 inline-block px-3 py-1 rounded-lg">Approved & Active</h2>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500">Partner Type</p>
            <h2 className="text-xl font-bold text-gray-800 mt-2">{partner.partner_type}</h2>
          </div>
        </div>

        {/* Aage yahan bookings ka list aayega */}
        <div className="mt-8 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
          <p className="text-gray-500">Aapki aane wali bookings yahan dikhengi.</p>
        </div>
      </div>
    </div>
  );
}