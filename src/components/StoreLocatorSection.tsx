import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';
import onlineOnlyImage from '@/assets/online-only-hero.webp';

/**
 * Store Locator Section
 * 
 * Ultra high-fidelity section showcasing SUQA OUD's exclusive online presence.
 * Features premium image with cinematic effects.
 */
const StoreLocatorSection = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleClick = () => {
    navigate('/categories');
  };

  return (
    <section
      className="w-full relative overflow-hidden"
      style={{
        height: 'clamp(180px, 25vw, 250px)',
      }}
      aria-label="SUQA OUD - Exclusively Online"
    >
      {/* Premium Background Image */}
      <motion.img 
        src={onlineOnlyImage}
        alt="SUQA OUD Collection - GCC, HIGHNESS, ROYAL, VIDA, ELITE"
        className="absolute inset-0 h-full w-full object-cover object-center md:object-[center_40%]"
        loading="eager"
        fetchPriority="high"
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Cinematic Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-black/50" />
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 online-vignette pointer-events-none" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
        {/* Heading */}
        <motion.h2
          className="text-center uppercase tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] mb-4 sm:mb-5 md:mb-6 text-cream text-lg sm:text-xl md:text-2xl lg:text-3xl online-glow drop-shadow-lg"
          style={{
            fontFamily: '"Cormorant Garamond", "Times New Roman", serif',
            fontWeight: 400,
          }}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          {t('storeLocator.title')}
        </motion.h2>

        {/* Shop Now Button */}
        <motion.div 
          className="w-full flex justify-center px-0"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        >
          <HoverButton
            onClick={handleClick}
            aria-label="Shop SUQA OUD online"
          >
            {t('storeLocator.shopNow')}
          </HoverButton>
        </motion.div>
      </div>
    </section>
  );
};

export default StoreLocatorSection;
