import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function LetterSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6">
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="w-12 h-[1px] bg-amber-500" />
          <span className="text-amber-400 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
            A Letter From Your Son
          </span>
        </motion.div>

        {/* The Letter */}
        <div className="relative">
          {/* Decorative quote mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 0.1, scale: 1 } : {}}
            transition={{ duration: 1 }}
            className="absolute -top-10 -left-4 text-amber-500 text-[120px] leading-none"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            "
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12"
          >
            <p className="text-2xl md:text-3xl text-amber-400 mb-8" style={{ fontFamily: 'Dancing Script, cursive' }}>
              Dear Dad,
            </p>

            <div className="space-y-6 text-white/70 leading-relaxed text-base md:text-lg" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
              <p>
                There are a million words in this world, but none of them are enough to tell you
                what you mean to me. You're not just my father — you are my <span className="text-amber-400 font-medium">hero</span>,
                my <span className="text-amber-400 font-medium">idol</span>, and the man I aspire to become every single day.
              </p>

              <p>
                Growing up, I watched you silently. I watched how you carried the weight of the
                world on your shoulders without ever complaining. I watched how you sacrificed your
                own dreams so that I could have mine. I watched how you stood tall in storms that
                would break most men.
              </p>

              <p>
                And through it all, I made a silent promise to myself — <span className="text-white italic">
                "One day, I'll make this man proud. One day, I'll give him back everything he gave me,
                and more."</span>
              </p>

              <p>
                This Father's Day, I don't just want to wish you. I want to tell you everything
                that's been sitting in my heart. Every word I couldn't say, every emotion I held back
                because, well... we're men, and sometimes words don't come easy.
              </p>

              <p>
                But today, let me try.
              </p>
            </div>

            <p className="text-xl md:text-2xl text-amber-400 mt-8 text-right" style={{ fontFamily: 'Dancing Script, cursive' }}>
              — Your Son ❤️
            </p>
          </motion.div>
        </div>
      </div>

      {/* Side decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-40 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent hidden md:block" />
    </section>
  );
}
