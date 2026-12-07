"use client";

import { useState } from "react";
import { getSupabase } from "../lib/supabase"; // Apna path check kar lena
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [role, setRole] = useState<"user" | "partner">("user");

  async function handleGoogleLogin() {
    setIsLoading(true);
    setError("");

    try {
      const { error } = await getSupabase().auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?role=${role}`,
        },
      });

      if (error) throw error;
    } catch (err: any) {
      setError(err.message || "Failed to login with Google. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f9f7] flex flex-col justify-between">
      
      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-[32px] shadow-2xl shadow-emerald-900/5 border border-gray-100 p-8 sm:p-10">
          
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black tracking-tight">
  Welcome to <span className="text-[#17382f]">Mint</span><span className="text-[#087f70]">AI</span>
</h1>
            {/* User ke faide wali line yahan add ki hai */}
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">
              Login to manage your health, book appointments, and order everyday essentials.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl bg-red-50 border border-red-100 p-4 text-sm font-semibold text-red-600">
              {error}
            </div>
          )}

          {/* Role Selection Toggle */}
          <div className="flex bg-gray-100/80 p-1.5 rounded-2xl mb-8">
            <button
              onClick={() => setRole("user")}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${
                role === "user" ? "bg-white text-[#087f70] shadow-sm" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              I am a User
            </button>
            <button
              onClick={() => setRole("partner")}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${
                role === "partner" ? "bg-white text-[#087f70] shadow-sm" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              I am a Partner
            </button>
          </div>

          {/* Google Login Button */}
          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 rounded-2xl border-2 border-gray-200 bg-white px-6 py-4 font-bold text-gray-700 transition hover:bg-gray-50 hover:border-gray-300 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="animate-spin text-xl">⌛</span>
            ) : (
              <>
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500 leading-relaxed">
              By continuing, you agree to MintAI's <br/>
              <a href="#" className="text-[#087f70] font-bold hover:underline">Terms of Service</a> & <a href="#" className="text-[#087f70] font-bold hover:underline">Privacy Policy</a>.
            </p>
          </div>

        </div>
      </main>

      {/* Footer (Aapke screenshot ke hisab se) */}
      <footer className="w-full bg-[#0d2b30] px-6 py-12 text-center text-white mt-auto">
        <h2 className="text-3xl font-extrabold tracking-tight mb-4">MintAI</h2>
        <p className="text-sm font-medium text-teal-50/90">
          Discover hospitals, clinics and healthcare services with MintAI.
        </p>
        <p className="mt-8 text-xs text-teal-200/60">
          © 2026 MintAI. All rights reserved.
        </p>
      </footer>

    </div>
  );
}