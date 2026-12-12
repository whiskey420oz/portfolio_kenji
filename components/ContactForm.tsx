"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * Composes a prefilled email via the visitor's mail client.
 * No data is stored or sent to a server.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = [
      message,
      "",
      "-",
      name ? `From: ${name}` : "",
      from ? `Reply-to: ${from}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject || "Portfolio inquiry",
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input
          id="cf-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
        />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Your email</label>
        <input
          id="cf-email"
          type="email"
          autoComplete="email"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          placeholder="you@example.com"
        />
      </div>
      <div className="field">
        <label htmlFor="cf-subject">Subject</label>
        <input
          id="cf-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="IT operations opportunity"
        />
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Hello Kenji, I would like to discuss…"
        />
      </div>
      <button type="submit" className="btn btn-pill">
        Compose Email <ArrowRight aria-hidden="true" />
      </button>
      <p style={{ marginTop: 16, fontSize: 13.5, color: "var(--ink-faint)" }}>
        This form opens your email client with the message prefilled, nothing is sent until
        you press send.
      </p>
    </form>
  );
}
