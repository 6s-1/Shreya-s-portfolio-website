import React, { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const to = "shreya.saxena@gmail.com";
    const subject = encodeURIComponent(`Inquiry from ${form.name || "visitor"}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const inputClasses = "w-full px-3 py-2.5 rounded-lg bg-black/30 border border-white/20 text-white placeholder:text-white/50 text-sm focus:outline-none focus:bg-black/40 focus:border-teal-400/80 transition-all duration-200";

  return (
    <div className="h-full w-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-[Lora] font-bold text-white">Let's talk</h2>
          <p className="text-xs text-white/70 mt-2">Send me an inquiry or reach out directly</p>
        </div>

        {/* Main Card */}
        <div className="glass-morphism rounded-2xl border border-white/15 bg-black/40 p-6 backdrop-blur-xl" style={{
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.1)"
        }}>
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3 mb-5">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className={inputClasses} />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" className={inputClasses} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message" className={`${inputClasses} h-20 resize-none`} />
            
            <button type="submit" className="w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-teal-400 to-cyan-400 text-gray-900 font-semibold text-sm hover:from-teal-300 hover:to-cyan-300 transition-all duration-300 flex items-center justify-center gap-2 group">
              <Send size={16} className="group-hover:translate-x-0.5 transition-transform" />
              {sent ? "Sent!" : "Send"}
            </button>
          </form>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-4" />

          {/* Quick Links */}
          <div className="space-y-2">
            <a href="mailto:shreya.saxena@gmail.com" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors group">
              <Mail size={16} className="text-teal-300/70 group-hover:text-teal-300" />
              <span className="text-xs text-white/70 group-hover:text-white/90">shreya.saxena@gmail.com</span>
            </a>
            
            <div className="flex gap-2 pt-1">
              <a href="https://github.com/6s-1" target="_blank" rel="noopener noreferrer" className="flex-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center gap-1.5 group transition-all">
                <Github size={14} className="text-white/60 group-hover:text-white/90" />
                <span className="text-xs text-white/60 group-hover:text-white/90">GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/shreya--saxena/" target="_blank" rel="noopener noreferrer" className="flex-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center gap-1.5 group transition-all">
                <Linkedin size={14} className="text-white/60 group-hover:text-white/90" />
                <span className="text-xs text-white/60 group-hover:text-white/90">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
