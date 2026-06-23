"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="section-padding mx-auto max-w-xl px-6">
      <h1 className="font-display text-4xl font-semibold">{t("title")}</h1>
      <p className="mt-4 text-summit/70">{t("subtitle")}</p>

      {sent ? (
        <p className="mt-10 rounded-xl border border-trail/30 bg-trail/10 p-6 text-sm">
          {t("success")}
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-summit/70">
              {t("name")}
            </label>
            <input
              id="name"
              name="name"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-signal/50"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-summit/70">
              {t("email")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-signal/50"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm text-summit/70">
              {t("message")}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-signal/50"
            />
          </div>
          <button
            type="submit"
            className="btn-shimmer w-full rounded-full py-3.5 text-sm font-semibold text-rock"
            data-cursor="expand"
          >
            {t("send")}
          </button>
        </form>
      )}
    </div>
  );
}
