import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const photos = [
  {
    src: '/images/father-portrait.jpg',
    caption: 'My Father — The Man I Look Up To',
    span: 'col-span-1 row-span-2',
  },
  {
    src: '/images/father-son-selfie.jpg',
    caption: 'Us — Father & Son',
    span: 'col-span-2 row-span-1',
  },
  {
    src: '/images/father-diwali.jpg',
    caption: 'Your Smile Lights Up Every Festival',
    span: 'col-span-1 row-span-1',
  },
  {
    src: '/images/father-son-temple.jpg',
    caption: 'Faith & Family — Our Temple Visits',
    span: 'col-span-1 row-span-2',
  },
  {
    src: '/images/father-son-holi.jpg',
    caption: 'Colors of Joy With You',
    span: 'col-span-2 row-span-1',
  },
  {
    src: '/images/father-son-festive.jpg',
    caption: 'Festivals Are Special Because Of You',
    span: 'col-span-1 row-span-1',
  },
  {
    src: '/images/father-son-diwali-outside.jpg',
    caption: 'Celebrating Life Together',
    span: 'col-span-2 row-span-1',
  },
  {
    src: '/images/father-car.jpg',
    caption: 'Your Style, Your Grace',
    span: 'col-span-1 row-span-1',
  },
];

export default function PhotoGallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  return (
    <section ref={ref} className="relative py-28 md:py-40 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="w-12 h-[1px] bg-amber-500" />
            <span className="text-amber-400 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Inter, sans-serif' }}>
              Our Memories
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
            Moments That{' '}
            <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Define Us
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/40 text-lg max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
          >
            Every photo tells a story. Every memory is a treasure. These are the moments
            that remind me why you're my everything.
          </motion.p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className={`relative group overflow-hidden rounded-2xl cursor-pointer ${photo.span}`}
              onClick={() => setSelectedPhoto(photo.src)}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white text-sm font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {photo.caption}
                </p>
              </div>
              {/* Corner accent */}
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-amber-500/0 group-hover:border-amber-500/60 rounded-tr-lg transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={selectedPhoto}
            alt="Selected photo"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl transition-colors"
            onClick={() => setSelectedPhoto(null)}
          >
            ✕
          </button>
        </motion.div>
      )}
    </section>
  );
}
