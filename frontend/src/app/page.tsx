"use client";

import FAQSection from "@/components/landing/FAQSection";
import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";
import LandingHero from "@/components/landing/LandingHero";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import { userAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const { user } = userAuthStore();
  const router = useRouter();

  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.type === "doctor") {
      router.replace("/doctor/dashboard");
    }
  }, [user, router]);

  if (user?.type === "doctor") {
    return null;
  }

  const handlePredict = async () => {
    if (!input.trim()) {
      alert("Please enter symptoms first");
      return;
    }

    const symptomsArray = input
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8000/api/ai/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ symptoms: symptomsArray }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      alert("Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header showDashboardNav={false} />

      <main className="pt-16">
        <LandingHero />

        {/* AI Symptom Checker */}
        <div className="mt-20 flex flex-col items-center text-center px-4">
          <h2 className="text-3xl font-bold text-blue-900 mb-4">
            AI Symptom Checker 🧠
          </h2>

          <p className="text-gray-600 mb-6 max-w-xl">
            Enter your symptoms and get instant AI prediction with doctor recommendation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <input
              type="text"
              placeholder="e.g. fever, cough, headache"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handlePredict();
              }}
              className="border border-gray-300 px-5 py-3 rounded-full w-80 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            />

            <button
              onClick={handlePredict}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-full hover:from-blue-700 hover:to-blue-800 transition shadow-md disabled:opacity-50"
            >
              {loading ? "Predicting..." : "Predict"}
            </button>
          </div>

          {result && (
            <div className="mt-8 bg-blue-50 border border-blue-200 p-6 rounded-xl shadow-md w-full max-w-md animate-fade-in">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">
                Prediction Result
              </h3>

              <div className="space-y-2 text-left">
                <p className="text-lg">
                  🦠 <strong>Disease:</strong> {result.disease}
                </p>

                <p className="text-lg">
                  👨‍⚕️ <strong>Doctor:</strong> {result.doctor}
                </p>
                <p>
                      <strong>Confidence:</strong> {result.confidence}%
                </p>
              <button
               onClick={() =>
               router.push(
               `/doctor-list?specialization=${encodeURIComponent(result.doctor)}`
               )
               }
  className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition"
>
  Book Appointment
</button>
                <p className="text-sm text-gray-500 mt-2">
                  *AI-based prediction only. Not medical diagnosis.
                </p>
              </div>
            </div>
          )}
        </div>

        <TestimonialsSection />
        <FAQSection />
        <Footer />
      </main>
    </div>
  );
}