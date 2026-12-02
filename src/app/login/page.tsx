"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

export default function LoginSignupPage() {
  const router = useRouter();
  const { isLoggedIn, loginAccount, registerAccount } = useAuthStore();

  const [tab, setTab] = useState<"login" | "signup">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoggedIn) {
      router.replace("/");
    }
  }, [isLoggedIn, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    if (tab === "signup") {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters long.");
        return;
      }
      const res = registerAccount(fullName, email, password);
      if (!res.ok) {
        setError(res.error || "Could not create account.");
        return;
      }
      router.replace("/");
    } else {
      const res = loginAccount(email, password);
      if (!res.ok) {
        setError(res.error || "Login failed.");
        return;
      }
      router.replace("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-200/80 overflow-hidden">
        {/* Top Brand Banner matching EP Onboarding */}
        <div className="bg-gradient-to-b from-[#EAF0F8] to-white px-8 pt-8 pb-5">
          <div className="text-2xl font-extrabold tracking-tight text-[#124E96] mb-4">
            EP
          </div>
          <h1 className="text-2xl font-bold text-[#0F3D7A] leading-snug">
            {tab === "login" ? "Welcome back." : "Create your EP account."}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {tab === "login"
              ? "Sign in to start your personalised exam briefing."
              : "Set up your login credentials to get started."}
          </p>
        </div>

        <div className="px-8 pb-8">
          {/* Login / Sign Up Switcher */}
          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError("");
              }}
              className={`py-2 text-sm font-semibold rounded-lg transition cursor-pointer ${
                tab === "login"
                  ? "bg-white text-[#124E96] shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("signup");
                setError("");
              }}
              className={`py-2 text-sm font-semibold rounded-lg transition cursor-pointer ${
                tab === "signup"
                  ? "bg-white text-[#124E96] shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === "signup" && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#124E96] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#124E96] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#124E96] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 rounded-xl bg-[#124E96] hover:bg-[#0E3E78] py-3 text-sm font-semibold text-white shadow-sm transition cursor-pointer"
            >
              {tab === "login" ? "Log In" : "Create Account & Continue"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}