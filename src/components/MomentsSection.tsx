import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const moments = [
  {
    time: 'Morning',
    icon: '☀️',
    title: 'Tea Together At Sunrise',
    text: "That quiet morning cup of tea, just you and me, watching the world wake up. No phones, no rush — just a father and son sharing the peace of a new day.",
  },
  {
    time: 'Afternoon',
    icon: '🍽️',
    title: 'Long Lunches & Longer Talks',
    text: "Sitting down for a real meal, laughing about old memories, talking about dreams. The kind of lunch that stretches into hours because neither of us wants it to end.",
  },
  {
    time: 'Evening',
    icon: '🚶',
    title: 'Evening Walks Side By Side',
    text: "Walking together as the sun goes down, no destination in mind. Just two men — a father and his son — talking about life, the way it should be.",
  },
  {
    time: 'Night',
    icon: '🌙',
    title: 'Stargazing & Storytelling',
    text: "Lying on the roof, looking at the stars, while you tell me stories from your youth. Those nights I'll treasure more than anything money could ever buy.",
  },
];

export default function MomentsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6 overflow-hidden">
      {/* Background - Diwali Photo */}
      <div className="absolute inset-0">
        <img
          src="/images/father-son-diwali-outside.jpg"
          alt="Father and Son celebrating Diwali"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/90 to-[#0a0a0f]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-12 h-[1px] bg-amber-500" />
            <span className="text-amber-400 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
              Moments We'll Create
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
            The{' '}
            <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Moments
            </span>
            {' '}You Deserve
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/40 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
          >
            Life rushed by so fast. But we still have time, Dad. And I want to fill every
            remaining moment with everything you deserve.
          </motion.p>
        </div>

        {/* Moments Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {moments.map((moment, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 + i * 0.2 }}
              className="group relative"
            >
              <div className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 rounded-2xl p-8 text-center hover:border-amber-500/30 transition-all duration-500 h-full flex flex-col">
                {/* Time badge */}
                <div className="inline-block mx-auto mb-4 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
                  <span className="text-amber-400 text-xs tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {moment.time}
                  </span>
                </div>

                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {moment.icon}
                </div>

                <h3 className="text-lg text-white font-semibold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {moment.title}
                </h3>

                <p className="text-white/40 text-sm leading-relaxed flex-1" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                  {moment.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra emotional moments */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { emoji: '🎉', label: 'Celebrations We\'ll Have', text: "Birthdays, milestones, festivals — we'll celebrate them like we never have before. Loudly. Together." },
            { emoji: '📸', label: 'Memories We\'ll Make', text: "Photographs, videos, stories — we'll create memories that our family will talk about for generations." },
            { emoji: '🤣', label: 'Laughter We\'ll Share', text: "Those deep belly laughs that make your eyes water. The kind of laughter only a father and son know." },
          ].map((item, i) => (
            <div key={i} className="bg-white/[0.03] border border-white/10 rounded-xl p-6 text-center hover:border-amber-500/20 transition-all duration-500">
              <div className="text-4xl mb-3">{item.emoji}</div>
              <h4 className="text-amber-400 text-sm font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>{item.label}</h4>
              <p className="text-white/40 text-xs leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>{item.text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
