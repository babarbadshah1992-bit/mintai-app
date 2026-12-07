
"use client";

import { useMemo, useState, useEffect } from "react";
import { getSupabase } from "../lib/supabase";

type Doctor = {
  id: number;
  name: string;
  specialty: string;
  experience: number;
  location: string | null;
  consultation_fee: number | null;
  rating: number | null;
  image_url: string | null;
  whatsapp_number: string | null;
  is_active: boolean;
};

const specialties = [
  "All Doctors",
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Orthopedic",
  "Dentist",
  "Pediatrician",
  "Gynecologist",
];

const primaryButtonStyle = {
  background: "linear-gradient(135deg, #078b80, #006b62)",
  color: "#ffffff",
};

function getInitials(name: string) {
  return name
    .replace("Dr.", "")
    .trim()
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [active, setActive] = useState("All Doctors");
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDoctors() {
      setLoading(true);
      setError("");

      const { data, error } = await getSupabase()
        .from("doctors")
        .select(
          "id, name, specialty, experience, location, consultation_fee, rating, image_url, is_active, whatsapp_number"
    
        )
        .eq("is_active", true)
        .order("name");

      if (error) {
        console.error("Doctors fetch error:", error);
        setError("Unable to load doctors. Please try again.");
        setDoctors([]);
      } else {
        setDoctors((data || []) as Doctor[]);
      }

      setLoading(false);
    }

    fetchDoctors();
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return doctors.filter((doctor) => {
      const matchesSpecialty =
        active === "All Doctors" || doctor.specialty === active;

      const matchesSearch =
        !query ||
        doctor.name.toLowerCase().includes(query) ||
        doctor.specialty.toLowerCase().includes(query) ||
        (doctor.location || "").toLowerCase().includes(query);

      return matchesSpecialty && matchesSearch;
    });
  }, [doctors, active, search]);

  const resetFilters = () => {
    setSearch("");
    setActive("All Doctors");
  };

  return (
    <main className="min-h-screen bg-[#f5f9f7] text-[#17332b]">
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">

        {/* HEADER */}
        <div className="animate-[fadeUp_.6s_ease-out]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            MintAI Healthcare
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#153b30] md:text-6xl">
            Find the Right
            <span className="block text-emerald-700">
              Doctor for You.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
            Discover healthcare professionals by speciality and location.
            Explore doctor profiles and make informed healthcare decisions
            with MintAI.
          </p>
        </div>

        {/* SEARCH */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 flex flex-col gap-3 rounded-3xl border border-gray-200 bg-white p-3 shadow-[0_12px_40px_rgba(15,60,45,0.07)] transition-all duration-300 focus-within:border-emerald-400 focus-within:shadow-lg sm:flex-row"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
            <svg
              className="h-6 w-6 shrink-0 text-emerald-700"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctor, speciality or city..."
              aria-label="Search doctors"
              className="w-full min-w-0 bg-transparent py-4 text-base text-gray-800 outline-none placeholder:text-gray-400"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                style={{ color: "#475569" }}
                className="shrink-0 rounded-lg px-3 py-2 text-sm font-bold transition hover:bg-gray-100"
              >
                Clear
              </button>
            )}
          </div>

          <button
            type="submit"
            style={primaryButtonStyle}
            className="min-h-14 rounded-2xl px-8 py-4 text-base font-bold shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            Search Doctors →
          </button>
        </form>

        {/* SPECIALITY FILTERS */}
        <div className="mt-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">
            Browse by speciality
          </p>

          <div className="flex flex-wrap gap-3">
            {specialties.map((specialty) => {
              const isActive = active === specialty;

              return (
                <button
                  key={specialty}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(specialty)}
                  style={
                    isActive
                      ? {
                          backgroundColor: "#087F70",
                          color: "#FFFFFF",
                          borderColor: "#087F70",
                        }
                      : {
                          backgroundColor: "#FFFFFF",
                          color: "#334155",
                          borderColor: "#E2E8F0",
                        }
                  }
                  className={`rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                    isActive ? "shadow-md shadow-emerald-900/15" : ""
                  }`}
                >
                  {specialty}
                </button>
              );
            })}
          </div>
        </div>

        {/* RESULTS HEADING */}
        <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
              Healthcare professionals
            </p>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#173b30] md:text-3xl">
              Available Doctors
            </h2>
          </div>

          <span className="rounded-full border border-emerald-100 bg-white px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm">
            {filtered.length} {filtered.length === 1 ? "Doctor" : "Doctors"}
          </span>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="mt-8 rounded-3xl bg-white p-12 text-center shadow-sm">
            <p className="text-lg font-semibold text-emerald-700">
              Loading doctors...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="mt-8 rounded-3xl border border-red-100 bg-red-50 p-8 text-center text-red-700">
            {error}
          </div>
        )}

        {/* DOCTOR CARDS */}
        {!loading && !error && filtered.length > 0 && (
          <div className="mt-7 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doctor, index) => (
              <article
                key={doctor.id}
                style={{ animationDelay: `${index * 100}ms` }}
                className="group flex h-full animate-[fadeUp_.6s_ease-out_both] flex-col overflow-hidden rounded-[26px] border border-gray-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(20,60,45,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-[0_22px_50px_rgba(20,90,65,0.12)]"
              >
                {/* DOCTOR IDENTITY */}
                <div className="flex items-center gap-4">
                  <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-50 text-xl font-extrabold text-emerald-800 ring-4 ring-emerald-50 transition-transform duration-300 group-hover:scale-105">
                    {doctor.image_url ? (
                      <img
                        src={doctor.image_url}
                        alt={doctor.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      getInitials(doctor.name)
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-extrabold text-[#173b30]">
                      {doctor.name}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-emerald-700">
                      {doctor.specialty}
                    </p>

                    {doctor.rating !== null && doctor.rating > 0 && (
                      <span className="mt-2 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700">
                        ★ {doctor.rating} Rating
                      </span>
                    )}
                  </div>
                </div>

                {/* DOCTOR DETAILS */}
                <div className="my-6 flex-1 space-y-4 border-y border-gray-100 py-5">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      ◷
                    </span>
                    <span>{doctor.experience} years experience</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      ♧
                    </span>
                    <span>{doctor.location || "Location not available"}</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-700">
                      ₹
                    </span>
                    <span>
                      Consultation fee:{" "}
                      <strong className="text-gray-900">
                        ₹{doctor.consultation_fee ?? 0}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* PROFILE BUTTON */}
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(doctor)}
                  style={primaryButtonStyle}
                  className="mt-auto flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-base font-bold shadow-lg shadow-emerald-900/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                 Book Appointment →
                </button>
              </article>
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && filtered.length === 0 && (
          <div className="mt-8 rounded-[26px] border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="text-5xl" aria-hidden="true">
              🔍
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              No doctors found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another doctor name, speciality or city.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              style={primaryButtonStyle}
              className="mt-6 rounded-xl px-7 py-3.5 font-bold shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Reset Filters →
            </button>
          </div>
        )}

        {/* DISCLAIMER */}
        <div className="mt-10 rounded-2xl border border-amber-100 bg-amber-50/70 p-4 text-xs leading-6 text-amber-900">
          <strong>Important:</strong> Doctor profiles and consultation
          information should be verified before relying on them for
          healthcare services.
        </div>
      </section>

      {/* DOCTOR PROFILE MODAL */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09251d]/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg animate-[fadeUp_.3s_ease-out] rounded-[28px] border border-white/50 bg-white p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-emerald-100 text-xl font-extrabold text-emerald-800">
                  {selectedDoctor.image_url ? (
                    <img
                      src={selectedDoctor.image_url}
                      alt={selectedDoctor.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    getInitials(selectedDoctor.name)
                  )}
                </div>

                <div>
                  <h2 className="text-xl font-extrabold text-[#173b30]">
                    {selectedDoctor.name}
                  </h2>

                  <p className="mt-1 text-sm font-semibold text-emerald-700">
                    {selectedDoctor.specialty}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                aria-label="Close profile"
                style={{
                  backgroundColor: "#F1F5F9",
                  color: "#334155",
                }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold transition hover:bg-gray-200"
              >
                ×
              </button>
            </div>

            <div className="mt-7 space-y-4 rounded-2xl bg-[#f5f9f7] p-5 text-sm text-gray-700">
              <p>
                <strong>Specialty:</strong>{" "}
                {selectedDoctor.specialty}
              </p>

              <p>
                <strong>Experience:</strong>{" "}
                {selectedDoctor.experience} years
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {selectedDoctor.location || "Not available"}
              </p>

              <p>
                <strong>Consultation fee:</strong>{" "}
                ₹{selectedDoctor.consultation_fee ?? 0}
              </p>

              {selectedDoctor.rating !== null &&
                selectedDoctor.rating > 0 && (
                  <p>
                    <strong>Rating:</strong> ★ {selectedDoctor.rating}
                  </p>
                )}
            </div>
           <button
  type="button"
  onClick={() => {
    const phone = selectedDoctor.whatsapp_number;

    if (!phone) {
      alert("Doctor WhatsApp number is not available.");
      return;
    }

    const message = encodeURIComponent(
      `Hello Dr. ${selectedDoctor.name}, I found your profile on MintAI and would like to book an appointment.`
    );

    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  }}
  style={primaryButtonStyle}
  className="mt-4 min-h-14 w-full rounded-2xl px-6 py-4 font-bold shadow-lg transition-all duration-300"
>
  Book Appointment →
</button>

            <button
              type="button"
              onClick={() => setSelectedDoctor(null)}
              style={primaryButtonStyle}
              className="mt-6 min-h-14 w-full rounded-2xl px-6 py-4 font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Close Profile
            </button>
          </div>
        </div>
      )}

      {/* ANIMATIONS */}
      <style jsx global>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
