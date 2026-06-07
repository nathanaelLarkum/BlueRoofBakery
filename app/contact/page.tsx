"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

function InputField({
  id,
  label,
  type = "text",
  required = false,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-body text-sm font-medium" style={{ color: "var(--fg)" }}>
        {label}{required && <span aria-hidden="true" style={{ color: "var(--accent)" }}> *</span>}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg font-body text-sm transition-colors"
        style={{
          backgroundColor: "var(--bg2)",
          border: "1px solid var(--border)",
          color: "var(--fg)",
          outline: "none",
        }}
        onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; }}
        onBlur={(e) => { e.target.style.borderColor = "var(--border)"; }}
      />
    </div>
  );
}

function TextAreaField({
  id,
  label,
  required = false,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-body text-sm font-medium" style={{ color: "var(--fg)" }}>
        {label}{required && <span aria-hidden="true" style={{ color: "var(--accent)" }}> *</span>}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      <textarea
        id={id}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-3 rounded-lg font-body text-sm transition-colors resize-y"
        style={{
          backgroundColor: "var(--bg2)",
          border: "1px solid var(--border)",
          color: "var(--fg)",
          outline: "none",
        }}
        onFocus={(e) => { e.target.style.borderColor = "var(--accent)"; }}
        onBlur={(e) => { e.target.style.borderColor = "var(--border)"; }}
      />
    </div>
  );
}

function SuccessMessage({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-3 p-5 rounded-xl"
      style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)" }}
      role="alert"
      aria-live="polite"
    >
      <CheckCircle size={22} style={{ color: "var(--accent)" }} aria-hidden="true" />
      <p className="font-body text-sm" style={{ color: "var(--fg)" }}>{message}</p>
    </motion.div>
  );
}

export default function ContactPage() {
  const [questionSuccess, setQuestionSuccess] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const [q, setQ] = useState({ name: "", email: "", question: "" });
  const [o, setO] = useState({ name: "", email: "", phone: "", date: "", eventType: "", guests: "", message: "" });

  const handleQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    setQuestionSuccess(true);
    setQ({ name: "", email: "", question: "" });
  };

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSuccess(true);
    setO({ name: "", email: "", phone: "", date: "", eventType: "", guests: "", message: "" });
  };

  return (
    <div style={{ backgroundColor: "var(--bg)" }}>
      <div
        style={{ backgroundColor: "var(--bg2)", borderBottom: "1px solid var(--border)" }}
        className="px-4 pt-12 pb-8"
      >
        <div className="max-w-3xl mx-auto">
          <h1 className="font-heading text-5xl sm:text-6xl font-semibold mb-3" style={{ color: "var(--primary)" }}>
            Get In Touch
          </h1>
          <p className="font-body text-base" style={{ color: "var(--muted)" }}>
            Ask a question or enquire about a bespoke order for your event.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16 space-y-16">

        <section aria-labelledby="question-heading">
          <h2 id="question-heading" className="font-heading text-3xl font-semibold mb-6" style={{ color: "var(--primary)" }}>
            Ask a Question
          </h2>
          {questionSuccess ? (
            <SuccessMessage message="Thanks for your message! We'll get back to you within a couple of days." />
          ) : (
            <form
              name="ask-question"
              method="POST"
              data-netlify="true"
              onSubmit={handleQuestion}
              className="space-y-5"
              noValidate
              aria-label="Ask a question form"
            >
              <input type="hidden" name="form-name" value="ask-question" />
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField id="q-name" label="Name" required value={q.name} onChange={(v) => setQ({ ...q, name: v })} placeholder="Your name" />
                <InputField id="q-email" label="Email" type="email" required value={q.email} onChange={(v) => setQ({ ...q, email: v })} placeholder="your@email.com" />
              </div>
              <TextAreaField id="q-question" label="Your Question" required value={q.question} onChange={(v) => setQ({ ...q, question: v })} placeholder="What would you like to know?" rows={5} />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full font-body font-semibold text-sm tracking-wide transition-all duration-200 min-h-[48px]"
                style={{ backgroundColor: "var(--primary)", color: "#fff" }}
              >
                Send Question
              </button>
            </form>
          )}
        </section>

        <section aria-labelledby="order-heading">
          <h2 id="order-heading" className="font-heading text-3xl font-semibold mb-2" style={{ color: "var(--primary)" }}>
            Request an Order
          </h2>
          <p className="font-body text-sm mb-6" style={{ color: "var(--muted)" }}>
            Planning an event? We take bespoke orders for weddings, birthdays, corporate events and more. Fill in the form below and we'll get back to you with availability and pricing.
          </p>
          {orderSuccess ? (
            <SuccessMessage message="Order request received! We'll be in touch shortly to discuss details." />
          ) : (
            <form
              name="request-order"
              method="POST"
              data-netlify="true"
              onSubmit={handleOrder}
              className="space-y-5"
              noValidate
              aria-label="Request a bespoke order form"
            >
              <input type="hidden" name="form-name" value="request-order" />
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField id="o-name" label="Name" required value={o.name} onChange={(v) => setO({ ...o, name: v })} placeholder="Your name" />
                <InputField id="o-email" label="Email" type="email" required value={o.email} onChange={(v) => setO({ ...o, email: v })} placeholder="your@email.com" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <InputField id="o-phone" label="Phone" type="tel" value={o.phone} onChange={(v) => setO({ ...o, phone: v })} placeholder="+44 7700 000000" />
                <InputField id="o-date" label="Event Date" type="date" required value={o.date} onChange={(v) => setO({ ...o, date: v })} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="o-event" className="font-body text-sm font-medium" style={{ color: "var(--fg)" }}>
                    Event Type <span aria-hidden="true" style={{ color: "var(--accent)" }}>*</span>
                    <span className="sr-only"> (required)</span>
                  </label>
                  <select
                    id="o-event"
                    required
                    value={o.eventType}
                    onChange={(e) => setO({ ...o, eventType: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg font-body text-sm"
                    style={{ backgroundColor: "var(--bg2)", border: "1px solid var(--border)", color: "var(--fg)" }}
                  >
                    <option value="">Select event type</option>
                    <option value="wedding">Wedding</option>
                    <option value="birthday">Birthday</option>
                    <option value="corporate">Corporate</option>
                    <option value="market">Market Stall</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <InputField id="o-guests" label="Approx. Guests" type="number" value={o.guests} onChange={(v) => setO({ ...o, guests: v })} placeholder="e.g. 50" />
              </div>
              <TextAreaField id="o-message" label="Tell us more" required value={o.message} onChange={(v) => setO({ ...o, message: v })} placeholder="What are you looking for? Any dietary requirements? Preferences?" rows={5} />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full font-body font-semibold text-sm tracking-wide transition-all duration-200 min-h-[48px]"
                style={{ backgroundColor: "var(--primary)", color: "#fff" }}
              >
                Submit Request
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
