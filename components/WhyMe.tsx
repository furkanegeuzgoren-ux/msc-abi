"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  User, FlaskConical, LineChart, RefreshCw,
  MessageCircle, BarChart2, Trophy
} from "lucide-react";

const reasons = [
  {
    icon: User,
    title: "Kişiye Özel Yaklaşım",
    desc: "Her danışanın vücut yapısı, hedefleri, yaşam tarzı ve sağlık durumu birbirinden farklıdır. Sana hazır kalıp değil, tamamen özel program sunuyorum.",
  },
  {
    icon: FlaskConical,
    title: "Bilimsel Yöntemler",
    desc: "Antrenman ve beslenme protokolleri bilimsel literatüre dayanır. Fad diyetler veya akım trendler değil, kanıtlanmış metodoloji.",
  },
  {
    icon: LineChart,
    title: "Düzenli Takip Sistemi",
    desc: "İlerlemen veri ile ölçülür. Kilo, ölçümler, fotoğraflar ve performans metrikleri ile haftalık kapsamlı değerlendirme.",
  },
  {
    icon: RefreshCw,
    title: "Haftalık Güncellemeler",
    desc: "Program asla sabit kalmaz. Vücudunun tepkisine göre her hafta optimize edilir ve uyarlanır.",
  },
  {
    icon: MessageCircle,
    title: "Sürekli İletişim",
    desc: "Soru işareti bırakmıyorum. WhatsApp üzerinden anlık ulaşabilir, kafandaki soruları hemen çözebilirsin.",
  },
  {
    icon: BarChart2,
    title: "Veri Odaklı Analiz",
    desc: "Sezgisel değil, veri odaklı karar veriyorum. Gelişim grafiği ve performans analizi ile sürekli iyileştirme.",
  },
  {
    icon: Trophy,
    title: "Motivasyon ve Disiplin Takibi",
    desc: "Hedeflere ulaşmak teknik kadar mental güç gerektirir. Motivasyon ve disiplini birlikte yönetiyoruz.",
  },
];

export default function WhyMe() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="neden-ben" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0D0D0D]" />

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 items-start">

          {/* Left sticky header */}
          <div className="lg:sticky lg:top-32">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
              <span className="section-tag">Farkım</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 }}
              className="font-heading text-5xl md:text-6xl text-white leading-none mb-6"
            >
              NEDEN
              <br />
              <span className="text-red-gradient">BEN?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-[#999999] leading-relaxed text-sm"
            >
              Fitness endüstrisi vaatlerle dolu. Ben sonuçlarla konuşuyorum.
              İşte birlikte çalışmanın size katacağı farklar.
            </motion.p>

            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-8 w-24 h-24 rounded-full border border-[#E10600]/20 flex items-center justify-center"
              style={{ boxShadow: "0 0 30px rgba(225,6,0,0.1)" }}
            >
              <div className="text-center">
                <div
                  className="text-2xl text-[#E10600]"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  7
                </div>
                <div className="text-[8px] text-[#999999] tracking-widest uppercase">Özellik</div>
              </div>
            </motion.div>
          </div>

          {/* Right timeline */}
          <div className="relative">
            {/* Vertical red line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ delay: 0.4, duration: 1 }}
              className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#E10600] via-[#E10600]/60 to-transparent origin-top"
              style={{ boxShadow: "0 0 8px rgba(225,6,0,0.4)" }}
            />

            <div className="space-y-0">
              {reasons.map((reason, i) => (
                <TimelineItem
                  key={reason.title}
                  reason={reason}
                  index={i}
                  inView={inView}
                  isLast={i === reasons.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  reason,
  index,
  inView,
  isLast,
}: {
  reason: (typeof reasons)[0];
  index: number;
  inView: boolean;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
      className={`relative flex gap-8 group ${isLast ? "pb-0" : "pb-10"}`}
    >
      {/* Dot */}
      <div className="relative flex-shrink-0 mt-1">
        <div
          className="w-8 h-8 rounded-full bg-[#0D0D0D] border-2 border-[#E10600]/40 group-hover:border-[#E10600] flex items-center justify-center transition-all duration-300"
          style={{ boxShadow: "0 0 0 4px rgba(225,6,0,0.05)" }}
        >
          <reason.icon
            size={14}
            className="text-[#E10600]/50 group-hover:text-[#E10600] transition-colors duration-300"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <h3
          className="text-white text-lg mb-2 group-hover:text-[#E10600] transition-colors duration-300"
          style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
        >
          {reason.title}
        </h3>
        <p className="text-[#999999] text-sm leading-relaxed">{reason.desc}</p>
      </div>
    </motion.div>
  );
}
