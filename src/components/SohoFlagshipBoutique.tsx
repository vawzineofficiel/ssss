import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';
import { useIsMobile } from '@/hooks/use-mobile';
import sohoImageDesktop from '@/assets/soho-collection-hero.webp';
import sohoImageMobile from '@/assets/soho-collection-mobile.webp';

const SohoFlagshipBoutique = () => {
  const navigate = useNavigate();
  const { t, isRTL } = useLanguage();
  const isMobile = useIsMobile();

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image - Responsive for Mobile/Desktop */}
      <div className="absolute inset-0">
        <img 
          src={isMobile ? sohoImageMobile : sohoImageDesktop}
          alt="SUQA OUD Collection"
          className="h-full w-full object-cover"
          style={{ 
            objectPosition: isMobile ? 'center 55%' : 'center 60%'
          }}
          loading="eager"
        />
      </div>
      
      {/* Cinematic Vignette Effect - Optimized for Mobile */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isMobile 
            ? `radial-gradient(ellipse 100% 70% at 50% 55%, transparent 20%, rgba(0,0,0,0.5) 100%),
               linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 25%, transparent 50%, rgba(0,0,0,0.6) 100%)`
            : `radial-gradient(ellipse 120% 80% at 50% 50%, transparent 30%, rgba(0,0,0,0.4) 100%),
               linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.5) 100%)`
        }}
      />

      {/* Content Overlay - Positioned Lower */}
      <div className="absolute inset-0 flex flex-col items-center justify-start pt-[35vh] md:justify-center md:pt-[10vh] text-center px-4 sm:px-6 md:px-8">
        {/* Subtitle */}
        <h2 
          style={{ fontFamily: 'var(--font-primary)' }} 
          className={`text-cream text-lg sm:text-xl md:text-2xl lg:text-3xl uppercase mb-3 sm:mb-4 md:mb-6 ${isRTL ? '' : 'tracking-[0.15em] sm:tracking-[0.2em]'}`}
        >
          {t('soho.title')}
        </h2>
        
        {/* Main Title */}
        <p 
          className={`text-cream text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl uppercase mb-8 sm:mb-10 md:mb-12 font-bold ${isRTL ? '' : 'tracking-[0.08em] sm:tracking-[0.1em]'}`}
          style={{ fontFamily: 'var(--font-primary)' }}
        >
          {t('soho.subtitle')}
        </p>

        {/* CTA Button */}
        <div className="w-full flex justify-center">
          <HoverButton onClick={() => navigate('/the-experience')}>
            {t('soho.explore')}
          </HoverButton>
        </div>
      </div>
    </section>
  );
};

export default SohoFlagshipBoutique;
