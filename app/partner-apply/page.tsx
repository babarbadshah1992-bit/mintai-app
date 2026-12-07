"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "../lib/supabase";

export default function PartnerApplyPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Base form state
  const [form, setForm] = useState({
    business_name: "",
    partner_type: "Hospital",
    phone: "",
    city: "",
    email: "",
    address: "",
    // Dynamic fields (will be saved inside JSONB)
    registration_no: "",
    specialties: "",
    doctor_degree: "",
    experience: "",
    consultation_fee: "",
    driver_name: "",
    ambulance_number: "",
    vehicle_type: "BLS",
    blood_groups: "",
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Prepare dynamic details based on partner type
    let dynamicDetails = {};
    if (form.partner_type === "Doctor") {
      dynamicDetails = {
        doctor_degree: form.doctor_degree,
        specialties: form.specialties,
        experience: form.experience,
        consultation_fee: form.consultation_fee,
      };
    } else if (form.partner_type === "Ambulance") {
      dynamicDetails = {
        driver_name: form.driver_name,
        ambulance_number: form.ambulance_number,
        vehicle_type: form.vehicle_type,
      };
    } else if (form.partner_type === "Blood Bank") {
      dynamicDetails = {
        registration_no: form.registration_no,
        blood_groups: form.blood_groups,
      };
    } else {
      // Hospital, Clinic, Lab
      dynamicDetails = {
        registration_no: form.registration_no,
        specialties: form.specialties,
      };
    }

    // Insert into Supabase
    const { error } = await getSupabase().from("partners").insert([
      {
        business_name: form.business_name,
        partner_type: form.partner_type,
        phone: form.phone,
        city: form.city,
        email: form.email,
        address: form.address,
        details: dynamicDetails, // Saving the dynamic JSON data
        is_approved: false,
        role: "partner",
      },
    ]);

    setIsLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess(true);
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[#f5f9f7] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl text-emerald-700 mb-6">✓</div>
          <h1 className="text-2xl font-black text-[#17382f]">Application Submitted!</h1>
          <p className="text-sm text-gray-500 mt-3 mb-8">
            Thank you for applying. Our team will review your application and approve it within 24 hours.
          </p>
          <button onClick={() => router.push("/")} className="w-full rounded-xl bg-[#087f70] py-3 font-bold text-white hover:bg-[#066b5e]">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f9f7] py-12 px-4 flex justify-center">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-black text-[#17382f] text-center">Become a Partner</h1>
        <p className="text-sm text-gray-500 text-center mt-2 mb-8">Join MintAI to reach more patients.</p>

        {error && <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* COMMON FIELDS */}
          <div>
            <label className="text-sm font-bold text-gray-700">Partner Type</label>
            <select name="partner_type" value={form.partner_type} onChange={handleChange} className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70] bg-white font-semibold text-[#087f70]">
              <option value="Hospital">Hospital</option>
              <option value="Clinic">Clinic</option>
              <option value="Diagnostic Lab">Diagnostic Lab</option>
              <option value="Doctor">Doctor</option>
              <option value="Blood Bank">Blood Bank</option>
              <option value="Ambulance">Ambulance Service</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">
              {form.partner_type === "Doctor" ? "Doctor Full Name" : "Business / Facility Name"}
            </label>
            <input required name="business_name" value={form.business_name} onChange={handleChange} placeholder={form.partner_type === "Doctor" ? "e.g. Dr. Rajesh Mehta" : "e.g. City Hospital"} className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-bold text-gray-700">City</label>
              <input required name="city" value={form.city} onChange={handleChange} placeholder="e.g. Vapi" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">Phone Number</label>
              <input required maxLength={10} name="phone" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value.replace(/\D/g, "")})} placeholder="10-digit mobile" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">Email Address</label>
            <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="business@email.com" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
          </div>

          <div>
            <label className="text-sm font-bold text-gray-700">Full Address</label>
            <textarea required name="address" value={form.address} onChange={handleChange} placeholder="Street, Area, Landmark" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" rows={2}></textarea>
          </div>

          {/* ========================================= */}
          {/* DYNAMIC FIELDS BASED ON PARTNER TYPE      */}
          {/* ========================================= */}
          
          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Specific Details</p>

            {/* 1. DOCTOR SPECIFIC */}
            {form.partner_type === "Doctor" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-bold text-gray-700">Degree (MBBS, MD...)</label>
                    <input required name="doctor_degree" value={form.doctor_degree} onChange={handleChange} placeholder="MBBS" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700">Specialty</label>
                    <input required name="specialties" value={form.specialties} onChange={handleChange} placeholder="Cardiologist" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-bold text-gray-700">Experience (Years)</label>
                    <input required type="number" name="experience" value={form.experience} onChange={handleChange} placeholder="5" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700">Consultation Fee (₹)</label>
                    <input required type="number" name="consultation_fee" value={form.consultation_fee} onChange={handleChange} placeholder="500" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                  </div>
                </div>
              </div>
            )}

            {/* 2. AMBULANCE SPECIFIC */}
            {form.partner_type === "Ambulance" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-bold text-gray-700">Driver Name</label>
                    <input required name="driver_name" value={form.driver_name} onChange={handleChange} placeholder="Full Name" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700">Ambulance Number</label>
                    <input required name="ambulance_number" value={form.ambulance_number} onChange={handleChange} placeholder="GJ-15-AB-1234" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Ambulance Type</label>
                  <select name="vehicle_type" value={form.vehicle_type} onChange={handleChange} className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70] bg-white">
                    <option value="BLS">Basic Life Support (BLS)</option>
                    <option value="ALS">Advanced Life Support (ALS)</option>
                    <option value="Patient Transport">Patient Transport</option>
                  </select>
                </div>
              </div>
            )}

            {/* 3. BLOOD BANK SPECIFIC */}
            {form.partner_type === "Blood Bank" && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-gray-700">License / Registration No.</label>
                  <input required name="registration_no" value={form.registration_no} onChange={handleChange} placeholder="License Number" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Available Blood Groups</label>
                  <input required name="blood_groups" value={form.blood_groups} onChange={handleChange} placeholder="e.g. A+, B+, O+, AB-" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                </div>
              </div>
            )}

            {/* 4. HOSPITAL / CLINIC / LAB SPECIFIC */}
            {(form.partner_type === "Hospital" || form.partner_type === "Clinic" || form.partner_type === "Diagnostic Lab") && (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-gray-700">Registration / License No.</label>
                  <input required name="registration_no" value={form.registration_no} onChange={handleChange} placeholder="Facility License Number" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700">Key Services / Specialties</label>
                  <input required name="specialties" value={form.specialties} onChange={handleChange} placeholder="e.g. ICU, Cardiology, Blood Tests" className="w-full mt-1 rounded-xl border border-gray-200 p-3 outline-none focus:border-[#087f70]" />
                </div>
              </div>
            )}

          </div>

          <button type="submit" disabled={isLoading} className="w-full mt-6 rounded-xl bg-[#087f70] py-4 font-bold !text-white transition hover:bg-[#066b5e] disabled:opacity-70">
            {isLoading ? "Submitting..." : "Submit Application →"}
          </button>
        </form>
      </div>
    </div>
  );
}