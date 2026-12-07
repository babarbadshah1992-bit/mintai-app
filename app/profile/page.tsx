"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "../lib/supabase"; // Apna sahi path daalna
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("details");

  // Reports ke liye state
  const [userReports, setUserReports] = useState<any[]>([]);

    useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await getSupabase().auth.getSession();
      if (!session) {
        router.push("/login");
        return;
      }
      setUser(session.user);
      
      // 1. Pehle data fetch karo
      const { data, error } = await getSupabase()
        .from("lab_bookings")
        .select("*")
        .eq("user_id", session.user.id) 
        .order("created_at", { ascending: false });

      // 2. Fir console log karo (Debugging ke liye)
      console.log("Profile Page - Logged in User ID:", session.user.id);
      console.log("Profile Page - Fetched Data:", data);
      console.log("Profile Page - Error:", error);

      // 3. Fir state update karo
      if (data) {
        setUserReports(data);
      }
      
      setIsLoading(false);
    };
    getUser();
  }, [router]);

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#f5f9f7] py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        
        <div className="mb-6">
          <Link href="/" className="text-sm font-bold text-[#087f70] hover:underline flex items-center gap-2">
            ← Back to Home
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* LEFT SIDEBAR */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 text-center sticky top-24">
              <div className="relative w-28 h-28 mx-auto mb-4">
                <img
                  src={user?.user_metadata?.avatar_url || user?.user_metadata?.picture || `https://ui-avatars.com/api/?name=${user?.email}&background=087f70&color=fff`}
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover border-4 border-emerald-50 shadow-md"
                  onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${user?.email}&background=087f70&color=fff`; }}
                />
              </div>
              <h2 className="text-xl font-black text-[#17382f]">{user?.user_metadata?.full_name || "MintAI User"}</h2>
              <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <button 
                  onClick={() => getSupabase().auth.signOut().then(() => router.push("/"))}
                  className="w-full rounded-xl bg-red-50 py-3 text-sm font-bold text-red-600 hover:bg-red-100 transition"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden min-h-[500px]">
              
              {/* Tabs */}
              <div className="flex border-b border-gray-100 overflow-x-auto">
                <button onClick={() => setActiveTab("details")} className={`flex-1 py-4 text-sm font-bold whitespace-nowrap px-4 transition ${activeTab === "details" ? "text-[#087f70] border-b-2 border-[#087f70] bg-emerald-50/30" : "text-gray-500 hover:bg-gray-50"}`}>
                  My Details
                </button>
                <button onClick={() => setActiveTab("bookings")} className={`flex-1 py-4 text-sm font-bold whitespace-nowrap px-4 transition ${activeTab === "bookings" ? "text-[#087f70] border-b-2 border-[#087f70] bg-emerald-50/30" : "text-gray-500 hover:bg-gray-50"}`}>
                  My Bookings
                </button>
                <button onClick={() => setActiveTab("reports")} className={`flex-1 py-4 text-sm font-bold whitespace-nowrap px-4 transition ${activeTab === "reports" ? "text-[#087f70] border-b-2 border-[#087f70] bg-emerald-50/30" : "text-gray-500 hover:bg-gray-50"}`}>
                  My Reports
                </button>
              </div>

              <div className="p-6">
                
                {/* 1. Details Tab */}
                {activeTab === "details" && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-[#17382f]">Personal Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Full Name</p>
                        <p className="font-semibold text-gray-800">{user?.user_metadata?.full_name || "Not provided"}</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-2xl">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">Email Address</p>
                        <p className="font-semibold text-gray-800">{user?.email}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Bookings Tab */}
                {activeTab === "bookings" && (
                  <div>
                    <h3 className="text-lg font-bold text-[#17382f] mb-4">Recent Bookings</h3>
                    <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                      <div className="text-4xl mb-3">📅</div>
                      <p className="text-gray-500 font-medium">You haven't made any bookings yet.</p>
                      <Link href="/lab-tests" className="inline-block mt-4 rounded-xl bg-[#087f70] px-6 py-2.5 text-sm font-bold !text-white hover:bg-[#066b5e]">
                        Book a Lab Test
                      </Link>
                    </div>
                  </div>
                )}

                {/* 3. Reports Tab (Lab Reports) */}
                {activeTab === "reports" && (
                  <div>
                    <h3 className="text-lg font-bold text-[#17382f] mb-4">My Lab Reports</h3>
                    
                    {userReports.length === 0 ? (
                      <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                        <div className="text-4xl mb-3">📄</div>
                        <p className="text-gray-500 font-medium">No reports available yet.</p>
                        <p className="text-xs text-gray-400 mt-1">Once your lab uploads the report, it will appear here.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {userReports.map((booking) => (
                          <div key={booking.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-xl text-emerald-800">📄</div>
                              <div>
                                <p className="font-bold text-gray-800">{booking.test_name}</p>
                                <p className="text-xs text-gray-500">{booking.lab_name} | {new Date(booking.created_at).toLocaleDateString()}</p>
                              </div>
                            </div>
                            
                            {/* View Report Button */}
                            {booking.report_url ? (
                              <a 
                                href={booking.report_url} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-bold !text-white hover:bg-emerald-700 transition"
                              >
                                View Report
                              </a>
                            ) : (
                              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg">Pending</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}