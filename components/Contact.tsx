"use client";

import { useRef, useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import {
  MessageCircle, Instagram, Mail, Clock,
  Send, CheckCircle2, ChevronRight
} from "lucide-react";

const goals = [
  "Kas Kazanımı",
  "Yağ Yakımı",
  "Atletik Performans",
  "Tip 1 Diyabet Yönetimi",
  "Kilo Alma",
  "Genel Sağlık",
];

const workingHours = [
  { day: "Pazartesi – Cuma", hours: "09:00 – 20:00" },
  { day: "Cumartesi", hours: "10:00 – 18:00" },
  { day: "Pazar", hours: "Kapalı" },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const [form, setForm] = useState({
    name: "",
    goal: "",
    weight: "",
    height: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="iletisim" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div
        className="absolute left-0 top-0 bottom-0 w-1/2 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 0% 50%, rgba(225,6,0,0.06) 0%, transparent 60%)" }}
      />

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
            <span className="section-tag">İletişim</span>
            <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none"
          >
            BAŞVURU
            <br />
            <span className="text-red-gradient">FORMU</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-[3fr_2fr] gap-12">

          {/* Left — form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {submitted ? (
              <div className="glass-card rounded-sm p-12 flex flex-col items-center justify-center text-center min-h-[500px]">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 rounded-full bg-[#E10600]/15 border border-[#E10600]/30 flex items-center justify-center mb-6"
                  style={{ boxShadow: "0 0 30px rgba(225,6,0,0.2)" }}
                >
                  <CheckCircle2 size={28} className="text-[#E10600]" />
                </motion.div>
                <h3
                  className="text-3xl text-white mb-3"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  Başvurun Alındı!
                </h3>
                <p className="text-[#999999] max-w-sm">
                  En kısa sürede sana ulaşacağım. WhatsApp üzerinden de iletişime geçebilirsin.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-sm p-8 space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] tracking-widest text-[#999999] uppercase mb-2 block">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Adın Soyadın"
                      className="input-field w-full px-4 py-3 rounded-sm text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-widest text-[#999999] uppercase mb-2 block">
                      Hedefin *
                    </label>
                    <select
                      required
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="input-field w-full px-4 py-3 rounded-sm text-sm appearance-none"
                    >
                      <option value="" disabled>Hedef Seç</option>
                      {goals.map((g) => (
                        <option key={g} value={g} className="bg-[#1A1A1A]">{g}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[10px] tracking-widest text-[#999999] uppercase mb-2 block">
                      Kilo (kg)
                    </label>
                    <input
                      type="number"
                      value={form.weight}
                      onChange={(e) => setForm({ ...form, weight: e.target.value })}
                      placeholder="75"
                      className="input-field w-full px-4 py-3 rounded-sm text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-widest text-[#999999] uppercase mb-2 block">
                      Boy (cm)
                    </label>
                    <input
                      type="number"
                      value={form.height}
                      onChange={(e) => setForm({ ...form, height: e.target.value })}
                      placeholder="175"
                      className="input-field w-full px-4 py-3 rounded-sm text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] tracking-widest text-[#999999] uppercase mb-2 block">
                    Telefon *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+90 5xx xxx xx xx"
                    className="input-field w-full px-4 py-3 rounded-sm text-sm"
                  />
                </div>

                <div>
                  <label className="text-[10px] tracking-widest text-[#999999] uppercase mb-2 block">
                    Mesajın
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Kendinden ve hedefinden bahset..."
                    className="input-field w-full px-4 py-3 rounded-sm text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-glow w-full flex items-center justify-center gap-2 py-4 text-white text-sm font-semibold tracking-widest uppercase rounded-sm"
                >
                  Başvuruyu Gönder
                  <Send size={14} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Right — contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* WhatsApp */}
            <a
              href="https://wa.me/905xxxxxxxxx"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 glass-card rounded-sm p-5 hover:border-[#25D366]/30 transition-all duration-300 hover-lift"
              style={{ transition: "all 0.3s ease" }}
            >
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(37,211,102,0.1)", border: "1px solid rgba(37,211,102,0.2)" }}
              >
                <MessageCircle size={22} style={{ color: "#25D366" }} />
              </div>
              <div className="flex-1">
                <div
                  className="text-white text-base mb-0.5"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  WhatsApp'tan Yaz
                </div>
                <div className="text-[#999999] text-xs tracking-wider">Hızlı yanıt garantisi</div>
              </div>
              <ChevronRight size={16} className="text-[#999999] group-hover:text-[#25D366] group-hover:translate-x-1 transition-all" />
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/msucuperformance"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 glass-card rounded-sm p-5 hover:border-pink-500/30 transition-all duration-300 hover-lift"
              style={{ transition: "all 0.3s ease" }}
            >
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(225,48,108,0.1)",
                  border: "1px solid rgba(225,48,108,0.2)",
                }}
              >
                <Instagram size={22} style={{ color: "#E1306C" }} />
              </div>
              <div className="flex-1">
                <div
                  className="text-white text-base mb-0.5"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  Instagram'da Takip Et
                </div>
                <div className="text-[#999999] text-xs tracking-wider">@msucuperformance</div>
              </div>
              <ChevronRight size={16} className="text-[#999999] group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
            </a>

            {/* Email */}
            <a
              href="mailto:info@msucuperformance.com"
              className="group flex items-center gap-4 glass-card rounded-sm p-5 hover:border-[#E10600]/30 transition-all duration-300 hover-lift"
              style={{ transition: "all 0.3s ease" }}
            >
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 bg-[#E10600]/10 border border-[#E10600]/20"
              >
                <Mail size={22} className="text-[#E10600]" />
              </div>
              <div className="flex-1">
                <div
                  className="text-white text-base mb-0.5"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  E-posta
                </div>
                <div className="text-[#999999] text-xs tracking-wider">info@msucuperformance.com</div>
              </div>
              <ChevronRight size={16} className="text-[#999999] group-hover:text-[#E10600] group-hover:translate-x-1 transition-all" />
            </a>

            {/* Working hours */}
            <div className="glass-card rounded-sm p-5">
              <div className="flex items-center gap-3 mb-4">
                <Clock size={16} className="text-[#E10600]" />
                <span
                  className="text-white text-base"
                  style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
                >
                  Çalışma Saatleri
                </span>
              </div>
              <div className="space-y-2.5">
                {workingHours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between">
                    <span className="text-[#999999] text-sm">{h.day}</span>
                    <span
                      className={`text-sm font-medium ${
                        h.hours === "Kapalı" ? "text-[#E10600]/60" : "text-white"
                      }`}
                    >
                      {h.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
