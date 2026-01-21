import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';
import discoverySetVideo from '@/assets/discovery-set-video.webm';

/**
 * Discovery Set Promotional Section
 * 
 * Full-width cinematic section featuring the Discovery Set.
 * Uses a high-quality video background with premium overlays.
 */
const OutlandsSection = () => {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const {
    t,
    isRTL
  } = useLanguage();
  return <section ref={sectionRef} className="relative w-full min-h-[100svh] md:min-h-screen md:max-h-[900px] overflow-hidden" aria-label="Discovery Set - SUQA OUD">
      {/* Premium Black Background Fallback */}
      <div className="absolute inset-0 bg-[#0a0908]" />
      
      {/* High-Quality Video Background */}
      <motion.video 
        ref={videoRef} 
        src={discoverySetVideo} 
        autoPlay 
        muted 
        loop 
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-[center_center] md:object-[center_45%] lg:object-[center_50%]" 
        initial={{ opacity: 0, scale: 1.03 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 1.8, ease: "easeOut" }}
      />
      
      {/* Cinematic Vignette Effect */}
      <div className="absolute inset-0 discovery-vignette pointer-events-none" />
      
      {/* Premium Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent md:from-black/85 md:via-black/35 md:to-black/10" />

      {/* Content - Title and CTA positioned at center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 sm:px-6">
        
        {/* Subtitle with Golden Glow */}
        <motion.p className={`text-gold/90 text-sm sm:text-base md:text-xl lg:text-2xl uppercase mb-3 sm:mb-4 md:mb-6 discovery-glow max-w-[280px] sm:max-w-xs md:max-w-lg font-bold leading-relaxed ${isRTL ? '' : 'tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.25em]'}`} initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8,
        delay: 0.3
      }}>
          {t('outlands.title')}
        </motion.p>

        {/* Main Title with Premium Typography */}
        <motion.h2 className={`text-cream text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl uppercase font-display mb-6 sm:mb-8 md:mb-10 drop-shadow-2xl font-bold ${isRTL ? '' : 'tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] lg:tracking-[0.35em]'}`} initial={{
        opacity: 0,
        y: 40
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8,
        delay: 0.5
      }}>
          {t('outlands.description')}
        </motion.h2>

        {/* CTA Button */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.7
      }} className="flex justify-center">
          <HoverButton onClick={() => navigate('/product/discovery-set')} aria-label="Explore SUQA OUD Discovery Set">
            {t('outlands.explore')}
          </HoverButton>
        </motion.div>
      </div>
    </section>;
};
export default OutlandsSection;