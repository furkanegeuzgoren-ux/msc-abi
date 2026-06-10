"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const transformations = [
  {
    id: 1,
    name: "Ahmet K.",
    age: 28,
    duration: "12 Hafta",
    result: "−15 kg Yağ • +8 kg Kas",
    category: "Yağ Yakımı",
  },
  {
    id: 2,
    name: "Zeynep M.",
    age: 24,
    duration: "16 Hafta",
    result: "+6 kg Kas • Güç Rekoru",
    category: "Kas Kazanımı",
  },
  {
    id: 3,
    name: "Murat T.",
    age: 35,
    duration: "20 Hafta",
    result: "Diyabet Kontrolü • −12 kg",
    category: "Tip 1 Diyabet",
  },
  {
    id: 4,
    name: "Selin Y.",
    age: 22,
    duration: "10 Hafta",
    result: "Atletik Performans +40%",
    category: "Performans",
  },
];

const testimonials = [
  {
    name: "Ahmet K.",
    text: "3 yıldır elde edemediğim sonuçlara 12 haftada ulaştım. M. Sucu'nun bilimsel yaklaşımı gerçekten fark yaratıyor. Hayatım değişti.",
    rating: 5,
    result: "−15 kg",
  },
  {
    name: "Zeynep M.",
    text: "Diğer koçlardan farklı olarak her hafta programı güncelliyor ve sonuçları takip ediyor. Kas kütlem ciddi seviyede arttı.",
    rating: 5,
    result: "+6 kg Kas",
  },
  {
    name: "Murat T.",
    text: "Tip 1 diyabetliyim ve spor yaparken kan şekerimi kontrol etmek çok zordu. Artık diyabet yönetimim çok daha kontrollü. Profesyonel ve disiplinli sistem.",
    rating: 5,
    result: "Diyabet Kontrolü",
  },
  {
    name: "Selin Y.",
    text: "Atletik performansımı üst düzeye çıkarmak için gelmiştim. Beklentilerimin çok ötesine geçtim. Gerçekten premium bir koçluk deneyimi.",
    rating: 5,
    result: "Performans +40%",
  },
];

export default function Transformations() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const nextTransformation = () =>
    setActiveIndex((i) => (i + 1) % transformations.length);
  const prevTransformation = () =>
    setActiveIndex((i) => (i - 1 + transformations.length) % transformations.length);

  const nextTestimonial = () =>
    setTestimonialIndex((i) => (i + 1) % testimonials.length);
  const prevTestimonial = () =>
    setTestimonialIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  const active = transformations[activeIndex];
  const testimonial = testimonials[testimonialIndex];

  return (
    <section id="donusumler" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div
        className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(225,6,0,0.05) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
            <span className="section-tag">Dönüşümler</span>
            <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none"
          >
            BAŞARI HİKAYELERİ
          </motion.h2>
        </div>

        {/* Before/After Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          <div className="relative glass-card rounded-sm overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Before */}
              <div className="relative aspect-[4/3] flex items-center justify-center border-r border-white/5">
                <div
                  className="w-full h-full"
                  style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #111 100%)" }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className="w-20 h-20 rounded-full bg-[#1A1A1A] border border-white/10 flex items-center justify-center mb-4"
                  >
                    <span className="text-2xl text-[#999999]" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      ÖNCESİ
                    </span>
                  </div>
                  <span className="text-xs text-[#999999] tracking-widest uppercase">Başlangıç</span>
                </div>
                <div className="absolute top-4 left-4 glass-card px-3 py-1.5 rounded-sm">
                  <span className="text-xs text-[#999999] tracking-widest uppercase">Öncesi</span>
                </div>
              </div>

              {/* After */}
              <div className="relative aspect-[4/3] flex items-center justify-center">
                <div
                  className="w-full h-full"
                  style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #0D0D0D 100%)" }}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(225,6,0,0.12) 0%, transparent 60%)" }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className="w-20 h-20 rounded-full bg-[#E10600]/10 border border-[#E10600]/30 flex items-center justify-center mb-4"
                    style={{ boxShadow: "0 0 30px rgba(225,6,0,0.2)" }}
                  >
                    <span className="text-2xl text-[#E10600]" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                      SONRA
                    </span>
                  </div>
                  <span className="text-xs text-[#E10600] tracking-widest uppercase">Sonuç</span>
                </div>
                <div className="absolute top-4 right-4 glass-card-red px-3 py-1.5 rounded-sm">
                  <span className="text-xs text-[#E10600] tracking-widest uppercase">Sonrası</span>
                </div>
              </div>
            </div>

            {/* Info overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-6 bg-[#1A1A1A]/50 border-t border-white/5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className="text-2xl text-white"
                      style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 600 }}
                    >
                      {active.name}
                    </span>
                    <span className="glass-card-red px-2 py-0.5 rounded-sm text-[10px] text-[#E10600] tracking-widest uppercase">
                      {active.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-[#999999]">
                    <span>{active.age} yaş</span>
                    <span>•</span>
                    <span>{active.duration}</span>
                    <span>•</span>
                    <span className="text-[#E10600] font-medium">{active.result}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevTransformation}
                    className="w-9 h-9 glass-card rounded-sm flex items-center justify-center hover:border-[#E10600]/40 transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="text-xs text-[#999999]">
                    {activeIndex + 1} / {transformations.length}
                  </span>
                  <button
                    onClick={nextTransformation}
                    className="w-9 h-9 glass-card rounded-sm flex items-center justify-center hover:border-[#E10600]/40 transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-8 h-[2px] bg-[#E10600]/50" />
            <span className="section-tag">Danışan Yorumları</span>
            <div className="w-8 h-[2px] bg-[#E10600]/50" />
          </div>

          <div className="relative glass-card rounded-sm p-8 md:p-12 overflow-hidden max-w-3xl mx-auto">
            <div
              className="absolute inset-0 opacity-50"
              style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(225,6,0,0.05) 0%, transparent 60%)" }}
            />

            <Quote
              size={48}
              className="text-[#E10600]/20 mb-6"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-white text-lg md:text-xl leading-relaxed mb-8 relative z-10">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="flex items-center justify-between relative z-10">
                  <div>
                    <div className="flex gap-1 mb-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} size={12} className="text-[#E10600] fill-[#E10600]" />
                      ))}
                    </div>
                    <p
                      className="text-white font-medium"
                      style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                      {testimonial.name}
                    </p>
                    <p className="text-[#E10600] text-sm">{testimonial.result}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="absolute top-8 right-8 flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                className="w-8 h-8 glass-card rounded-sm flex items-center justify-center hover:border-[#E10600]/40 transition-colors"
              >
                <ChevronLeft size={14} />
              </button>
              <span className="text-xs text-[#999999]">
                {testimonialIndex + 1}/{testimonials.length}
              </span>
              <button
                onClick={nextTestimonial}
                className="w-8 h-8 glass-card rounded-sm flex items-center justify-center hover:border-[#E10600]/40 transition-colors"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIndex(i)}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === testimonialIndex ? "w-8 bg-[#E10600]" : "w-2 bg-white/20"
                }`}
                style={i === testimonialIndex ? { boxShadow: "0 0 6px rgba(225,6,0,0.6)" } : {}}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
