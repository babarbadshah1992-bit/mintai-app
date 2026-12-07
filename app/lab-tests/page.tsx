"use client";

import { useMemo, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { getSupabase } from "../lib/supabase";

const categories = [
  "All Tests",
  "Blood Tests",
  "Diabetes",
  "Heart",
  "Thyroid",
  "Vitamins",
  "Health Checkup",
  "Other Tests",
];

type Test = any;
type Lab = any;

const primaryButton =
  "flex w-full min-h-[58px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#087f8b] to-[#10a6a6] px-6 py-4 text-base font-bold text-white shadow-md shadow-teal-900/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const secondaryButton =
  "flex w-full min-h-[58px] items-center justify-center gap-2 rounded-xl border border-[#087f70] bg-white px-6 py-4 text-base font-bold text-[#087f70] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-md active:scale-[0.98]";

function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function LabTestsPage() {
  // Data states
  const [tests, setTests] = useState<any[]>([]);
  const [labs, setLabs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Flow states
  const [selectedLab, setSelectedLab] = useState<Lab | null>(null);
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [bookingTest, setBookingTest] = useState<Test | null>(null);
  const [bookingDone, setBookingDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Tests");
  const [sort, setSort] = useState("recommended");

  // Form states
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Vapi");

  // Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      const [testsRes, labsRes] = await Promise.all([
        getSupabase().from("lab_tests").select("*").eq("is_active", true).order("id"),
        getSupabase().from("labs").select("*").eq("is_active", true).order("id")
      ]);

      if (testsRes.error) console.error("Error loading tests:", testsRes.error);
      else setTests((testsRes.data || []).map((t: any) => ({ ...t, oldPrice: t.old_price })));

      if (labsRes.error) console.error("Error loading labs:", labsRes.error);
      else setLabs((labsRes.data || []).map((l: any) => ({ ...l, image: l.image_url })));

      setIsLoading(false);
    };

    fetchData();
  }, []);

  // Filter logic for tests (checks if the test belongs to the selected lab)
  const filteredTests = useMemo(() => {
    if (!selectedLab) return [];

    const query = search.trim().toLowerCase();

    // Supabase me lab_tests table me 'lab_id' hona chahiye jo labs se connect karta ho
    const result = tests.filter((test) => {
      // Check if this test belongs to the selected lab
      // Agar database me relation alag hai (jaise test.lab_ids array), toh yahan logic change karna hoga.
      // Abhi ke liye hum maan rahe hain ki test.lab_id === selectedLab.id
      const belongsToLab = String(test.lab_id) === String(selectedLab.id);

      const matchesCategory =
        category === "All Tests" ||
        test.category?.trim().toLowerCase() === category.trim().toLowerCase();

      const matchesSearch =
        !query ||
        test.name?.toLowerCase().includes(query) ||
        test.category?.toLowerCase().includes(query);

      return belongsToLab && matchesCategory && matchesSearch;
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "recommended") result.sort((a, b) => Number(b.popular) - Number(a.popular));

    return result;
  }, [tests, search, category, sort, selectedLab]);

  function openBooking(test: Test) {
    setBookingTest(test);
    setBookingDone(false);
    setPatientName("");
    setPhone("");
    setCity(selectedLab?.city || "Vapi");
  }

  function closeBooking() {
    setBookingTest(null);
    setBookingDone(false);
    setPatientName("");
    setPhone("");
  }

  async function handleBooking(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  
  
  const { data: { session } } = await getSupabase().auth.getSession();

  setIsSubmitting(true);

  const { error } = await getSupabase().from("lab_bookings").insert([
    {
      test_id: bookingTest.id,
      test_name: bookingTest.name,
      lab_id: selectedLab.id,
      lab_name: selectedLab.name,
      patient_name: patientName.trim(),
      phone: phone,
      city: city,
      booking_status: "pending",
      user_id: session?.user?.id || null, // Ab ye line perfectly kaam karegi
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

  const handleBackToLabs = () => {
    setSelectedLab(null);
    setSearch("");
    setCategory("All Tests");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f9f7] text-[#17382f]">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-teal-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-extrabold tracking-[0.18em] text-emerald-800 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            MINTAI DIAGNOSTICS
          </span>

          <h1 className="mt-8 max-w-4xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Your Health Starts
            <span className="block text-emerald-700">
              With the Right Test.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Discover diagnostic tests, explore test information and find
            laboratory services near you with MintAI.
          </p>

          <div className="mt-9 grid max-w-xl gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() =>
                document.getElementById("explore-tests")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className={`${primaryButton} !text-white`}
            >
              Explore Lab Tests <span>→</span>
            </button>

            <button
              type="button"
              onClick={() =>
                document.getElementById("how-it-works")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className={secondaryButton}
            >
              How It Works
            </button>
          </div>
        </div>
      </section>

      {/* STEP 1: SELECT LAB */}
      {!selectedLab && (
        <section id="explore-tests" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                Step 1: Choose a Lab
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
                Select a Diagnostic Lab
              </h2>
              <p className="mt-3 text-gray-600">
                Pick a lab near you to see the tests and prices available.
              </p>
            </div>
          </div>

          {isLoading ? (
             <div className="mt-10 text-center text-gray-500">Loading labs...</div>
          ) : (
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {labs.map((lab) => (
  <article
    key={lab.id}
    className="group overflow-hidden rounded-[24px] border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col cursor-pointer"
    onClick={() => setSelectedLab(lab)}
  >
    <div className="relative h-56 overflow-hidden bg-emerald-50 flex items-center justify-center">
      {/* Condition: Agar Supabase me image hai tabhi img dikhega, warna icon dikhega */}
      {lab.image ? (
        <img
          src={lab.image}
          alt={`${lab.name} laboratory`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={(e) => {
            // Agar image link galat ho to use hide kar do
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <span className="text-6xl opacity-40">🏥</span>
      )}
      
      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-emerald-800 shadow">
        MintAI Lab Directory
      </span>
    </div>

    <div className="p-6 flex flex-col flex-1">
      <h3 className="text-xl font-extrabold">{lab.name}</h3>
      <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-emerald-700">
        {lab.city} {lab.state}
      </p>
      <p className="mt-3 text-sm leading-6 text-gray-500 line-clamp-2">
        {lab.address || "Address to be confirmed"}
      </p>
      
      <div className="mt-auto pt-6 flex flex-col gap-3">
        {/* View Tests Button (Original) */}
        <button className={`${primaryButton} !bg-emerald-700 !bg-none !text-white`}>
          View Available Tests →
        </button>

        {/* Google Maps Button (New) */}
        <a
          href={mapsUrl(lab.map_query || lab.mapQuery || `${lab.name} ${lab.address || ""} ${lab.city || ""}`)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation(); // Important: Card click ko rokega
          }}
          className={`${secondaryButton} !min-h-[48px] !py-3 !text-sm`}
        >
          📍 View on Google Maps ↗
        </a>
      </div>
    </div>
  </article>
))}
            </div>
          )}
        </section>
      )}

      {/* STEP 2: SELECT TEST */}
      {selectedLab && (
        <section id="explore-tests" className="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 md:px-8">
          
          {/* Selected Lab Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                Step 2: Choose a Test
              </p>
              <h2 className="mt-2 text-2xl font-black text-[#17382f]">
                Tests available at {selectedLab.name}
              </h2>
              <p className="text-sm text-gray-500 mt-1"> {selectedLab.city} {selectedLab.state}</p>
            </div>
            <button onClick={handleBackToLabs} className="text-sm font-bold text-emerald-700 hover:underline">
              ← Change Lab
            </button>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black tracking-tight md:text-3xl">
                Available Tests & Prices
              </h2>
            </div>
            <span className="rounded-full border border-emerald-100 bg-white px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm">
              {filteredTests.length} Tests Found
            </span>
          </div>

          {/* SEARCH BAR */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:flex-row">
            <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
              <svg className="h-6 w-6 shrink-0 text-emerald-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search CBC, thyroid, vitamin D..."
                className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-gray-400"
              />
              {search && (
                <button onClick={() => setSearch("")} className="shrink-0 text-sm font-bold text-gray-500 hover:text-gray-800">
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* CATEGORY FILTER */}
          <div className="mt-6">
            <div className="flex gap-3 overflow-x-auto pb-3">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`shrink-0 rounded-full border px-5 py-3 text-sm font-bold transition-all duration-200 ${
                    category === item
                      ? "border-[#087f70] bg-[#087f70] !text-white shadow-md"
                      : "border-gray-200 bg-white text-gray-700 hover:border-emerald-400 hover:bg-emerald-50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* TEST CARDS */}
          {filteredTests.length > 0 ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTests.map((test) => (
                <article
                  key={test.id}
                  className="group flex flex-col rounded-[24px] border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3" />
                        <path d="M7 16h10" />
                      </svg>
                    </div>
                    {test.popular && (
                      <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                        ★ Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                    {test.category}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-[#17382f]">
                    {test.name}
                  </h3>
                  <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-600">
                    {test.description}
                  </p>

                  <div className="my-5 space-y-3 border-t border-gray-100 pt-5 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className="text-gray-500">Report time</span>
                      <strong>{test.report}</strong>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-gray-500">Sample type</span>
                      <strong>{test.sample}</strong>
                    </div>
                  </div>

                  <div className="mt-auto rounded-2xl bg-[#f5f9f7] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs text-gray-500">Price at {selectedLab.name}</p>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-2xl font-black text-[#17382f]">
                            ₹{test.price}
                          </span>
                          {test.oldPrice && (
                            <span className="text-sm text-gray-400 line-through">
                              ₹{test.oldPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedTest(test)}
                        className={secondaryButton}
                      >
                        View Details →
                      </button>
                      <button
                        type="button"
                        onClick={() => openBooking(test)}
                        className={`${primaryButton} !text-white`}
                      >
                        Book Test →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
              <div className="text-5xl">🔍</div>
              <h3 className="mt-4 text-xl font-bold">No tests found</h3>
              <p className="mt-2 text-sm text-gray-500">
                This lab currently has no tests matching your filters.
              </p>
            </div>
          )}
        </section>
      )}

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-8 border-t border-gray-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
              Simple Process
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              How MintAI Lab Booking Works
            </h2>
            <p className="mt-4 text-gray-600">
              Find a test and submit your booking request in a few simple steps.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose Lab & Test",
                description: "Select a nearby lab, then find the test you need.",
                icon: "🔬",
              },
              {
                number: "02",
                title: "Submit Your Details",
                description: "Enter your name, mobile number and preferred city.",
                icon: "📝",
              },
              {
                number: "03",
                title: "Lab Confirmation",
                description: "The booking request needs confirmation from the selected lab.",
                icon: "🏥",
              },
            ].map((step) => (
              <div key={step.number} className="rounded-3xl border border-gray-200 bg-[#f5f9f7] p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="text-3xl font-black text-emerald-100">{step.number}</span>
                </div>
                <h3 className="mt-6 text-xl font-extrabold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEST DETAILS MODAL */}
      {selectedTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" onClick={() => setSelectedTest(null)}>
          <div role="dialog" className="my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">Test Information</p>
                <h2 className="mt-2 text-2xl font-black text-[#17382f]">{selectedTest.name}</h2>
              </div>
              <button onClick={() => setSelectedTest(null)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl font-bold text-gray-600 hover:bg-gray-200">×</button>
            </div>
            
            <p className="mt-5 text-sm leading-7 text-gray-600">{selectedTest.details}</p>
            
            <div className="mt-6 space-y-3 rounded-2xl bg-[#f5f9f7] p-5 text-sm">
              <div className="flex justify-between gap-3"><span className="text-gray-500">Category</span><strong>{selectedTest.category}</strong></div>
              <div className="flex justify-between gap-3"><span className="text-gray-500">Sample type</span><strong>{selectedTest.sample}</strong></div>
              <div className="flex justify-between gap-3"><span className="text-gray-500">Report time</span><strong>{selectedTest.report}</strong></div>
              <div className="flex justify-between gap-3"><span className="text-gray-500">Price at {selectedLab?.name}</span><strong className="text-lg text-emerald-800">₹{selectedTest.price}</strong></div>
            </div>

            <button
              onClick={() => { const t = selectedTest; setSelectedTest(null); openBooking(t); }}
              className={`${primaryButton} mt-6`}
            >
              Book This Test →
            </button>
          </div>
        </div>
      )}

      {/* BOOKING MODAL */}
      {bookingTest && selectedLab && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm" onClick={closeBooking}>
          <div role="dialog" className="my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl md:p-8" onClick={(e) => e.stopPropagation()}>
            {!bookingDone ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">MintAI Booking</p>
                    <h2 className="mt-2 text-2xl font-black">Confirm Booking</h2>
                  </div>
                  <button onClick={closeBooking} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl font-bold text-gray-600 hover:bg-gray-200">×</button>
                </div>

                <div className="mt-5 rounded-2xl bg-emerald-50 p-4 border border-emerald-100">
                  <p className="text-xs font-bold uppercase text-emerald-700">Booking Summary</p>
                  <h3 className="mt-1 font-extrabold text-lg">{bookingTest.name}</h3>
                  <p className="text-sm text-gray-600">at {selectedLab.name}</p>
                  <p className="mt-2 text-xl font-black text-emerald-800">₹{bookingTest.price}</p>
                </div>

                <form onSubmit={handleBooking} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-bold">Patient Name</label>
                    <input
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Enter patient full name"
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold">Mobile Number</label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      placeholder="10-digit mobile number"
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold">Preferred City</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                    >
                      <option value="Vapi">Vapi</option>
                      <option value="Valsad">Valsad</option>
                      <option value={selectedLab.city}>{selectedLab.city}</option>
                    </select>
                  </div>

                  <p className="text-xs leading-5 text-gray-500">
                    By submitting, you are requesting a booking at {selectedLab.name}. A representative will contact you to confirm.
                  </p>

                  <button type="submit" disabled={isSubmitting} className={primaryButton}>
                    {isSubmitting ? "Submitting..." : "Submit Booking Request →"}
                  </button>
                  
                  <button type="button" onClick={closeBooking} className={secondaryButton}>
                    Cancel
                  </button>
                </form>
              </>
            ) : (
                          <div className="py-8 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl text-emerald-700">✓</div>
              <h2 className="mt-6 text-2xl font-black">Booking Requested!</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                Your booking request for <strong>{bookingTest.name}</strong> at <strong>{selectedLab.name}</strong> has been generated.
              </p>
              
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-left">
                <p className="text-sm text-emerald-900 font-bold mb-1">Next Steps:</p>
                <p className="text-xs text-emerald-800 mb-4">Please contact the lab directly to confirm your booking and sample collection time.</p>
                
                <div className="flex flex-col gap-3">
                  {/* WHATSAPP BUTTON */}
                  <a
                    href={`https://wa.me/${(selectedLab.whatsapp_number || selectedLab.phone || "919876543210").replace(/\D/g, '')}?text=${encodeURIComponent(
                      `Hello ${selectedLab.name},\n\nI have a new booking via MintAI:\n\n👤 Patient: ${patientName}\n📞 Phone: ${phone}\n🧪 Test: ${bookingTest.name}\n📍 City: ${city}\n\nPlease confirm my booking.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#20bd5a]"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                    Send Details on WhatsApp
                  </a>

                  {/* CALL BUTTON */}
                  <a
                    href={`tel:${(selectedLab.phone || selectedLab.whatsapp_number || "919876543210").replace(/\D/g, '')}`}
                    className="flex items-center justify-center gap-2 rounded-lg border-2 border-emerald-600 bg-white px-4 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50"
                  >
                    📞 Call Lab Directly
                  </a>
                </div>
              </div>

              <button onClick={closeBooking} className="mt-6 text-sm font-bold text-gray-500 hover:text-gray-800">
                Close Window
              </button>
            </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#17382f] px-5 py-10 text-center text-white">
        <h2 className="text-2xl font-black tracking-wide">MintAI</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-emerald-100/70">
          Discover diagnostic tests and laboratory services with MintAI.
        </p>
        <p className="mt-6 text-xs text-emerald-100/50">
          © 2026 MintAI. All rights reserved.
        </p>
      </footer>
    </main>
  );
}