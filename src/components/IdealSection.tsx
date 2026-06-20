import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function IdealSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 overflow-hidden">
      {/* Background Image - Temple Visit */}
      <div className="absolute inset-0">
        <img
          src="/images/father-son-temple.jpg"
          alt="Father and Son at Temple"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/85 to-[#0a0a0f]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-12 h-[1px] bg-amber-500" />
              <span className="text-amber-400 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
                You Are My Ideal
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              I Just Want To Be{' '}
              <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                Like You
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-5 text-white/60 leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
            >
              <p>
                Dad, when people ask me who my role model is, I don't name celebrities or sportsmen.
                I name <span className="text-amber-400 font-medium">you</span>. Because no one in this
                world has taught me more about life than you have — not through lectures, but through
                the way you live.
              </p>
              <p>
                You are the definition of what a <span className="text-white font-medium">real man</span> should be.
                Not the kind the world talks about — but the kind who wakes up at dawn, works in silence,
                loves his family fiercely, and never asks for anything in return.
              </p>
              <p>
                If I can become even <span className="text-amber-400 italic">half</span> the man you are,
                I'd consider my life a success. You are my compass, my north star, the standard I measure
                myself against.
              </p>
            </motion.div>
          </div>

          {/* Right Content - Emotional Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-6"
          >
            {[
              { emoji: '🛡️', title: 'My Protector', desc: 'You shielded me from every storm, even when you were standing in the rain yourself.' },
              { emoji: '🧭', title: 'My Guide', desc: 'Every crossroad I faced, your wisdom lit the path. You never told me which way to go — you taught me how to find it.' },
              { emoji: '💪', title: 'My Strength', desc: 'When the world tried to break me down, your belief in me was the armor I wore. Your strength became mine.' },
              { emoji: '🏔️', title: 'My Mountain', desc: 'Unshakeable, unmovable, always there. No matter how tough life got, you stood firm — and I learned to do the same.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + i * 0.15 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-all duration-500 group"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
                  <div>
                    <h3 className="text-amber-400 font-semibold text-lg mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {item.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
