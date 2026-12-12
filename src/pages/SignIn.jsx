import React, { useState } from 'react';

export default function SignIn() {
  const [email, setEmail] = useState('elena@atelierstock.co');
  const [password, setPassword] = useState('QuietInventory2026!');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your Supabase auth.signInWithPassword({ email, password }) here
    console.log('Signing in with:', { email, password });
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row font-sans-ui text-[#1A1A18] bg-[#F8F7F2] selection:bg-[#36B37E]/20">
      {/* LEFT PANEL: Sign In Form (58% width on desktop) */}
      <div className="w-full lg:w-[58%] flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-8 bg-[#F8F7F2]">
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between w-full">
          {/* Custom STox Brand Mark */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#1A1A18] flex items-center justify-center relative shadow-xs">
              <span className="font-serif-editorial text-white text-xl leading-none">
                S
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#36B37E] absolute top-1.5 right-1.5" />
            </div>
            <span className="font-serif-editorial text-2xl tracking-tight text-[#1A1A18]">
              ST<span className="italic">o</span>x
            </span>
          </a>

          {/* Status & Switch Link */}
          <div className="flex items-center gap-6 text-xs">
            <span className="font-mono-tech tracking-widest text-[#73716C] uppercase hidden sm:inline">
              STATUS • ONLINE
            </span>
            <a
              href="/signup"
              className="text-[#1A1A18] font-medium hover:text-[#36B37E] transition-colors"
            >
              Create account
            </a>
          </div>
        </header>

        {/* Main Center Form Container */}
        <main className="w-full max-w-[440px] mx-auto my-12 lg:my-0">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3F1E8] text-[#1D7A52] text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#36B37E]" />
            <span>Merchant Access</span>
          </div>

          {/* Editorial Headline */}
          <h1 className="font-serif-editorial text-5xl sm:text-[56px] leading-[1.05] tracking-tight text-[#1A1A18] mb-3">
            Return to your stockroom.
          </h1>
          <p className="text-[#73716C] text-base mb-9">
            Pick up right where you left off.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-[11px] font-semibold tracking-wider uppercase text-[#73716C] mb-2"
              >
                Work or Store Email
              </label>
              <div className="relative flex items-center">
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@store.com"
                  className="w-full h-12 px-4 pr-10 rounded-xl bg-white border border-[#E2DFD7] text-sm text-[#1A1A18] placeholder:text-[#A8A59E] focus:outline-none focus:border-[#1A1A18] transition-colors"
                />
                {email.includes('@') && email.includes('.') && (
                  <span
                    title="Valid email format"
                    className="w-2 h-2 rounded-full bg-[#36B37E] absolute right-4"
                  />
                )}
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-[11px] font-semibold tracking-wider uppercase text-[#73716C]"
                >
                  Password
                </label>
                <a
                  href="/forgot-password"
                  className="text-xs text-[#73716C] hover:text-[#1A1A18] transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative flex items-center">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full h-12 px-4 pr-16 rounded-xl bg-white border border-[#E2DFD7] text-sm text-[#1A1A18] placeholder:text-[#A8A59E] focus:outline-none focus:border-[#1A1A18] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-xs font-medium text-[#73716C] hover:text-[#1A1A18] transition-colors cursor-pointer"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#1A1A18] hover:bg-[#2E2E2B] active:scale-[0.99] text-white text-sm font-medium flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <span>Sign in</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        </main>

        {/* Bottom Footer */}
        <footer className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#73716C] pt-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#36B37E]" />
            <span>STox Sanctuary • Handcrafted for Physical Spaces</span>
          </div>
          <span>© 2026 STox OS</span>
        </footer>
      </div>

      {/* RIGHT PANEL: Visual Showcase (42% width on desktop) */}
      <div className="w-full lg:w-[42%] bg-[#EFECE6] border-t lg:border-t-0 lg:border-l border-[#E2DFD7]/60 flex flex-col justify-between px-8 sm:px-12 lg:px-14 py-8">
        {/* Top Metadata Header */}
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono-tech tracking-widest text-[#73716C] uppercase">
            ARCHIVE TIER • ACTIVE SESSION
          </span>
          <div className="flex items-center gap-2 text-[#1A1A18] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#36B37E]" />
            <span>Live Sync</span>
          </div>
        </div>

        {/* Centerpiece Architectural Diagram */}
        <div className="my-14 lg:my-0 flex items-center justify-center">
          <div className="relative w-full max-w-[360px]">
            {/* Subtle Architectural Grid Lines */}
            <div
              aria-hidden="true"
              className="w-48 h-24 mx-auto border-x border-t border-dashed border-[#D5D1C8] relative"
            >
              <div className="w-full border-b border-dashed border-[#D5D1C8] absolute top-1/2" />
            </div>

            {/* Base Ledger Card */}
            <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-5 shadow-[0_20px_50px_rgba(26,26,24,0.06)] border border-[#E2DFD7]/80 relative z-10">
              {/* Ledger Header */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#73716C]">
                  INVENTORY LEDGER
                </span>
                <span className="text-xs font-medium text-[#73716C]">
                  99.8%
                </span>
              </div>

              {/* Aisle Rows */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F4F7F4] border border-[#E3EDE6] text-xs">
                  <span className="text-[#1A1A18] font-medium">
                    Aisle 01 • Ceramics
                  </span>
                  <span className="font-medium text-[#1D7A52]">142 units</span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] text-xs">
                  <span className="text-[#1A1A18]">Aisle 02 • Linens</span>
                  <span className="font-medium text-[#1A1A18]">86 units</span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] text-xs">
                  <span className="text-[#1A1A18]">Aisle 03 • Glassware</span>
                  <span className="text-[#73716C]">64 units</span>
                </div>
              </div>
            </div>

            {/* Overlapping Dark Merchant Keycard */}
            <div className="w-[245px] bg-[#161614] text-white rounded-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.18)] border border-white/10 absolute -top-6 -left-3 sm:-left-6 z-20">
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono-tech text-[10px] tracking-widest uppercase text-[#A8A59E]">
                  PASS #01 • VERIFIED
                </span>
                <span className="w-2 h-2 rounded-full bg-[#36B37E]" />
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-medium text-white">
                    Atelier Keycard
                  </p>
                  <p className="text-[11px] text-[#8E8C86] mt-0.5">
                    Terminal 04 • Main Floor
                  </p>
                </div>

                {/* Shield Check Icon */}
                <div className="w-7 h-7 rounded-lg bg-[#36B37E]/15 flex items-center justify-center text-[#36B37E]">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Quote */}
        <div className="pt-6 border-t border-[#DFDCD4]">
          <blockquote className="font-serif-editorial italic text-2xl sm:text-[26px] leading-snug text-[#1A1A18] mb-2">
            “Calm order, waiting whenever you open the doors.”
          </blockquote>
          <p className="text-xs text-[#73716C]">
            Your physical inventory, synchronized across every terminal.
          </p>
        </div>
      </div>
    </div>
  );
}