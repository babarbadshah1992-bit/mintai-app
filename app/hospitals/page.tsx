"use client";

import { useState, useEffect, useMemo } from "react";
import type { FormEvent } from "react";
import { getSupabase } from "../lib/supabase";

type Hospital = {
  id: number;
  name: string;
  type: string;
  city: string;
  address: string;
  services: string; // Supabase se string aa rahi hai
  image_url: string;
  phone: string;
  whatsapp_number: string;
};

const primaryButton =
  "flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#087f8b] to-[#10a6a6] px-5 py-4 font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg";

const secondaryButton =
  "flex w-full items-center justify-center gap-2 rounded-2xl border border-[#087f70] bg-white px-5 py-4 font-bold text-[#087f70] transition hover:bg-emerald-50";

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filter states
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All Cities");
  const [category, setCategory] = useState("All");

  // Booking flow states
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [bookingDone, setBookingDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const categories = ["All", "Hospital", "Clinic"];

  // 1. Fetch Data from Supabase
  useEffect(() => {
    const fetchHospitals = async () => {
      setIsLoading(true);
      const { data, error } = await getSupabase()
        .from("hospitals")
        .select("*")
        .eq("is_active", true)
        .order("id");

      if (!error && data) {
        setHospitals(data);
      }
      setIsLoading(false);
    };
    fetchHospitals();
  }, []);

  // 2. Filter Logic
  const filteredHospitals = useMemo(() => {
    return hospitals.filter((hospital) => {
      const query = search.toLowerCase();
      const matchesSearch =
        hospital.name?.toLowerCase().includes(query) ||
        hospital.services?.toLowerCase().includes(query) ||
        hospital.city?.toLowerCase().includes(query);

      const matchesCity = city === "All Cities" || hospital.city === city;
      const matchesCategory = category === "All" || hospital.type === category;

      return matchesSearch && matchesCity && matchesCategory;
    });
  }, [hospitals, search, city, category]);

  // 3. Booking Handlers
  function openBooking(hospital: Hospital) {
    setSelectedHospital(hospital);
    setBookingDone(false);
    setPatientName("");
    setPhone("");
    setDate("");
    setMessage("");
  }

  function closeBooking() {
    setSelectedHospital(null);
    setBookingDone(false);
  }

  async function handleBooking(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!patientName.trim()) {
      alert("Please enter patient name.");
      return;
    }
    if (!selectedHospital) return;

    setIsSubmitting(true);

    // Save to Supabase (Assuming you have a doctor_enquiries table or similar)
    const { error } = await getSupabase().from("doctor_enquiries").insert([
      {
        doctor_name: selectedHospital.name,
        patient_name: patientName.trim(),
        phone: phone,
        message: `Appointment Date: ${date} | Issue: ${message}`,
        status: "pending",
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      console.error("Booking error:", error);
      alert("Booking failed. Please try again.");
      return;
    }
    setBookingDone(true);
  }

  return (
    <main className="min-h-screen bg-[#f7faf9] text-slate-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#073c43] via-[#087b7d] to-[#10a5a0] px-5 py-20 text-white sm:px-10">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold">
            MintAI Healthcare Directory
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
            Find the Right Hospital & Clinic
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Discover hospitals, clinics and healthcare facilities near you with MintAI.
          </p>
        </div>
      </section>

      {/* SEARCH & FILTER SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-2xl font-extrabold">Find Healthcare Near You</h2>
          <p className="mt-2 text-sm text-slate-500">Search by hospital name, clinic or medical service.</p>

          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_220px]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hospital, clinic, emergency, ICU..."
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

          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full border px-6 py-3 text-sm font-bold transition ${
                  category === item
                    ? "border-[#087f7e] bg-[#087f7e] !text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-teal-400"
                }`}
              >
                {item === "All" ? "All Facilities" : `${item}s`}
              </button>
            ))}
          </div>
        </div>

        {/* HOSPITAL GRID */}
        <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Healthcare Directory</p>
            <h2 className="mt-2 text-3xl font-extrabold">Hospitals & Clinics Near You</h2>
          </div>
          <p className="rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800">
            {filteredHospitals.length} Listings Found
          </p>
        </div>

        {isLoading ? (
          <div className="mt-10 text-center text-slate-500">Loading hospitals...</div>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredHospitals.map((hospital) => (
              <article key={hospital.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  {hospital.image_url ? (
                    <img
                      src={hospital.image_url}
                      alt={hospital.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-6xl opacity-40">🏥</div>
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-teal-800 shadow">
                    MintAI Directory
                  </span>
                </div>

                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700">{hospital.type}</span>
                  <h3 className="mt-2 text-xl font-extrabold">{hospital.name}</h3>
                  <p className="mt-3 text-sm font-medium text-slate-600">📍 {hospital.city}, Gujarat</p>
                  <p className="mt-2 text-sm text-slate-500 line-clamp-2">{hospital.address}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {/* Splitting services string into array */}
                    {(hospital.services || "").split(/[•,]/).filter(Boolean).slice(0, 3).map((service, i) => (
                      <span key={i} className="rounded-full bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800">
                        {service.trim()}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => openBooking(hospital)}
                      className={secondaryButton}
                    >
                      Book Appointment →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {filteredHospitals.length === 0 && !isLoading && (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-xl font-bold">No hospitals found</p>
            <button
              type="button"
              onClick={() => { setSearch(""); setCity("All Cities"); setCategory("All"); }}
              className="mt-5 rounded-xl bg-teal-700 px-6 py-3 font-bold text-white"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* BOOKING MODAL */}
      {selectedHospital && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" onClick={closeBooking}>
          <div role="dialog" className="my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl md:p-8" onClick={(e) => e.stopPropagation()}>
            {!bookingDone ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">MintAI Appointment</p>
                    <h2 className="mt-2 text-2xl font-black">Book at {selectedHospital.name}</h2>
                  </div>
                  <button onClick={closeBooking} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl font-bold text-gray-600 hover:bg-gray-200">×</button>
                </div>

                <div className="mt-5 rounded-2xl bg-emerald-50 p-4 border border-emerald-100">
                  <p className="text-xs font-bold uppercase text-emerald-700">Facility Info</p>
                  <h3 className="mt-1 font-extrabold text-lg">{selectedHospital.name}</h3>
                  <p className="text-sm text-slate-600">📍 {selectedHospital.city}, Gujarat</p>
                </div>

                <form onSubmit={handleBooking} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-bold">Patient Name</label>
                    <input type="text" value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="Enter patient full name" required className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-bold">Mobile Number</label>
                    <input type="tel" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" required className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-2 block text-sm font-bold">Preferred Date</label>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-bold">Department</label>
                      <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="e.g. Cardiology" className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
                    </div>
                  </div>
                  <button type="submit" disabled={isSubmitting} className={primaryButton}>
                    {isSubmitting ? "Processing..." : "Confirm Appointment →"}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl text-emerald-700">✓</div>
                <h2 className="mt-6 text-2xl font-black">Appointment Requested!</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Your appointment request at <strong>{selectedHospital.name}</strong> has been generated.
                </p>
                
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-left">
                  <p className="text-sm text-emerald-900 font-bold mb-1">Next Steps:</p>
                  <p className="text-xs text-emerald-800 mb-4">Please contact the hospital directly to confirm your appointment.</p>
                  
                  <div className="flex flex-col gap-3">
                    <a
                      href={`https://wa.me/${(selectedHospital.whatsapp_number || selectedHospital.phone || "919999999999").replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hello ${selectedHospital.name},\n\nI have an appointment request via MintAI:\n\n👤 Patient: ${patientName}\n📞 Phone: ${phone}\n📅 Date: ${date}\n🏥 Dept: ${message || "General"}\n\nPlease confirm my appointment.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#20bd5a]"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                      Send Details on WhatsApp
                    </a>
                    <a
                      href={`tel:${(selectedHospital.phone || selectedHospital.whatsapp_number || "919999999999").replace(/\D/g, '')}`}
                      className="flex items-center justify-center gap-2 rounded-lg border-2 border-emerald-600 bg-white px-4 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
                    >
                      📞 Call Hospital Directly
                    </a>
                  </div>
                </div>

                <button onClick={closeBooking} className="mt-6 text-sm font-bold text-slate-500 hover:text-slate-800">
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="mt-16 bg-gradient-to-r from-[#082f3b] to-[#123f4a] px-6 py-12 text-center text-white">
        <h2 className="text-3xl font-extrabold tracking-tight">MintAI</h2>
        <p className="mt-4 text-sm font-medium text-teal-100">Discover hospitals, clinics and healthcare services with MintAI.</p>
        <p className="mt-8 text-sm text-teal-200">© 2026 MintAI. All rights reserved.</p>
      </footer>
    </main>
  );
}