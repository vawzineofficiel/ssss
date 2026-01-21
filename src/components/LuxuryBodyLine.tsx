import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import philosophyHeroImage from '@/assets/philosophy-hero.jpeg';

/**
 * Luxury Body Line Section - OUR PHILOSOPHY
 * 
 * Premium full-screen cinematic section featuring the SUQA OUD Discovery Set
 * in an Arabian desert setting with Burj Khalifa, camel, and luxury tent.
 * Designed to feel like a million-dollar production.
 */
const LuxuryBodyLine = () => {
  const {
    t,
    isRTL
  } = useLanguage();
  const navigate = useNavigate();
  const handleExploreClick = () => {
    navigate('/our-philosophy');
  };
  return <section className="relative w-full min-h-screen md:max-h-[900px] overflow-hidden">
      {/* Premium black background fallback */}
      <div className="absolute inset-0 bg-[#0a0908]" />
      
      {/* Hero Image with cinematic animation */}
      <motion.img src={philosophyHeroImage} alt="SUQA OUD Discovery Set in Arabian Desert with Burj Khalifa" className="
          absolute inset-0 w-full h-full 
          object-cover 
          object-[center_65%] md:object-[center_55%]
        " loading="eager" fetchPriority="high" initial={{
      opacity: 0,
      scale: 1.05
    }} animate={{
      opacity: 1,
      scale: 1
    }} transition={{
      duration: 1.5,
      ease: "easeOut"
    }} onError={e => {
      e.currentTarget.style.display = 'none';
    }} />
      
      {/* Cinematic Vignette Effect */}
      <div className="absolute inset-0 philosophy-vignette pointer-events-none" />
      
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 
        bg-gradient-to-t from-black/95 via-black/55 to-transparent
        md:from-black/85 md:via-black/35 md:to-black/15" />
      
      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col items-center 
        justify-end pb-20 md:pb-24 lg:pb-32 text-center px-6">
        
        {/* Subtitle with golden glow */}
        <motion.p className={`text-gold/90 
            text-base md:text-xl lg:text-2xl 
            uppercase mb-4 md:mb-6 philosophy-glow
            font-bold ${isRTL ? '' : 'tracking-[0.15em] md:tracking-[0.3em]'}`} initial={{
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
          {t('luxuryBody.title')}
        </motion.p>
        
        {/* Main Title with premium styling */}
        <motion.h2 style={{
        fontFamily: 'var(--font-display)'
      }} className={`text-cream 
            text-4xl md:text-6xl lg:text-8xl 
            uppercase mb-8 md:mb-10 
            drop-shadow-2xl font-bold ${isRTL ? '' : 'tracking-[0.2em] md:tracking-[0.35em] lg:tracking-[0.4em]'}`} initial={{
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
          {t('luxuryBody.description')}
        </motion.h2>
        
        {/* CTA Button with animation */}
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
      }} className="pb-[177px]">
          <HoverButton onClick={handleExploreClick} aria-label="Discover Our Philosophy">
            {t('luxuryBody.explore')}
          </HoverButton>
        </motion.div>
      </div>
    </section>;
};
export default LuxuryBodyLine;