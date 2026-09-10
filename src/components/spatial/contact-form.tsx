"use client";

import { DATA } from "@/data/resume";
import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Portfolio note from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${DATA.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-3">
      <label className="block">
        <span className="sr-only">Name</span>
        <input
          required
          name="name"
          placeholder="Name"
          className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/35"
        />
      </label>
      <label className="block">
        <span className="sr-only">Email</span>
        <input
          required
          type="email"
          name="email"
          placeholder="Email"
          className="glass-input w-full rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/35"
        />
      </label>
      <label className="block">
        <span className="sr-only">Message</span>
        <textarea
          required
          name="message"
          rows={4}
          placeholder="Message"
          className="glass-input w-full resize-none rounded-2xl px-4 py-3 text-sm text-white placeholder:text-white/35"
        />
      </label>
      <button
        type="submit"
        className="mt-2 w-full rounded-full bg-white/90 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:bg-white"
      >
        {sent ? "Opening mail…" : "Send message"}
      </button>
    </form>
  );
}
