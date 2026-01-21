import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Payment icons
import visaIcon from '@/assets/payment-icons/visa.svg';
import paypalIcon from '@/assets/payment-icons/paypal.webp';
import mastercardIcon from '@/assets/payment-icons/mastercard.png';
import googlePayIcon from '@/assets/payment-icons/google-pay.png';
import applePayIcon from '@/assets/payment-icons/apple-pay.svg';
import amexIcon from '@/assets/payment-icons/amex.png';
const Footer = () => {
  const [email, setEmail] = useState('');
  const [openSection, setOpenSection] = useState<string | null>(null);
  const {
    t,
    isRTL
  } = useLanguage();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribe email:', email);
    setEmail('');
  };
  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };
  return <footer
      className="relative w-full bg-gold text-cream overflow-hidden isolate"
      style={{
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden'
      }}>
      {/* Solid background layer (prevents GPU/overlay seams) */}
      <div className="absolute inset-0 bg-gold pointer-events-none" aria-hidden="true" />

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-10 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          
          {/* Column 1 - Brand (Always visible) */}
          <div className="lg:col-span-1">
            <Link to="/" className="block mb-4 sm:mb-6 -ml-8 group">
              <img src="/suqa-oud-logo.svg" alt="SUQA OUD" className="h-[117px] sm:h-36 w-auto brightness-0 invert transition-all duration-500 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
            </Link>
            <p className="text-cream/70 text-lg sm:text-xl leading-relaxed mb-4 sm:mb-6">
              {t('footer.brandDescription')}
            </p>
            <p className="text-[15px] sm:text-lg tracking-[0.12em] sm:tracking-[0.15em] uppercase mb-3 sm:mb-4">
              {t('footer.followUs')}
            </p>
            <div className={`flex items-center gap-4 sm:gap-5 ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
              {/* Instagram Icon */}
              <a href="https://www.instagram.com/suqaoud?igsh=MTc3ZnN2N3AyaXAwdQ==" target="_blank" rel="noopener noreferrer" className="group relative hover:scale-110 transition-all duration-300 p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Follow us on Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-all duration-300">
                  <defs>
                    <linearGradient id="instagramGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FCAF45" />
                      <stop offset="25%" stopColor="#F77737" />
                      <stop offset="50%" stopColor="#F56040" />
                      <stop offset="75%" stopColor="#C13584" />
                      <stop offset="100%" stopColor="#833AB4" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.5" className="group-hover:stroke-[url(#instagramGradient)] transition-all duration-300" />
                  <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" className="group-hover:stroke-[url(#instagramGradient)] transition-all duration-300" />
                  <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" className="group-hover:fill-[#C13584] transition-all duration-300" />
                </svg>
              </a>

              {/* TikTok Icon */}
              <a href="https://www.tiktok.com/@suqaoud?_r=1&_t=ZS-924vJot38N8" target="_blank" rel="noopener noreferrer" className="group relative hover:scale-110 transition-all duration-300 p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Follow us on TikTok">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="transition-all duration-300">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" className="group-hover:fill-[#00F2EA] transition-all duration-300" />
                </svg>
              </a>

              {/* Facebook Icon */}
              <a href="https://www.facebook.com/share/1GsEX2SwCt/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="group relative hover:scale-110 transition-all duration-300 p-2 -m-2 min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Follow us on Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-all duration-300">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#1877F2] transition-all duration-300" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 - THE HOUSE OF SUQA OUD (Accordion on mobile) */}
          <div className="lg:col-span-1">
            <button onClick={() => toggleSection('house')} className="w-full flex items-center justify-between py-3 lg:pointer-events-none">
              <h4 className="text-[15px] sm:text-lg tracking-[0.15em] sm:tracking-[0.2em] uppercase font-normal">
                {t('footer.houseOfSuqa')}
              </h4>
              <ChevronDown className={`h-4 w-4 transition-transform lg:hidden ${openSection === 'house' ? 'rotate-180' : ''}`} />
            </button>
            <ul className={`space-y-2 sm:space-y-3 overflow-hidden transition-all duration-300 ${openSection === 'house' ? 'max-h-60 pt-3' : 'max-h-0 lg:max-h-none lg:pt-4 lg:mt-2'}`}>
              <li>
                <Link to="/the-experience" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('nav.theExperience')}
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('footer.ourStory')}
                </Link>
              </li>
              <li>
                <Link to="/our-philosophy" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('footer.ourPhilosophy')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - CUSTOMER SERVICE (Accordion on mobile) */}
          <div className="lg:col-span-1">
            <button onClick={() => toggleSection('service')} className="w-full flex items-center justify-between py-3 lg:pointer-events-none">
              <h4 className="text-[15px] sm:text-lg tracking-[0.15em] sm:tracking-[0.2em] uppercase font-normal">
                {t('footer.customerService')}
              </h4>
              <ChevronDown className={`h-4 w-4 transition-transform lg:hidden ${openSection === 'service' ? 'rotate-180' : ''}`} />
            </button>
            <ul className={`space-y-2 sm:space-y-3 overflow-hidden transition-all duration-300 ${openSection === 'service' ? 'max-h-80 pt-3' : 'max-h-0 lg:max-h-none lg:pt-4 lg:mt-2'}`}>
              <li>
                <Link to="/shipping-policy" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('footer.shippingPolicy')}
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('footer.returnPolicy')}
                </Link>
              </li>
              <li>
                <a href="mailto:contact@suqaoud.com" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('footer.contactUs')}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - LEGAL (Accordion on mobile) */}
          <div className="lg:col-span-1">
            <button onClick={() => toggleSection('legal')} className="w-full flex items-center justify-between py-3 lg:pointer-events-none">
              <h4 className="text-[15px] sm:text-lg tracking-[0.15em] sm:tracking-[0.2em] uppercase font-normal">
                {t('footer.legal')}
              </h4>
              <ChevronDown className={`h-4 w-4 transition-transform lg:hidden ${openSection === 'legal' ? 'rotate-180' : ''}`} />
            </button>
            <ul className={`space-y-2 sm:space-y-3 overflow-hidden transition-all duration-300 ${openSection === 'legal' ? 'max-h-60 pt-3' : 'max-h-0 lg:max-h-none lg:pt-4 lg:mt-2'}`}>
              <li>
                <Link to="/privacy-policy" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('footer.privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-cream/70 text-lg sm:text-xl hover:text-cream transition-colors block py-1">
                  {t('footer.termsConditions')}
                </Link>
              </li>
              <li>
                <span className="text-cream/70 text-lg sm:text-xl block py-1">
                  {t('footer.location')}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Payment Methods Row */}
      <div className="flex justify-center items-center gap-6 py-8">
        <img src={applePayIcon} alt="Apple Pay" className="h-12 w-auto object-contain opacity-90" />
        <img src={googlePayIcon} alt="Google Pay" className="h-10 w-auto object-contain opacity-90" />
        <img alt="Mastercard" className="h-10 w-auto object-contain" src="/lovable-uploads/be5c5fde-c5e8-4e23-a438-13c8a000dac3.svg" />
        <img src={visaIcon} alt="Visa" className="h-10 w-auto object-contain opacity-90" />
      </div>

      {/* Copyright */}
      <div className="py-4">
        <p className="text-cream/60 text-sm text-center tracking-wide">
          {t('footer.copyright')}
        </p>
      </div>
      </div>
    </footer>;
};
export default Footer;