import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const qualities = [
  {
    icon: '⚔️',
    title: 'Unbreakable Courage',
    description: 'You never ran from a fight — not the physical ones, but the ones life threw at you. Bills, responsibilities, tough decisions. You faced them all head-on with a jaw set in stone.',
    color: 'from-red-500/20 to-orange-500/20',
    borderColor: 'hover:border-red-500/40',
  },
  {
    icon: '🤝',
    title: 'Honest To The Bone',
    description: 'In a world full of shortcuts, you always chose the harder right over the easier wrong. You taught me that a man\'s word is his bond, and integrity is worth more than gold.',
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'hover:border-blue-500/40',
  },
  {
    icon: '😤',
    title: 'Silent Sacrifice',
    description: 'You ate less so I could eat more. You wore old clothes so I could have new ones. You never said a word about it — but Dad, I noticed. I noticed everything.',
    color: 'from-amber-500/20 to-yellow-500/20',
    borderColor: 'hover:border-amber-500/40',
  },
  {
    icon: '🧠',
    title: 'Wisdom Beyond Books',
    description: 'Your life lessons hit harder than any textbook. "Work hard, stay humble, respect everyone" — simple words that shaped who I am. Your wisdom is my greatest inheritance.',
    color: 'from-purple-500/20 to-violet-500/20',
    borderColor: 'hover:border-purple-500/40',
  },
  {
    icon: '❤️‍🔥',
    title: 'Fierce Love',
    description: 'You may not say "I love you" every day, but I feel it — in your worried phone calls, in the way you wait up when I\'m late, in how you still check if I\'ve eaten. Your love is loud in its silence.',
    color: 'from-pink-500/20 to-rose-500/20',
    borderColor: 'hover:border-pink-500/40',
  },
  {
    icon: '⏰',
    title: 'Relentless Hard Work',
    description: 'You wake up before the sun and stop only when the job is done. No excuses, no complaints. Your work ethic isn\'t just admirable — it\'s legendary. You are the hardest worker I know.',
    color: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'hover:border-green-500/40',
  },
  {
    icon: '🫂',
    title: 'Patience Of A Saint',
    description: 'Through all my mistakes, my rebellion, my stubbornness — you never gave up on me. You waited, you guided, you let me fall and helped me rise. That patience made me the man I\'m becoming.',
    color: 'from-teal-500/20 to-cyan-500/20',
    borderColor: 'hover:border-teal-500/40',
  },
  {
    icon: '🦁',
    title: 'Fearless Leadership',
    description: 'You led this family through impossible situations. When everyone else panicked, you were the calm in the chaos. You showed me what real leadership looks like — leading from the front.',
    color: 'from-orange-500/20 to-amber-500/20',
    borderColor: 'hover:border-orange-500/40',
  },
];

export default function QualitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-12 h-[1px] bg-amber-500" />
          <span className="text-amber-400 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
            Your Qualities I Admire
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Every Single Quality{' '}
          <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            I Want To Grasp
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-lg mb-16 max-w-2xl"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
        >
          These are the things I see in you that I pray I can build in myself. Each one is a lesson,
          each one is a gift.
        </motion.p>

        {/* Qualities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {qualities.map((quality, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative bg-gradient-to-br ${quality.color} backdrop-blur-sm border border-white/10 ${quality.borderColor} rounded-2xl p-6 transition-all duration-500 cursor-default group ${hoveredIndex === i ? 'scale-105 shadow-2xl shadow-amber-500/10' : ''}`}
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {quality.icon}
              </div>
              <h3
                className="text-white font-semibold text-lg mb-3"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {quality.title}
              </h3>
              <p
                className="text-white/50 text-sm leading-relaxed"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
              >
                {quality.description}
              </p>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-amber-500/0 group-hover:border-amber-500/40 rounded-tr-2xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-center text-white/30 mt-16 text-sm italic"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          "A father is neither an anchor to hold us back, nor a sail to take us there, but a guiding light whose love shows us the way."
        </motion.p>
      </div>
    </section>
  );
}
