import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image - Real Father & Son Photo */}
      <div className="absolute inset-0">
        <img
          src="/images/father-son-festive.jpg"
          alt="Father and Son"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#0a0a0f]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 1 }}
          className="mb-6"
        >
          <span className="inline-block px-5 py-2 border border-amber-500/40 rounded-full text-amber-400 text-xs md:text-sm tracking-[0.35em] uppercase"
            style={{ fontFamily: 'Inter, sans-serif' }}>
            Happy Father's Day
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8, duration: 1.2 }}
          className="text-5xl md:text-7xl lg:text-9xl font-bold mb-6 leading-tight"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          <span className="text-white">To My </span>
          <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
            Father
          </span>
          <br />
          <span className="text-white text-3xl md:text-5xl lg:text-6xl">My Hero, My Idol</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.3, duration: 1 }}
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
        >
          Every great man was once a boy who looked up at his father and said,
          <br />
          <span className="text-amber-400 italic">"I want to be just like you."</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.8, duration: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-amber-400/60"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </motion.div>
          <span className="text-white/30 text-xs tracking-widest uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
            Scroll to read my heart
          </span>
        </motion.div>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-amber-500/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-amber-500/30" />
      <div className="absolute bottom-20 left-8 w-16 h-16 border-l-2 border-b-2 border-amber-500/30" />
      <div className="absolute bottom-20 right-8 w-16 h-16 border-r-2 border-b-2 border-amber-500/30" />
    </section>
  );
}
