import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from './components/HeroSection';
import LetterSection from './components/LetterSection';
import PhotoGallery from './components/PhotoGallery';
import IdealSection from './components/IdealSection';
import QualitiesSection from './components/QualitiesSection';
import PromisesSection from './components/PromisesSection';
import DreamsSection from './components/DreamsSection';
import MomentsSection from './components/MomentsSection';
import FinalMessage from './components/FinalMessage';
import ParticleBackground from './components/ParticleBackground';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowIntro(false), 3500);
  }, []);

  return (
    <div className="relative bg-[#0a0a0f] text-white overflow-x-hidden">
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0f]"
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div className="text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-7xl md:text-9xl mb-6"
              >
                👨‍👦
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-amber-400 text-xl md:text-2xl tracking-[0.3em] uppercase"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                For My Father
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
                className="text-white/40 text-sm mt-3 tracking-widest"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                A tribute from your son
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ParticleBackground />
      <HeroSection />
      <LetterSection />
      <PhotoGallery />
      <IdealSection />
      <QualitiesSection />
      <PromisesSection />
      <DreamsSection />
      <MomentsSection />
      <FinalMessage />
    </div>
  );
}
