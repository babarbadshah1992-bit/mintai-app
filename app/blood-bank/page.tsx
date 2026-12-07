"use client";

import { useState, useEffect, useMemo } from "react";
import { getSupabase } from "../lib/supabase";

type BloodBank = {
  id: number;
  name: string;
  city: string;
  state: string;
  address: string;
  blood_groups: string;
  image_url: string;
  phone: string;
  whatsapp_number: string;
};

const primaryButton =
  "flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#087f8b] to-[#10a6a6] px-5 py-4 font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg";

const secondaryButton =
  "flex w-full items-center justify-center gap-2 rounded-2xl border border-[#087f70] bg-white px-5 py-4 font-bold text-[#087f70] transition hover:bg-emerald-50";

export default function BloodBankPage() {
  const [banks, setBanks] = useState<BloodBank[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filter states
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");

  // 1. Fetch Data from Supabase
  useEffect(() => {
    const fetchBanks = async () => {
      setIsLoading(true);
      const { data, error } = await getSupabase ()
        .from("blood_banks")
        .select("*")
        .eq("is_active", true)
        .order("id");

      if (!error && data) {
        setBanks(data);
      }
      setIsLoading(false);
    };
    fetchBanks();
  }, []);

  // 2. Filter Logic
  const filteredBanks = useMemo(() => {
    return banks.filter((bank) => {
      const query = search.toLowerCase();
      const matchesSearch =
        bank.name?.toLowerCase().includes(query) ||
        bank.address?.toLowerCase().includes(query) ||
        bank.blood_groups?.toLowerCase().includes(query);

      const matchesCity = city === "All Cities" || bank.city === city;

      return matchesSearch && matchesCity;
    });
  }, [banks, search, city]);

  return (
    <main className="min-h-screen bg-[#f7faf9] text-slate-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#073c43] via-[#087b7d] to-[#10a5a0] px-5 py-20 text-white sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold">
            MintAI Blood Directory
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Find a Blood Bank Near You
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Locate nearby blood banks and check availability. Save lives by donating or requesting blood.
          </p>
        </div>
      </section>

      {/* SEARCH & FILTER SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-2xl font-extrabold">Search Blood Banks</h2>
          <p className="mt-2 text-sm text-slate-500">Search by name, area, or specific blood group (e.g., O+, A-).</p>

          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_220px]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blood bank, area, or blood group..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
            />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none focus:border-teal-600"
            >
              <option>All Cities</option>
              <option>Vapi</option>
              <option>Valsad</option>
              <option>Surat</option>
              <option>Ahmedabad</option>
            </select>
          </div>
        </div>

        {/* BLOOD BANKS GRID */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Blood Directory</p>
            <h2 className="mt-2 text-3xl font-extrabold">Blood Banks Near You</h2>
          </div>
          <p className="rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800">
            {filteredBanks.length} Listings Found
          </p>
        </div>

        {isLoading ? (
          <div className="mt-10 text-center text-slate-500">Loading blood banks...</div>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredBanks.map((bank) => (
              <article key={bank.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col">
                
                {/* Image Area */}
                <div className="relative h-52 overflow-hidden bg-slate-100 flex items-center justify-center">
                  {bank.image_url ? (
                    <img
                      src={bank.image_url}
                      alt={bank.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-6xl opacity-40">🩸</div>
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-red-600 shadow">
                    Blood Bank
                  </span>
                </div>

                {/* Content Area */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-extrabold">{bank.name}</h3>
                  <p className="mt-2 text-sm font-medium text-slate-600">📍 {bank.city}, {bank.state || "Gujarat"}</p>
                  <p className="mt-2 text-sm text-slate-500 line-clamp-2">{bank.address}</p>

                  {/* Blood Groups */}
                  <div className="mt-4 rounded-xl bg-red-50 p-3">
                    <p className="text-xs font-bold text-red-800 uppercase tracking-widest mb-2">Available Groups</p>
                    <div className="flex flex-wrap gap-2">
                      {(bank.blood_groups || "A+, B+, O+, AB+").split(",").map((group: string) => (
                        <span key={group} className="rounded-md bg-white border border-red-100 px-2.5 py-1 text-xs font-bold text-red-600">
                          {group.trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-col gap-3 mt-auto pt-6">
                    <a
                      href={`https://wa.me/${(bank.whatsapp_number || bank.phone || "919999999999").replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${bank.name},\n\nI am contacting you via MintAI regarding blood availability.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={primaryButton}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                      Inquire on WhatsApp
                    </a>
                    <a
                      href={`tel:${(bank.phone || bank.whatsapp_number || "919999999999").replace(/\D/g, '')}`}
                      className={secondaryButton}
                    >
                      📞 Call Blood Bank
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {filteredBanks.length === 0 && !isLoading && (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-xl font-bold">No blood banks found</p>
            <button
              type="button"
              onClick={() => { setSearch(""); setCity("All Cities"); }}
              className="mt-5 rounded-xl bg-teal-700 px-6 py-3 font-bold text-white"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="mt-16 bg-gradient-to-r from-[#082f3b] to-[#123f4a] px-6 py-12 text-center text-white">
        <h2 className="text-3xl font-extrabold tracking-tight">MintAI</h2>
        <p className="mt-4 text-sm font-medium text-teal-100">Find blood banks and save lives with MintAI.</p>
        <p className="mt-8 text-sm text-teal-200">© 2026 MintAI. All rights reserved.</p>
      </footer>
    </main>
  );
}