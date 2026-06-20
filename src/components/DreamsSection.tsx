import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const dreams = [
  {
    icon: '✈️',
    title: 'The Trips You Never Took',
    description: "You always talked about traveling — seeing new places, breathing new air. But you stayed back because the money was needed at home. Dad, we're going to see the world together. Every destination you ever mentioned, we'll visit.",
  },
  {
    icon: '🏡',
    title: 'The Dream House',
    description: "I know you always wanted a house of your own — a place you could call yours, with a garden and a porch where you could sit and watch the evening sky. I'll build it for you. Brick by brick if I have to.",
  },
  {
    icon: '🚗',
    title: 'The Car You Always Wanted',
    description: "Remember that car you used to look at and smile? The one you said 'maybe someday'? That someday is coming, Dad. I'll put the keys in your hand myself.",
  },
  {
    icon: '📚',
    title: 'The Education You Sacrificed',
    description: "You left your studies so the family could eat. You gave up your chance at degrees so I could have mine. Your sacrifice didn't go unnoticed — and your thirst for knowledge? I carry it in me.",
  },
  {
    icon: '🎯',
    title: 'The Business You Envisioned',
    description: "That business idea you once had, the one you shelved because 'the timing wasn't right' — I haven't forgotten. Your vision deserves to see the light of day, and I'll make sure it does.",
  },
  {
    icon: '🌟',
    title: 'The Recognition You Deserve',
    description: "You've worked behind the scenes your whole life. Nobody made speeches about you, nobody gave you awards. But Dad, to me, you're the most accomplished man in the world. And I'll make the world see it too.",
  },
];

export default function DreamsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, amber 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-12 h-[1px] bg-amber-500" />
            <span className="text-amber-400 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
              Your Incomplete Dreams
            </span>
            <div className="w-12 h-[1px] bg-amber-500" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            I'll Complete{' '}
            <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Every Dream
            </span>
            {' '}You Left Behind
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-white/40 text-lg max-w-3xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
          >
            You sacrificed your dreams so mine could breathe. Now it's my turn. Every dream you put
            on hold, every wish you whispered in silence — consider them my responsibility.
          </motion.p>
        </div>

        {/* Dreams Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dreams.map((dream, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white/[0.03] border border-white/10 rounded-2xl p-8 hover:border-amber-500/30 transition-all duration-500 h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{dream.icon}</span>
                  <span className="text-amber-500/20 text-5xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-xl text-white font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {dream.title}
                </h3>
                <p className="text-white/45 text-sm leading-relaxed flex-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                  {dream.description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-6 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-amber-500 to-transparent transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Emotional note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-amber-500/10 border border-amber-500/20 rounded-2xl px-8 py-6 max-w-2xl">
            <p className="text-amber-400/80 text-lg italic" style={{ fontFamily: 'Dancing Script, cursive' }}>
              "Dad, your dreams didn't die — they were just passed on to me. And I promise you,
              I'll bring every single one of them to life."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
