import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

function HeartBeat() {
  return (
    <motion.span
      animate={{ scale: [1, 1.3, 1, 1.3, 1] }}
      transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 1 }}
      className="inline-block"
    >
      ❤️
    </motion.span>
  );
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => setStarted(true), delay);
      return () => clearTimeout(timeout);
    }
  }, [isInView, delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span ref={ref}>
      {displayed}
      {started && displayed.length < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.5 }}
          className="text-amber-400"
        >
          |
        </motion.span>
      )}
    </span>
  );
}

export default function FinalMessage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6 overflow-hidden">
      {/* Big background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="text-[15vw] font-bold text-white/[0.02] whitespace-nowrap" style={{ fontFamily: 'Playfair Display, serif' }}>
          I LOVE YOU DAD
        </span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Big Emoji */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
          className="text-7xl md:text-8xl mb-10"
        >
          👨‍👦
        </motion.div>

        {/* Main Message */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Thank You For{' '}
          <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
            Everything
          </span>
          , Dad
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="space-y-6 text-white/60 text-lg md:text-xl max-w-3xl mx-auto mb-16"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
        >
          <p>
            Thank you for the nights you didn't sleep so I could sleep peacefully.
            Thank you for the meals you skipped so I could eat.
            Thank you for the dreams you killed so mine could live.
          </p>
          <p>
            Thank you for never showing your pain, even when your heart was heavy.
            Thank you for being the strongest man in the room, even when you felt the weakest.
          </p>
          <p className="text-white/80 text-xl md:text-2xl italic">
            Thank you for being <span className="text-amber-400">you</span> — because without you,
            there is no <span className="text-amber-400">me</span>.
          </p>
        </motion.div>

        {/* The Big Three Words */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="mb-16"
        >
          <div className="inline-block bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 border border-amber-500/30 rounded-3xl px-10 md:px-16 py-8 md:py-12">
            <p className="text-3xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              I Love You, Dad <HeartBeat />
            </p>
            <p className="text-amber-400/60 text-sm tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
              More than words could ever say
            </p>
          </div>
        </motion.div>

        {/* Typewriter final message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="mb-16"
        >
          <p className="text-xl md:text-2xl text-amber-400" style={{ fontFamily: 'Dancing Script, cursive' }}>
            <TypewriterText
              text="Happy Father's Day to the greatest man I know. From your son, who is forever grateful. 🙏"
              delay={2000}
            />
          </p>
        </motion.div>

        {/* More emotional notes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {[
            { emoji: '👑', label: 'My King' },
            { emoji: '🦸‍♂️', label: 'My Superhero' },
            { emoji: '💎', label: 'Most Precious' },
            { emoji: '♾️', label: 'Forever My Dad' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 2.2 + i * 0.15 }}
              className="bg-white/[0.04] border border-white/10 rounded-xl p-4 hover:border-amber-500/30 transition-all duration-300"
            >
              <div className="text-3xl mb-2">{item.emoji}</div>
              <div className="text-amber-400/60 text-xs tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 2.5 }}
          className="pt-12 border-t border-white/10"
        >
          <p className="text-white/20 text-sm mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
            Made with all my heart
          </p>
          <p className="text-3xl text-amber-400" style={{ fontFamily: 'Dancing Script, cursive' }}>
            Your Proud Son
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="w-8 h-[1px] bg-amber-500/30" />
            <span className="text-amber-500/40 text-xs tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
              Happy Father's Day 2025
            </span>
            <div className="w-8 h-[1px] bg-amber-500/30" />
          </div>
        </motion.div>

        {/* Floating hearts */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              style={{
                left: `${10 + i * 12}%`,
                bottom: 0,
              }}
              animate={{
                y: [0, -800],
                opacity: [0, 1, 1, 0],
                x: [0, Math.sin(i) * 30],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "easeOut",
              }}
            >
              {['❤️', '🧡', '💛', '💖', '❤️‍🔥', '💝', '🤎', '💗'][i]}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
