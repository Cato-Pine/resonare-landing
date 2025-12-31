"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("You're on the list! We'll notify you when we launch.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          disabled={status === "loading" || status === "success"}
          className="flex-1 px-4 py-3 bg-[#171717] border border-[#262626] rounded-lg
            text-[#ededed] placeholder:text-[#737373]
            focus:outline-none focus:ring-2 focus:ring-[#05F26C] focus:border-transparent
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all"
        />
        <button
          type="submit"
          disabled={status === "loading" || status === "success" || !email}
          className="px-6 py-3 bg-[#05F26C] text-[#0a0a0a] font-semibold rounded-lg
            hover:bg-[#04d45f] active:bg-[#03c254]
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-colors whitespace-nowrap"
        >
          {status === "loading" ? "Joining..." : status === "success" ? "Joined!" : "Join Waitlist"}
        </button>
      </div>

      {message && (
        <p className={`mt-3 text-sm ${status === "success" ? "text-[#05F26C]" : "text-red-400"}`}>
          {message}
        </p>
      )}
    </form>
  );
}
