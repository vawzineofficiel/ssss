import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';
import signatureImage from '@/assets/gcc-signature-bg.webp';

/**
 * SUQA OUD Signature Collection - Premium Section
 * 
 * A luxurious full-width promotional section featuring the GCC signature perfume.
 * Ultra-high quality responsive design for mobile and desktop.
 */

const GuidanceCollection = () => {
  const navigate = useNavigate();
  const {
    t,
    isRTL
  } = useLanguage();
  const handleDiscoverClick = () => {
    navigate('/product/gcc-signature');
  };
  return <section className="guidance-section" aria-label="SUQA OUD Signature Perfume">
      {/* Premium Black Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      
      {/* Signature Perfume Image - Ultra-Precise Positioning */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img 
          src={signatureImage} 
          alt="SUQA OUD GCC Signature Perfume - Luxury Arabian Fragrance" 
          className="
            h-full w-full
            object-cover
            object-[center_30%]
            md:object-[center_35%]
            lg:object-[center_40%]
            opacity-100
            transition-opacity duration-1000 ease-out
            signature-glow
          " 
          loading="eager" 
          fetchPriority="high"
        />
      </div>
      
      {/* Premium Gradient Overlay - Enhanced for GCC */}
      <div className="
          absolute inset-0 
          bg-gradient-to-t 
          from-black/90 
          via-black/30 
          via-60%
          to-transparent
          pointer-events-none
        " />
      
      {/* Subtle Top Vignette */}
      <div className="
          absolute inset-0 
          bg-gradient-to-b 
          from-black/30 
          to-transparent
          to-30%
          pointer-events-none
        " />

      {/* Content Overlay - Centered in Section */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
        {/* Section Title - SUQA OUD */}
        <h2 className={`
            guidance-title 
            text-4xl 
            sm:text-5xl 
            md:text-6xl 
            lg:text-7xl 
            xl:text-8xl 
            font-bold
            text-white
            mb-2 
            sm:mb-3 
            md:mb-4
            drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]
            ${isRTL ? '' : 'tracking-[0.25em] sm:tracking-[0.3em] md:tracking-luxury'}
          `}>
          SUQA OUD
        </h2>
        
        {/* Subtitle */}
        <p className={`
            text-base 
            sm:text-lg 
            md:text-xl 
            lg:text-2xl 
            xl:text-3xl
            max-w-xs 
            sm:max-w-sm 
            md:max-w-md 
            lg:max-w-lg 
            mx-auto 
            text-center 
            leading-relaxed 
            mb-6 
            sm:mb-8 
            md:mb-10
            font-bold 
            text-white/90
            drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]
            ${isRTL ? '' : 'tracking-[0.15em] sm:tracking-[0.2em]'}
          `}>
          {t('guidance.description')}
        </p>

        {/* CTA Button */}
        <div className="w-full flex justify-center">
          <HoverButton onClick={handleDiscoverClick} aria-label="Shop SUQA OUD Signature Collection">
            {t('guidance.discoverMore')}
          </HoverButton>
        </div>
      </div>
    </section>;
};
export default GuidanceCollection;