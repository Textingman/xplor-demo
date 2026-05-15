"use client";

import { useState } from "react";
import Footer from "@/app/components/Footer";

export default function LandingPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    privacyAgreed: false,
    smsAgreed: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-5 py-3.5 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#8b1a2e] flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">W</span>
          </div>
          <span className="text-base font-semibold text-gray-900 tracking-tight">
            West Capital Lending
          </span>
        </div>
      </header>

      {/* Hero Section — no background image */}
      <section className="w-full flex items-center justify-center bg-[#8b1a2e] px-5 py-16">
        <div className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
          {/* Badge */}
          <span className="bg-white/20 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-white/30">
            Limited-Time Offer
          </span>

          {/* Headline */}
          <h1 className="text-white text-4xl md:text-5xl font-extrabold leading-tight">
            Unlock Your Home&apos;s Equity
          </h1>

          {/* Sub-headline */}
          <p className="text-red-100 text-lg md:text-xl leading-relaxed max-w-xl">
            Take advantage of our{" "}
            <span className="text-white font-bold">
              Home Equity Line of Credit (HELOC)
            </span>{" "}
            — competitive rates, flexible access, and fast approvals. Put your
            home&apos;s value to work for you.
          </p>

          {/* Video / Media */}
          <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-white/20 relative mt-2">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80"
              alt="Beautiful home representing HELOC opportunity"
              className="w-full object-cover"
              style={{ maxHeight: "300px" }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-[#8b1a2e] text-2xl ml-1">▶</span>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 bg-black/60 text-white text-xs px-3 py-1.5 rounded-full">
              Your Home. Your Equity. Your Future.
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="https://www.westcapitallending.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-block bg-white hover:bg-gray-100 text-[#8b1a2e] font-bold text-lg px-10 py-4 rounded-lg shadow-xl transition-colors duration-200 tracking-wide"
          >
            Get My Free Quote →
          </a>

          <p className="text-red-200 text-xs">
            *Subject to qualification. Terms and conditions apply.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
