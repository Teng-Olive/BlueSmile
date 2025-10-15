"use client";

import { useState } from "react";

export default function Hero() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setOk(null);
    setError(null);

    // Capture the form element before any awaits
    const formEl = e.currentTarget as HTMLFormElement;
    const form = new FormData(formEl);
    const body = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        const text = await res.text();
        throw new Error(text?.slice(0, 200) || "Unexpected server response");
      }
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Failed to send");
      setOk(true);
      // Use captured element to avoid null currentTarget after awaits
      formEl.reset();
    } catch (err: unknown) {
      setOk(false);
      const message = err instanceof Error ? err.message : "Unexpected error";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="appointment" className="relative overflow-hidden">
      <div className="bg-gradient-to-b from-blue-700 to-blue-500 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-semibold leading-tight">Family Dentistry with Care and Comfort</h1>
            <p className="mt-4 text-blue-50/90 max-w-prose">Professional, elegant dental care for the whole family in Douala Bonaberi. Modern equipment, experienced doctors, and transparent pricing.</p>
            <ul className="mt-6 space-y-2 text-blue-50/90 text-sm list-disc list-inside">
              <li>Checkups & Cleanings</li>
              <li>Cosmetic & Whitening</li>
              <li>Pediatric and Family Care</li>
            </ul>
          </div>
          <form onSubmit={onSubmit} className="bg-white text-blue-900 rounded-lg shadow-lg p-6 md:p-8">
            <h2 className="text-xl font-semibold mb-4">Make an Appointment</h2>
            <div className="grid grid-cols-1 gap-4">
              <input required name="name" placeholder="Name" className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <input required name="phone" placeholder="Phone" className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <input required type="email" name="email" placeholder="Email" className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <textarea required name="message" placeholder="Message" rows={4} className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <button disabled={loading} className="mt-2 inline-flex items-center justify-center rounded bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 disabled:opacity-60">
                {loading ? "Sending..." : "Send"}
              </button>
              {ok === true && (
                <p className="text-green-600 text-sm">Thanks! We will contact you shortly.</p>
              )}
              {ok === false && (
                <p className="text-red-600 text-sm">{error || "There was a problem sending your request."}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
