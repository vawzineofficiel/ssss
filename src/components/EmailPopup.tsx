import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { z } from 'zod';

const POPUP_STORAGE_KEY = 'suqa-email-popup-closed';
const POPUP_DELAY_MS = 3000;
const POPUP_HIDE_DAYS = 7;

const emailSchema = z.string().email().max(255);

type PopupStatus = 'idle' | 'loading' | 'success' | 'error';

interface EmailPopupProps {
  forceOpen?: boolean;
  onClose?: () => void;
}

const EmailPopup = ({ forceOpen = false, onClose }: EmailPopupProps) => {
  const { t, isRTL } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<PopupStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true);
      return;
    }

    const checkAndShowPopup = () => {
      const storedData = localStorage.getItem(POPUP_STORAGE_KEY);
      
      if (storedData) {
        const { timestamp } = JSON.parse(storedData);
        const daysSinceClosed = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
        
        if (daysSinceClosed < POPUP_HIDE_DAYS) {
          return;
        }
      }

      const timer = setTimeout(() => {
        setIsOpen(true);
      }, POPUP_DELAY_MS);

      return () => clearTimeout(timer);
    };

    const cleanup = checkAndShowPopup();
    return cleanup;
  }, [forceOpen]);

  const handleClose = () => {
    setIsOpen(false);
    setEmail('');
    setStatus('idle');
    setErrorMessage('');

    if (!forceOpen) {
      localStorage.setItem(POPUP_STORAGE_KEY, JSON.stringify({
        timestamp: Date.now(),
        subscribed: status === 'success'
      }));
    }

    onClose?.();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const validation = emailSchema.safeParse(email.trim());
    if (!validation.success) {
      setErrorMessage(t('emailPopup.invalidEmail'));
      return;
    }

    setStatus('loading');

    try {
      const { error } = await supabase.functions.invoke('klaviyo-subscribe', {
        body: { email: email.trim() }
      });

      if (error) {
        throw error;
      }

      setStatus('success');
      
      localStorage.setItem(POPUP_STORAGE_KEY, JSON.stringify({
        timestamp: Date.now(),
        subscribed: true
      }));

      setTimeout(() => {
        handleClose();
      }, 3000);

    } catch (err) {
      console.error('Subscription error:', err);
      setStatus('error');
      setErrorMessage(t('emailPopup.error'));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-[450px] bg-transparent backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 p-2 text-white/60 hover:text-white transition-colors duration-200"
              aria-label="Close"
            >
              <X size={24} />
            </button>

            {/* Content */}
            <div className="p-8 pt-12 flex flex-col items-center text-center">
              {/* Logo */}
              <img
                src="/suqa-oud-logo-optimized.svg"
                alt="SUQA OUD"
                className="h-11 mb-6"
              />

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-8"
                >
                  <CheckCircle className="w-16 h-16 text-suqa-gold mb-4" />
                  <p className="text-white text-lg font-medium">
                    {t('emailPopup.success')}
                  </p>
                </motion.div>
              ) : (
                <>
                  {/* Title */}
                  <h2 className="text-2xl md:text-3xl font-bold text-suqa-gold mb-2 font-majalla">
                    {t('emailPopup.title')}
                  </h2>

                  {/* Subtitle */}
                  <p className="text-white/80 mb-6 text-base">
                    {t('emailPopup.subtitle')}
                  </p>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="w-full space-y-4">
                    <div className="relative">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t('emailPopup.placeholder')}
                        className="w-full px-4 py-3 bg-transparent border border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-suqa-gold transition-colors duration-200"
                        disabled={status === 'loading'}
                        required
                      />
                    </div>

                    {/* Error message */}
                    <AnimatePresence>
                      {errorMessage && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="text-red-400 text-sm"
                        >
                          {errorMessage}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-3 px-6 bg-gradient-to-r from-suqa-gold to-[#8B6914] text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-suqa-gold/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>{t('common.loading')}</span>
                        </>
                      ) : (
                        t('emailPopup.submit')
                      )}
                    </button>
                  </form>

                  {/* No thanks link */}
                  <button
                    onClick={handleClose}
                    className="mt-4 text-suqa-gold hover:text-suqa-gold/80 text-sm underline underline-offset-2 transition-colors duration-200"
                  >
                    {t('emailPopup.noThanks')}
                  </button>

                  {/* Consent text */}
                  <p className="mt-4 text-white/50 text-xs leading-relaxed max-w-[320px]">
                    {t('emailPopup.consent')}
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EmailPopup;
