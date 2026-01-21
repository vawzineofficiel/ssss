import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import gallery1 from '@/assets/gallery/gallery-1.webp';
import gallery2 from '@/assets/gallery/gallery-2.webp';
import gallery3 from '@/assets/gallery/gallery-3.webp';
import gallery4 from '@/assets/gallery/gallery-4.webp';
import gallery5 from '@/assets/gallery/gallery-5.webp';
import gallery6 from '@/assets/gallery/gallery-6.webp';

const galleryImages = [
  { id: 1, image: gallery1, alt: 'SUQA OUD GCC' },
  { id: 2, image: gallery2, alt: 'SUQA OUD Highness' },
  { id: 3, image: gallery3, alt: 'SUQA OUD Royal' },
  { id: 4, image: gallery4, alt: 'SUQA OUD Elite' },
  { id: 5, image: gallery5, alt: 'SUQA OUD Vida' },
  { id: 6, image: gallery6, alt: 'SUQA OUD Privilege' },
];

const HighPerfumeryGallery = () => {
  const galleryRef = useRef<HTMLDivElement>(null);
  const { t, isRTL } = useLanguage();

  const scroll = (direction: 'left' | 'right') => {
    if (galleryRef.current) {
      const scrollAmount = galleryRef.current.clientWidth / 2;
      // For RTL, reverse the scroll direction
      const actualDirection = isRTL ? (direction === 'left' ? 'right' : 'left') : direction;
      galleryRef.current.scrollBy({
        left: actualDirection === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      className="py-4 sm:py-6 md:py-8 lg:py-10"
      style={{ backgroundColor: '#F7F4EF' }}
    >
      {/* Section Header */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center uppercase tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] font-display font-bold text-xl sm:text-2xl md:text-2xl lg:text-3xl mb-3 sm:mb-4 md:mb-5 lg:mb-6 text-foreground px-4"
      >
        {t('gallery.title')}
      </motion.h2>

      {/* Gallery Container */}
      <div className="relative px-10 sm:px-12 md:px-14">
        {/* Left Arrow */}
        <button 
          onClick={() => scroll('left')}
          className={`absolute top-1/2 -translate-y-1/2 z-10
                     w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white/95 backdrop-blur-sm
                     flex items-center justify-center hover:bg-white transition-colors
                     shadow-lg border border-gray-100
                     ${isRTL ? 'right-1 sm:right-2 md:right-3' : 'left-1 sm:left-2 md:left-3'}`}
          aria-label={t('gallery.scrollLeft')}
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
        </button>

        {/* Gallery */}
        <div 
          ref={galleryRef}
          className="flex overflow-x-auto scroll-smooth gap-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          dir="ltr"
        >
          {galleryImages.map((item, index) => (
            <motion.a
              key={item.id}
              href="https://instagram.com/suqaoud"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex-shrink-0 w-[50%] sm:w-1/3 md:w-1/4 lg:w-[16.666%] aspect-square relative overflow-hidden group"
            >
              <img 
                src={item.image} 
                alt={item.alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-background opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Right Arrow */}
        <button 
          onClick={() => scroll('right')}
          className={`absolute top-1/2 -translate-y-1/2 z-10
                     w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-white/95 backdrop-blur-sm
                     flex items-center justify-center hover:bg-white transition-colors
                     shadow-lg border border-gray-100
                     ${isRTL ? 'left-1 sm:left-2 md:left-3' : 'right-1 sm:right-2 md:right-3'}`}
          aria-label={t('gallery.scrollRight')}
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
        </button>
      </div>
    </section>
  );
};

export default HighPerfumeryGallery;
