"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { getSupabase } from "../lib/supabase";

export default function AmbulancePage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    type: "Basic Ambulance (BLS)",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Yahan aap apna Supabase logic laga sakte ho (jaise table 'ambulance_bookings' me insert karna)
    // Abhi ke liye hum demo ke liye direct success screen dikha rahe hain.
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  }

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-[#073c43] via-[#087b7d] to-[#10a5a0] px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-teal-200">
            MintAI Emergency Care
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold md:text-6xl">
            Ambulance Booking
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-teal-50">
            Find ambulance services and request assistance near your location.
          </p>
          <a
            href="tel:112"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-600 px-7 py-4 font-bold text-white transition hover:bg-red-700 hover:shadow-lg"
          >
            <span>🚨</span> Emergency? Call 112
          </a>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-3 flex-1">
        <div className="lg:col-span-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
            <h2 className="text-2xl font-bold text-slate-900">
              Request an Ambulance
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Submit your details below. The assigned provider will contact you for confirmation.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl text-emerald-700">✓</div>
                <h3 className="mt-5 text-2xl font-black text-emerald-900">
                  Request Generated!
                </h3>
                <p className="mt-3 text-sm text-emerald-800">
                  Your ambulance request for <strong>{form.type}</strong> has been created. Please contact the provider directly to confirm.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={`https://wa.me/919999999999?text=${encodeURIComponent(
                      `EMERGENCY: Ambulance required via MintAI:\n\n👤 Patient: ${form.name}\n📞 Phone: ${form.phone}\n📍 Pickup: ${form.pickup}\n🏥 Destination: ${form.destination}\n🚑 Type: ${form.type}\n📝 Notes: ${form.notes}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 font-bold text-white transition hover:bg-[#20bd5a]"
                  >
                    Send Details on WhatsApp
                  </a>
                  <a
                    href="tel:919999999999"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-emerald-600 bg-white px-6 py-4 font-bold text-emerald-700 transition hover:bg-emerald-50"
                  >
                    📞 Call Provider Now
                  </a>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-bold text-slate-500 hover:text-slate-800"
                >
                  ← Edit Details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">Patient Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter patient name"
                      className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-[#087f70] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">Mobile Number</label>
                    <input
                      required
                      type="tel"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-[#087f70] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">Pickup Location</label>
                    <input
                      required
                      value={form.pickup}
                      onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                      placeholder="Where to pick up?"
                      className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-[#087f70] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">Destination</label>
                    <input
                      required
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                      placeholder="Hospital or destination"
                      className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-[#087f70] focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Ambulance Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white p-4 outline-none focus:border-[#087f70]"
                  >
                    <option>Basic Ambulance (BLS)</option>
                    <option>Advanced Life Support (ALS)</option>
                    <option>Patient Transport Ambulance</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Additional Notes (Optional)</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Any additional information (e.g., oxygen required)"
                    className="w-full rounded-xl border border-slate-200 p-4 outline-none transition focus:border-[#087f70] focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-[#087f70] px-6 py-4 font-bold text-white transition hover:bg-[#066b5e] disabled:opacity-70"
                >
                  {isSubmitting ? "Submitting..." : "Submit Booking Request →"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* SIDEBAR */}
        <aside className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-3xl">🚑</div>
            <h3 className="mt-4 text-xl font-bold text-slate-900">Ambulance Services</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Explore basic, advanced and patient transport ambulance options available in your area.
            </p>
          </div>

          <div className="rounded-3xl border border-red-100 bg-red-50 p-6">
            <h3 className="text-lg font-bold text-red-800">Medical Emergency?</h3>
            <p className="mt-2 text-sm text-red-700 leading-6">
              Do not wait for an online booking confirmation. Call the national emergency number immediately.
            </p>
            <a href="tel:112" className="mt-4 inline-block font-bold text-red-800 underline hover:text-red-900">
              Call 112 Now
            </a>
          </div>
        </aside>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-[#082f3b] to-[#123f4a] px-6 py-12 text-center text-white">
        <h2 className="text-3xl font-extrabold tracking-tight">MintAI</h2>
        <p className="mt-4 text-sm font-medium text-teal-100">
          Healthcare services, made easier with MintAI.
        </p>
        <p className="mt-8 text-sm text-teal-200/60">
          © 2026 MintAI. All rights reserved.
        </p>
      </footer>
    </main>
  );
}