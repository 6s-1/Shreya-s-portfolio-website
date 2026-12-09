import React, { useState } from "react";
import { Send, Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const emailAddress = "shreya.saxena@gmail.com";
  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formEndpoint) {
      setError("Form delivery is not configured yet.");
      return;
    }

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    } catch {
      setError("Sorry, your message could not be sent right now.");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  };

  const fieldClasses =
    "w-full appearance-none px-3 py-2.5 rounded-lg bg-transparent border border-white/20 text-white placeholder:text-white/70 caret-white text-sm focus:outline-none focus:border-white/45 focus:bg-transparent transition-all duration-200";

  return (
    <div className="h-full min-h-full w-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="font-lora text-2xl font-bold text-white md:text-3xl">Let's talk</h2>
          <p className="mt-2 text-sm text-white/70">Send me an inquiry or reach out directly</p>
        </div>

        {/* Main Card - closer to the homepage Contact Me tile */}
        <div
          className="relative overflow-hidden rounded-xl p-6 text-white glass-morphism transition-all duration-300"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.34)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            boxShadow: "0 14px 42px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div className="mb-4 relative flex items-start justify-center">
            <h3 className="text-center font-lora text-xl font-bold text-white">Contact Me</h3>
            <span className="absolute right-0 top-0 text-sm text-teal-300">→</span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative z-10 space-y-3 mb-5">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className={fieldClasses} />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" className={fieldClasses} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className={`${fieldClasses} h-28 resize-none`} />

            <button type="submit" className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/15 transition-all duration-300 flex items-center justify-center gap-2 group">
              <Send size={16} className="group-hover:translate-x-0.5 transition-transform" />
              {sent ? "Sent!" : "Send"}
            </button>

            {error ? <p className="text-xs text-rose-300 text-center">{error}</p> : null}
            {!formEndpoint ? <p className="text-xs text-white/55 text-center">Set VITE_FORMSPREE_ENDPOINT to enable sending.</p> : null}
          </form>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-4" />

          {/* Quick Links */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-24 px-3 py-3 rounded-lg bg-transparent hover:bg-white/10 border border-white/20 flex flex-col items-center justify-between gap-3 group transition-all text-center lg:items-start lg:text-left"
            >
              <div className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center shrink-0">
                <Mail size={16} className="text-white/90 group-hover:text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Gmail</div>
                <div className="text-xs text-white/70 mt-1">{copied ? "Copied to clipboard" : "Tap to copy email"}</div>
              </div>
            </button>

            <a
              href="https://github.com/6s-1"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-24 px-3 py-3 rounded-lg bg-transparent hover:bg-white/10 border border-white/20 flex flex-col items-center justify-between gap-3 group transition-all text-center lg:items-start lg:text-left"
            >
              <div className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center shrink-0">
                <Github size={16} className="text-white/90 group-hover:text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">GitHub</div>
                <div className="text-xs text-white/70 mt-1">View my code</div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/shreya--saxena/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-24 px-3 py-3 rounded-lg bg-transparent hover:bg-white/10 border border-white/20 flex flex-col items-center justify-between gap-3 group transition-all text-center lg:items-start lg:text-left"
            >
              <div className="w-9 h-9 rounded-md border border-white/15 bg-white/5 flex items-center justify-center shrink-0">
                <Linkedin size={16} className="text-white/90 group-hover:text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">LinkedIn</div>
                <div className="text-xs text-white/70 mt-1">Open my profile</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
