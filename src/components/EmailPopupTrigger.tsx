import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import EmailPopup from './EmailPopup';

const EmailPopupTrigger = () => {
  const { t, isRTL } = useLanguage();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const location = useLocation();

  // Hide on auth page
  if (location.pathname === '/auth') {
    return null;
  }

  return (
    <>
      {/* Side trigger button */}
      <motion.button
        onClick={() => setIsPopupOpen(true)}
        className={`fixed top-1/2 -translate-y-1/2 z-[100] bg-gold hover:bg-gold-dark text-white py-3 px-2 transition-all duration-300 shadow-lg opacity-100 ${
          isRTL 
            ? 'right-0 rounded-l-lg hover:translate-x-[-4px]' 
            : 'left-0 rounded-r-lg hover:translate-x-[4px]'
        }`}
        initial={{ 
          x: isRTL ? 10 : -10, 
          opacity: 1 
        }}
        animate={{ 
          x: 0, 
          opacity: 1 
        }}
        transition={{ 
          duration: 0.5, 
          delay: 0.5 
        }}
        whileHover={{ 
          scale: 1.02,
          boxShadow: '0 8px 25px hsl(var(--gold) / 0.4)'
        }}
        aria-label={t('emailPopup.triggerText')}
      >
        <span 
          className="block font-majalla font-bold text-sm tracking-wider"
          style={{ 
            writingMode: 'vertical-rl',
            textOrientation: isRTL ? 'mixed' : 'mixed',
            transform: isRTL ? 'rotate(180deg)' : 'rotate(180deg)'
          }}
        >
          {t('emailPopup.triggerText')}
        </span>
      </motion.button>

      {/* Popup controlled by trigger */}
      {isPopupOpen && (
        <EmailPopup 
          forceOpen={true} 
          onClose={() => setIsPopupOpen(false)} 
        />
      )}
    </>
  );
};

export default EmailPopupTrigger;
