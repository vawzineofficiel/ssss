import { useState, useRef, useEffect } from 'react';
import { Pause, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroVideo from '@/assets/hero-video.webm';
import heroFallback from '@/assets/hero-fallback.webp';
import { useLanguage } from '@/contexts/LanguageContext';
import { HoverButton } from '@/components/ui/hover-button';

const HeroSection = () => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { t, isRTL } = useLanguage();

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
  };

  const handleShopNowClick = () => {
    navigate('/categories');
  };

  // Delay video loading until after first paint for faster LCP
  useEffect(() => {
    const timer = setTimeout(() => setShouldLoadVideo(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Start playing once video is loaded
  useEffect(() => {
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
          setVideoError(true);
        });
    }
  }, [shouldLoadVideo]);

  return (
    <section ref={heroRef} className="relative h-screen w-full overflow-hidden" aria-label="Hero section - SUQA OUD">
      {/* Background Video - Lazy loaded with poster fallback */}
      {shouldLoadVideo && !videoError && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center center' }}
          src={heroVideo}
          poster={heroFallback}
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoError(true)}
          aria-label="SUQA OUD luxury fragrance video"
        />
      )}
      
      {/* Fallback Background - shows during load or on error */}
      {(!shouldLoadVideo || videoError) && (
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroFallback})` }}
        />
      )}

      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Hero Content - Perfectly Centered with Header Offset */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="px-4 sm:px-6 text-center max-w-[95vw] sm:max-w-none -mt-8 sm:-mt-12 md:-mt-16">
          {/* Brand Name - Smaller */}
          <h1 className={`animate-fade-in-up font-display font-bold text-sm sm:text-base md:text-lg mb-4 sm:mb-5 md:mb-6 text-cream uppercase ${isRTL ? '' : 'tracking-[0.2em] sm:tracking-[0.25em] md:tracking-[0.3em]'}`}>
            {t('hero.brandTitle')}
          </h1>
          
          {/* Main Headline - Refined Size */}
          <p className={`animate-fade-in-up font-display font-bold leading-[1.1] text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] max-w-2xl mx-auto text-cream ${isRTL ? '' : 'tracking-[0.1em] sm:tracking-[0.12em] md:tracking-[0.15em]'}`}>
            {t('hero.mainHeadline')}
          </p>
          
          {/* Tagline - Smaller */}
          <p className={`animate-fade-in-up font-display text-sm sm:text-base md:text-lg font-bold italic text-cream/80 mt-5 sm:mt-6 md:mt-8 ${isRTL ? '' : 'tracking-wide'}`}>
            {t('hero.tagline')}
          </p>

          {/* CTA Button */}
          <div className="w-full flex justify-center animate-fade-in-up animation-delay-200 mt-6 sm:mt-8 md:mt-10">
            <HoverButton onClick={handleShopNowClick} aria-label="Discover SUQA OUD">
              {t('hero.shopNow')}
            </HoverButton>
          </div>
        </div>
      </div>

      {/* Play/Pause Control - Bottom Right (hidden if video failed) */}
      {!videoError && (
        <button 
          onClick={handlePlayPause} 
          className={`media-control w-10 h-10 sm:w-12 sm:h-12 bottom-4 sm:bottom-6 md:bottom-8 ${isRTL ? 'left-4 sm:left-6 md:left-8' : 'right-4 sm:right-6 md:right-8'}`} 
          aria-label={isPlaying ? t('hero.pauseVideo') : t('hero.playVideo')}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" aria-hidden="true" />
          ) : (
            <Play className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8" aria-hidden="true" />
          )}
        </button>
      )}
    </section>
  );
};

export default HeroSection;