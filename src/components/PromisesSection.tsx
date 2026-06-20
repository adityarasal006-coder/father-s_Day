import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const promises = [
  {
    number: '01',
    title: "I'll Give You The World's Every Happiness",
    text: "Every smile you hid behind your struggles, every joy you postponed for the family — I'm going to bring it all back to you. The happiness you gave me, I'll return it a thousandfold. This is not just a promise, Dad — it's a mission.",
    icon: '🌍',
  },
  {
    number: '02',
    title: "Every Moment You Missed, We'll Live Together",
    text: "Those vacations you never took, those dinners you skipped because of work, those sunsets you never watched because you were busy building a future for us — we're going to live all of those moments. Together. One by one.",
    icon: '🌅',
  },
  {
    number: '03',
    title: "I'll Make You Proud",
    text: "I know you never say it, but I see it in your eyes — the hope that your son will do something meaningful. Dad, I will. I'll work harder than you've ever seen me work. I'll become the man you raised me to be, and when the world sees me, they'll know — that's his father's son.",
    icon: '🏆',
  },
  {
    number: '04',
    title: "I'll Take Care of You Like You Took Care of Me",
    text: "The way you carried me when I was small, the way you stayed up when I was sick, the way you fought the world for me — when the time comes, I'll be there for you the same way. You'll never have to worry about anything. Ever.",
    icon: '🤲',
  },
  {
    number: '05',
    title: "I'll Never Let You Feel Alone",
    text: "No matter where life takes me, no matter how far I go — you will always be my first call, my first thought, my first priority. You will never sit alone wondering where your son is. I'll always come back to you.",
    icon: '🏠',
  },
];

export default function PromisesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/5 via-transparent to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="w-12 h-[1px] bg-amber-500" />
          <span className="text-amber-400 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
            My Promises To You
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          What I{' '}
          <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
            Promise
          </span>
          {' '}You, Dad
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-lg mb-20 max-w-2xl"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
        >
          These aren't just words. These are oaths carved into my heart. A son's promise to the
          greatest man he knows.
        </motion.p>

        {/* Promises Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-10 top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-500/50 via-amber-500/20 to-transparent" />

          <div className="space-y-12">
            {promises.map((promise, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.2 }}
                className="relative pl-20 md:pl-28 group"
              >
                {/* Timeline dot */}
                <div className="absolute left-[14px] md:left-[30px] top-2 w-5 h-5 rounded-full bg-[#0a0a0f] border-2 border-amber-500/50 group-hover:border-amber-400 group-hover:shadow-lg group-hover:shadow-amber-500/30 transition-all duration-500 z-10 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-500 group-hover:bg-amber-400 transition-all duration-500" />
                </div>

                {/* Number */}
                <div className="absolute left-[50px] md:left-[70px] top-0 text-amber-500/20 text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {promise.number}
                </div>

                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 hover:border-amber-500/20 transition-all duration-500 hover:bg-white/[0.05]">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{promise.icon}</span>
                    <h3 className="text-xl md:text-2xl text-white font-semibold" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {promise.title}
                    </h3>
                  </div>
                  <p className="text-white/50 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                    {promise.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
