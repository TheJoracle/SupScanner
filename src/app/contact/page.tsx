"use client";

import { useState } from "react";
import { getDictionary } from "@/lib/i18n";

export default function ContactPage() {
  const t = getDictionary("nl");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) throw new Error("Verzenden mislukt");
      setSent(true);
    } catch {
      setError("Er ging iets mis bij het verzenden. Probeer het opnieuw.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="mb-2 text-3xl font-black uppercase tracking-tight text-white md:text-4xl">
        {t.contact.title}
      </h1>
      <p className="mb-10 text-neutral-400">{t.contact.subtitle}</p>

      {sent ? (
        <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-orange-500/10">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#f97316"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="mb-2 text-xl font-bold text-white">
            {t.contact.sent}
          </h2>
          <p className="text-sm text-neutral-400">
            {t.contact.sentDescription}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400"
            >
              {t.contact.name}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 outline-none transition-all focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400"
            >
              {t.contact.email}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 outline-none transition-all focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400"
            >
              {t.contact.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-neutral-600 outline-none transition-all focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full rounded-md bg-orange-500 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all hover:bg-orange-400 disabled:opacity-50"
          >
            {sending ? "Verzenden..." : t.contact.send}
          </button>
        </form>
      )}
    </div>
  );
}
