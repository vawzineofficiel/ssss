import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ourStoryHeroImage from '@/assets/our-story-hero.webp';
import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';
import { useIsMobile } from '@/hooks/use-mobile';

/**
 * House of SUQA OUD Section
 * 
 * A cinematic brand statement section with premium image background.
 * Ultra high-fidelity design - looks like a million dollars.
 */
const HouseOfSuqaOudSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const isMobile = useIsMobile();
  
  const handleClick = () => {
    navigate('/our-story');
  };
  
  return <section className="w-full relative overflow-hidden m-0 p-0" style={{
    minHeight: 'clamp(400px, 56.25vw, 800px)'
  }} aria-label="The House of SUQA OUD">
      {/* Premium Black Base */}
      <div className="absolute inset-0 bg-[#0a0908]" />

      {/* Hero Image with Premium Animation - responsive object-position for new cinematic image */}
      <motion.img 
        src={ourStoryHeroImage} 
        alt="SUQA OUD Royal - Desert Luxury with Burj Khalifa" 
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          objectPosition: isMobile ? 'center 35%' : 'center 40%'
        }}
        loading="eager" 
        fetchPriority="high" 
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />

      {/* Cinematic Vignette Effect */}
      <div className="absolute inset-0 story-vignette pointer-events-none" />

      {/* Elegant Overlay - optimized for golden sunset tones */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.8) 100%)',
        backdropFilter: 'blur(2px)',
        WebkitBackdropFilter: 'blur(2px)'
      }} />

      {/* Bottom Black Fog Fade */}
      <div className="absolute inset-x-0 bottom-0 h-1/3" style={{
      background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 100%)'
    }} />

      {/* Content with Staggered Animations */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        {/* Tagline */}
        <motion.p className="text-gold text-sm sm:text-base md:text-lg lg:text-xl tracking-[0.12em] md:tracking-[0.2em] uppercase mb-4 md:mb-6 story-glow drop-shadow-lg text-center max-w-xs sm:max-w-md md:max-w-2xl" style={{
        fontFamily: '"Cormorant Garamond", "Times New Roman", serif'
      }} initial={{
        opacity: 0,
        y: 25
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.7,
        delay: 0.3
      }}>
          {t('houseOfSuqa.tagline')}
        </motion.p>
        
        {/* Main Heading */}
        <motion.h2 className="text-gold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.2em] lg:tracking-[0.25em] uppercase mb-6 sm:mb-8 md:mb-10 story-glow drop-shadow-2xl text-center font-display" style={{
        fontFamily: '"Cormorant Garamond", "Times New Roman", serif',
        fontWeight: 400
      }} initial={{
        opacity: 0,
        y: 35
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8,
        delay: 0.5
      }}>
          {t('houseOfSuqa.title')}
        </motion.h2>

        {/* Discover Button with Animation */}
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
      }} className="w-full flex justify-center px-0 pb-[99px]">
          <HoverButton onClick={handleClick} aria-label="Learn more about the House of SUQA OUD">
            {t('houseOfSuqa.learnMore')}
          </HoverButton>
        </motion.div>
      </div>
    </section>;
};
export default HouseOfSuqaOudSection;