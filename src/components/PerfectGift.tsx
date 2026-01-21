import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';
import craftHeroImage from '@/assets/the-craft-hero.webp';

/**
 * PerfectGift Section - THE CRAFT
 * 
 * Ultra-premium promotional section featuring SUQA OUD collection
 * in Arabian desert setting with luxury visual effects.
 */

const PerfectGift = () => {
  const navigate = useNavigate();
  const {
    t
  } = useLanguage();
  return <section className="relative w-full min-h-screen md:min-h-[850px] lg:min-h-screen overflow-hidden">
      {/* Premium Black Background Fallback */}
      <div className="absolute inset-0 bg-[#0a0908]" />
      
      {/* Luxury Hero Image with Animation */}
      <motion.img src={craftHeroImage} alt="SUQA OUD Collection in Arabian Desert with Burj Khalifa" className="absolute inset-0 w-full h-full object-cover object-[center_75%] sm:object-[center_70%] md:object-[center_65%] lg:object-[center_60%]" loading="eager" fetchPriority="high" initial={{
      opacity: 0,
      scale: 1.05
    }} animate={{
      opacity: 1,
      scale: 1
    }} transition={{
      duration: 1.8,
      ease: "easeOut"
    }} onError={e => {
      e.currentTarget.style.display = 'none';
    }} />
      
      {/* Vignette Effect for Cinematic Look */}
      <div className="absolute inset-0 craft-vignette pointer-events-none" />
      
      {/* Top Subtle Gradient */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 via-black/20 to-transparent pointer-events-none" />
      
      {/* Bottom Gradient for Text Readability - Mobile Optimized */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent sm:from-black/90 sm:via-black/40 md:from-black/85 md:via-black/35 lg:from-black/80 lg:via-black/25 pointer-events-none" />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 sm:pb-16 md:pb-20 lg:pb-28 xl:pb-32 text-center px-4 sm:px-6 md:px-8">
        
        {/* Subtitle - "This is not excess. This is intention." */}
        <motion.h2 initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.5
      }} style={{
        fontFamily: 'var(--font-primary)'
      }} className="text-gold text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] lg:tracking-[0.3em] uppercase mb-3 sm:mb-4 md:mb-5 lg:mb-6 font-medium craft-title max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-2xl">
          {t('perfectGift.title')}
        </motion.h2>

        {/* Main Title - "THE CRAFT" */}
        <motion.p initial={{
        opacity: 0,
        y: 25
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.7
      }} className="text-cream text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] lg:tracking-[0.3em] uppercase font-bold mb-6 sm:mb-8 md:mb-10 drop-shadow-2xl" style={{
        fontFamily: 'var(--font-primary)'
      }}>
          {t('perfectGift.description')}
        </motion.p>

        {/* CTA Button */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.9
      }} className="w-full flex justify-center px-0 pb-[240px]">
          <HoverButton onClick={() => navigate('/the-craft')}>
            {t('perfectGift.discover')}
          </HoverButton>
        </motion.div>
      </div>
    </section>;
};
export default PerfectGift;