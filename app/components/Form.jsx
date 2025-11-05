// Save as app/send/page.jsx or components/SendPage.jsx (Next.js App router -> put in app route with "use client")
"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Dark Neon Send Proposal Page (React + Tailwind + GSAP)
// Requirements: tailwindcss set up and `npm i gsap`.

export default function SendPage() {
  const [to, setTo] = useState("");
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [toast, setToast] = useState(null); // {type: 'success'|'error', text: string}

  const cardRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.from(cardRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    })
      .from(
        formRef.current.querySelectorAll(".neon-input"),
        {
          y: 12,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=.4"
      )
      .from(
        formRef.current.querySelectorAll(".neon-btn"),
        { scale: 0.98, opacity: 0, duration: 0.4, stagger: 0.08 },
        "-=.4"
      );
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(id);
  }, [toast]);

  const validateEmail = (email) => {
    // Simple but practical email check
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setEmailError("");

    if (!validateEmail(to)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    if (!senderName.trim()) {
      setToast({ type: "error", text: "Please enter your name." });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, senderName }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to send.");

      setMessage(data.message || "Proposal sent successfully!");
      setToast({ type: "success", text: data.message || "Proposal sent ✔" });
      setTo("");
      setSenderName("");
    } catch (err) {
      console.error(err);
      setToast({
        type: "error",
        text: err.message || "Failed to send the proposal.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#04040a] p-6">
      <div
        ref={cardRef}
        className="max-w-xl w-full rounded-3xl p-8 relative overflow-hidden shadow-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(18,10,36,0.7), rgba(10,12,30,0.85))",
          boxShadow:
            "0 10px 40px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.03)",
        }}
      >
        {/* Neon glow decorative blobs */}
        <div
          className="pointer-events-none absolute -left-20 -top-20 w-60 h-60 rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #7c3aed 0%, transparent 40%)",
          }}
        />
        <div
          className="pointer-events-none absolute -right-28 -bottom-24 w-72 h-72 rounded-full blur-3xl opacity-25"
          style={{
            background:
              "radial-gradient(circle at 70% 70%, #06b6d4 0%, transparent 40%)",
          }}
        />

        <h1 className="text-3xl font-semibold text-white mb-1 tracking-tight">
          Send Proposal
        </h1>
        <p className="text-sm text-slate-300 mb-6">
          Quickly send a proposal email to your client — beautiful and fast.
        </p>

        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-300 mb-2 block">
              Client Email
            </label>
            <div className="relative">
              <input
                className="neon-input w-full rounded-lg px-4 py-3 bg-transparent border border-[rgba(255,255,255,0.08)] focus:border-[#7c3aed] focus:outline-none text-white placeholder:text-slate-400"
                type="email"
                placeholder="client@example.com"
                value={to}
                onChange={(e) => {
                  setTo(e.target.value);
                  if (emailError) setEmailError("");
                }}
                required
                onBlur={() => {
                  if (to && !validateEmail(to))
                    setEmailError("Please enter a valid email address.");
                }}
              />

              {/* <span className="absolute right-3 top-3 text-sm text-slate-400">
                @
              </span> */}
            </div>
            {emailError && (
              <p id="email-error" className="mt-2 text-xs text-red-400">
                {emailError}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs text-slate-300 mb-2 block">
              Your Name
            </label>
            <input
              className="neon-input w-full rounded-lg px-4 py-3 bg-transparent border border-[rgba(255,255,255,0.06)] focus:outline-none text-white placeholder:opacity-60"
              type="text"
              placeholder="Your full name"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              className="neon-btn relative inline-flex items-center gap-3 px-5 py-3 rounded-lg text-sm font-medium cursor-pointer focus:outline-none"
              disabled={loading}
              style={{
                background:
                  "linear-gradient(90deg, rgba(124,58,237,0.16), rgba(6,182,212,0.12))",
                border: "1px solid rgba(124,58,237,0.3)",
                boxShadow: loading
                  ? "0 6px 30px rgba(124,58,237,0.12)"
                  : "0 8px 30px rgba(6,182,212,0.06)",
                color: "white",
              }}
            >
              {loading ? (
                <svg
                  className="w-4 h-4 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  strokeWidth="1.5"
                >
                  <path
                    d="M3 10l9-4 9 4-9 4-9-4z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}

              <span className="">
                {loading ? "Sending..." : "Send Proposal"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTo("");
                setSenderName("");
                setMessage("");
                setEmailError("");
              }}
              className="neon-btn inline-flex items-center gap-2 rounded-lg px-4 py-3 text-xs bg-transparent border border-[rgba(255,255,255,0.04)] text-slate-300"
            >
              Reset
            </button>
          </div>
        </form>

        {message && (
          <div className="mt-5 p-3 rounded-md bg-gradient-to-r from-[#052b3d]/20 to-[#2b0236]/10 border border-[rgba(255,255,255,0.03)]">
            <p className="text-sm text-green-300">{message}</p>
          </div>
        )}

        {/* Neon footer note */}
        <div className="mt-6 text-xs text-slate-400 flex items-center gap-2">
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ background: "linear-gradient(45deg,#06b6d4,#7c3aed)" }}
          />
          <span>Securely send proposals — powered by your API</span>
        </div>

        {/* Toast */}
        {toast && (
          <div
            className={`absolute right-6 top-6 rounded-lg px-4 py-2 text-sm font-medium shadow-lg transform transition-all ${
              toast.type === "success"
                ? "border-[rgba(6,182,212,0.18)]"
                : "border-[rgba(255,80,80,0.12)]"
            }`}
            style={{
              background: "rgba(4,6,12,0.6)",
              backdropFilter: "blur(4px)",
              border: "1px solid rgba(255,255,255,0.03)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center w-8 h-8 rounded-full"
                style={{
                  background:
                    toast.type === "success"
                      ? "linear-gradient(90deg,#06b6d4,#7c3aed)"
                      : "linear-gradient(90deg,#ff6b6b,#ffb69b)",
                }}
              >
                {toast.type === "success" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-black"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8.364 8.364a1 1 0 01-1.414 0L3.293 11.328a1 1 0 011.414-1.414l2.236 2.236 7.657-7.657a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-black"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.72-1.36 3.485 0l5.518 9.827c.75 1.337-.213 2.974-1.742 2.974H4.48c-1.53 0-2.492-1.637-1.742-2.974L8.257 3.1zM11 13a1 1 0 10-2 0 1 1 0 002 0zm-1-8a1 1 0 00-.992.876L9 6v4a1 1 0 002 0V6a1 1 0 00-.992-.876L11 5z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <div className="text-left">
                <div className="text-xs text-slate-300">
                  {toast.type === "success" ? "Success" : "Error"}
                </div>
                <div className="text-sm text-white">{toast.text}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
