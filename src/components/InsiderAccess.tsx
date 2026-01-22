import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const emailSchema = z.string()
  .trim()
  .min(1, { message: 'Email is required' })
  .email({ message: 'Please enter a valid email address' })
  .max(255, { message: 'Email must be less than 255 characters' });

const InsiderAccess = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const { t, isRTL } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setStatus('error');
      setErrorMessage(result.error.errors[0].message);
      return;
    }

    setStatus('loading');
    
    try {
      const { data, error } = await supabase.functions.invoke('klaviyo-subscribe', {
        body: { email: email.trim() }
      });

      if (error) {
        throw new Error(error.message || 'Subscription failed');
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      setStatus('success');
      setEmail('');
      toast.success(isRTL ? 'تم الاشتراك بنجاح!' : 'Successfully subscribed!');
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err: any) {
      setStatus('error');
      const message = err.message || (isRTL ? 'حدث خطأ. حاول مرة أخرى.' : 'Something went wrong. Please try again.');
      setErrorMessage(message);
      console.error('Klaviyo subscription error:', err);
    }
  };

  const renderTitle = () => {
    const title = t('insider.title');
    if (title.includes('{') && title.includes('}')) {
      const parts = title.split(/\{|\}/);
      return <>
          {parts[0]}
          <span style={{ color: '#7f4721' }}>{parts[1]}</span>
          {parts[2]}
        </>;
    }
    return title;
  };

  const isDisabled = status === 'loading' || status === 'success';

  return (
    <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4" style={{
      backgroundColor: '#F7F4EF'
    }}>
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2 
          className="text-2xl sm:text-3xl tracking-[0.1em] sm:tracking-[0.12em] md:tracking-[0.15em] mb-3 sm:mb-4 font-serif md:text-6xl" 
          style={{ color: '#7f4721' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {renderTitle()}
        </motion.h2>
        
        <motion.p 
          className="text-muted-foreground text-base sm:text-lg md:text-xl mb-8 sm:mb-10 leading-relaxed px-2 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {t('insider.description')}
        </motion.p>
        
        <motion.form 
          onSubmit={handleSubmit} 
          className="max-w-md mx-auto mb-8 px-2"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex items-center bg-white rounded-full border border-gray-200 overflow-hidden shadow-sm">
            {/* Email Input */}
            <input
              type="email"
              value={email}
              onChange={e => {
                setEmail(e.target.value);
                if (status === 'error') {
                  setStatus('idle');
                  setErrorMessage('');
                }
              }}
              placeholder={isRTL ? 'بريدك الإلكتروني' : 'Your email'}
              disabled={isDisabled}
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? 'email-error' : undefined}
              className="flex-1 bg-transparent px-5 py-3 outline-none text-sm text-gray-700 placeholder:text-gray-400 min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
              dir={isRTL ? 'rtl' : 'ltr'}
            />
            
            {/* Join Button */}
            <motion.button
              type="submit"
              disabled={isDisabled}
              whileHover={!isDisabled ? { scale: 1.02 } : {}}
              whileTap={!isDisabled ? { scale: 0.98 } : {}}
              className="px-6 py-2.5 mx-1 text-white text-sm font-medium tracking-wide transition-all duration-300 rounded-full flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-70 backdrop-blur-sm shadow-lg"
              style={{
                backgroundColor: status === 'success' ? 'rgba(45, 90, 39, 0.85)' : 'rgba(127, 71, 33, 0.85)',
                boxShadow: status === 'success' 
                  ? '0 4px 15px rgba(45, 90, 39, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)' 
                  : '0 4px 15px rgba(127, 71, 33, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
              }}
              aria-label={status === 'loading' ? 'Joining...' : status === 'success' ? 'Joined!' : isRTL ? 'انضم' : 'Join'}
            >
              <AnimatePresence mode="wait">
                {status === 'loading' ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </motion.div>
                ) : status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <motion.span
                    key="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {isRTL ? 'انضم' : 'Join'}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
          
          {/* Feedback Messages */}
          <AnimatePresence>
            {status === 'error' && errorMessage && (
              <motion.p 
                id="email-error" 
                className="text-sm mt-3 tracking-wide"
                style={{ 
                  color: '#8B0000',
                  textAlign: isRTL ? 'right' : 'left'
                }}
                dir={isRTL ? 'rtl' : 'ltr'}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                {errorMessage}
              </motion.p>
            )}
            
            {status === 'success' && (
              <motion.p 
                className="text-sm mt-3 tracking-wide text-center"
                style={{ color: '#2D5A27' }}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                {isRTL ? 'شكراً لاشتراكك!' : 'Thank you for subscribing!'}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>
        
        <motion.p 
          className="text-sm sm:text-base text-muted-foreground/80 leading-relaxed px-6 max-w-lg mx-auto mt-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {t('insider.termsNotice')}{' '}
          <Link to="/terms-and-conditions" className="underline hover:text-foreground transition-colors" style={{ touchAction: 'manipulation' }}>
            {t('insider.termsLink')}
          </Link>{' '}
          {t('insider.andText')}{' '}
          <Link to="/privacy-policy" className="underline hover:text-foreground transition-colors" style={{ touchAction: 'manipulation' }}>
            {t('insider.privacyLink')}
          </Link>
          {t('insider.unsubscribeNotice')}
        </motion.p>
      </div>
    </section>
  );
};

export default InsiderAccess;