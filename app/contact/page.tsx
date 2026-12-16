"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Calculator Feedback");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`[NexzyMoney - ${topic}] Message from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:support@nexzy.online?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="container py-10 md:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#64748B]">
        <Link href="/" className="hover:text-[#246BFD]">Home</Link>
        <span>/</span>
        <span className="text-[#101C35]">Contact</span>
      </nav>

      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-[#246BFD]/10 px-3 py-1 text-xs font-bold text-[#246BFD]">
          CONTACT &amp; SUPPORT
        </div>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#101C35] tracking-tight">
          Get in Touch With NexzyMoney
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#64748B] leading-8">
          Have a suggestion for a new Indian finance calculator, spotted a formula edge case, or want to reach out regarding editorial partnerships? Send us a message below.
        </p>
      </div>

      <div className="mt-10 grid lg:grid-cols-12 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-7 card p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-[#101C35]">Send a Message</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="label">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Aarav Sharma"
                className="input text-sm"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="label">Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="input text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className="label">Topic</label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="input text-sm"
            >
              <option>Calculator Feedback</option>
              <option>Tax / Formula Query</option>
              <option>Bug Report</option>
              <option>General Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-msg" className="label">Message</label>
            <textarea
              id="contact-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can help..."
              className="input text-sm"
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Send via Email Client →
          </button>

          {submitted && (
            <p className="text-xs font-semibold text-[#16A47B]">
              Your email client has been opened with your message pre-filled to support@nexzy.online.
            </p>
          )}
        </form>

        <aside className="lg:col-span-5 space-y-5">
          <div className="card p-6">
            <h2 className="text-base font-bold text-[#101C35]">Direct Support Channels</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-3.5">
                <dt className="text-xs font-bold uppercase text-[#64748B]">Support &amp; Feedback</dt>
                <dd className="mt-1 font-semibold text-[#101C35]">support@nexzy.online</dd>
              </div>
              <div className="rounded-xl border border-[#E6EAF0] bg-[#F5F7FB] p-3.5">
                <dt className="text-xs font-bold uppercase text-[#64748B]">Website</dt>
                <dd className="mt-1 font-semibold text-[#246BFD]">https://nexzy.online</dd>
              </div>
            </dl>
          </div>

          <div className="card p-6">
            <h3 className="text-base font-bold text-[#101C35]">Important Note</h3>
            <p className="mt-2 text-xs text-[#64748B] leading-6">
              NexzyMoney provides self-service financial calculators and educational guides. We do not offer personalized investment management, tax filing services, or loan approvals via email.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
