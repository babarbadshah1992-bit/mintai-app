"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "../lib/supabase";// Path check kar lena
import Link from "next/link";

export default function MedicalStorePage() {
  const [stores, setStores] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStores = async () => {
      const { data, error } = await getSupabase ()
        .from("medical_stores")
        .select("*")
        .eq("is_active", true)
        .order("id");

      if (!error && data) {
        setStores(data);
      }
      setIsLoading(false);
    };
    fetchStores();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8faf9] py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-10 text-center md:text-left">
          <Link href="/" className="text-sm font-bold text-[#0e7490] hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-black text-[#17382f]">Near Medical Store</h1>
          <p className="text-gray-500 mt-2">Find local pharmacies and medical stores near your location.</p>
        </div>

        {isLoading ? (
          <div className="text-center py-20 text-gray-500">Loading stores...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores.map((store) => (
              <div key={store.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex flex-col hover:shadow-xl transition-all duration-300">
                
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-3xl shrink-0">
                    🏥
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#17382f]">{store.name}</h3>
                    <p className="text-sm font-semibold text-[#0e7490] mt-1">📍 {store.city}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mb-6 flex-1">
                  {store.address || "Address to be confirmed"}
                </p>

                <div className="flex flex-col gap-3 mt-auto">
                  <a
                    href={`https://wa.me/${(store.whatsapp_number || store.phone || "919999999999").replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${store.name}, I want to order medicines via MintAI.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl bg-[#25D366] py-3 text-center text-sm font-bold text-white hover:bg-[#20bd5a] transition"
                  >
                    Order on WhatsApp
                  </a>
                  <a
                    href={`tel:${(store.phone || store.whatsapp_number || "919999999999").replace(/\D/g, '')}`}
                    className="w-full rounded-xl border-2 border-[#0e7490] py-3 text-center text-sm font-bold text-[#0e7490] hover:bg-blue-50 transition"
                  >
                    📞 Call Pharmacy
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}