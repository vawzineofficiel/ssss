import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import ourStoryHero from '@/assets/our-story-hero.webp';
import { useIsMobile } from '@/hooks/use-mobile';

const OurStory = () => {
  const { isRTL, t } = useLanguage();
  const isMobile = useIsMobile();

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>{isRTL ? 'قصتنا | سوقا عود' : 'Our Story | SUQA OUD - Luxury Fragrances'}</title>
        <meta name="description" content="Discover the story behind SUQA OUD. Our journey in crafting luxury fragrances." />
        <link rel="canonical" href="https://suqaoud.com/our-story" />
      </Helmet>

      <Header variant="transparent" />

      <main className="bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Hero Section */}
        <section className="relative h-screen w-full overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <motion.img
              src={ourStoryHero}
              alt="SUQA OUD Royal - Desert Luxury with Burj Khalifa"
              className="w-full h-full object-cover"
              style={{
                objectPosition: isMobile ? 'center 35%' : 'center 40%'
              }}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            />
            {/* Gradient Overlay - optimized for golden sunset tones */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/15 to-[#E3D6C6]" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-white tracking-[0.3em] mb-8">
                {t('ourStoryPage.heroTitle')}
              </h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-24 h-[1px] bg-[#C19A6B] mx-auto"
              />
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-[1px] h-12 bg-white/60"
              />
            </motion.div>
          </div>
        </section>

        {/* Main Content Section */}
        <section 
          className="py-20 md:py-32 lg:py-40"
          style={{ backgroundColor: '#E3D6C6' }}
        >
          <div className="max-w-4xl mx-auto px-6 md:px-8 lg:px-12">
            {/* Opening Statement */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="text-center mb-20 md:mb-28 lg:mb-36"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-2xl md:text-3xl lg:text-4xl font-display text-[#1a1611] tracking-wide leading-relaxed mb-4"
              >
                {t('ourStoryPage.opening1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-2xl md:text-3xl lg:text-4xl font-display text-[#1a1611] tracking-wide leading-relaxed italic"
              >
                {t('ourStoryPage.opening2')}
              </motion.p>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-16 h-[1px] bg-[#C19A6B] mx-auto mb-20 md:mb-28"
            />

            {/* Paragraph 1 */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="mb-16 md:mb-24"
            >
              <p className="text-lg md:text-xl lg:text-2xl font-body text-[#1a1611] leading-relaxed tracking-wide text-center">
                {t('ourStoryPage.paragraph1')}
              </p>
            </motion.div>

            {/* Paragraph 2 */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="mb-16 md:mb-24 text-center"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#1a1611] leading-relaxed tracking-wide mb-2"
              >
                {t('ourStoryPage.paragraph2_1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#1a1611] leading-relaxed tracking-wide"
              >
                {t('ourStoryPage.paragraph2_2')}
              </motion.p>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-16 h-[1px] bg-[#C19A6B] mx-auto mb-20 md:mb-28"
            />

            {/* Paragraph 3 - Fragrance is presence */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="mb-16 md:mb-24 text-center"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#1a1611] leading-relaxed tracking-wide mb-4"
              >
                {t('ourStoryPage.paragraph3_1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-xl md:text-2xl lg:text-3xl font-display text-[#1a1611] leading-relaxed tracking-wider mb-4 italic"
              >
                {t('ourStoryPage.paragraph3_2')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#5a4a3a] leading-relaxed tracking-wide"
              >
                {t('ourStoryPage.paragraph3_3')}
              </motion.p>
            </motion.div>

            {/* Paragraph 4 - Intention */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="mb-16 md:mb-24 text-center"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#1a1611] leading-relaxed tracking-wide mb-2"
              >
                {t('ourStoryPage.paragraph4_1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-display text-[#1a1611] leading-relaxed tracking-wider mb-2 italic"
              >
                {t('ourStoryPage.paragraph4_2')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#5a4a3a] leading-relaxed tracking-wide"
              >
                {t('ourStoryPage.paragraph4_3')}
              </motion.p>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-16 h-[1px] bg-[#C19A6B] mx-auto mb-20 md:mb-28"
            />

            {/* Paragraph 5 - Oud Identity */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="mb-16 md:mb-24 text-center"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-xl md:text-2xl lg:text-3xl font-display text-[#1a1611] leading-relaxed tracking-wider mb-4"
              >
                {t('ourStoryPage.paragraph5_1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#5a4a3a] leading-relaxed tracking-wide mb-2"
              >
                {t('ourStoryPage.paragraph5_2')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#5a4a3a] leading-relaxed tracking-wide"
              >
                {t('ourStoryPage.paragraph5_3')}
              </motion.p>
            </motion.div>

            {/* Paragraph 6 - Part of you */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="mb-16 md:mb-24 text-center"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#1a1611] leading-relaxed tracking-wide mb-2"
              >
                {t('ourStoryPage.paragraph6_1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#1a1611] leading-relaxed tracking-wide mb-2"
              >
                {t('ourStoryPage.paragraph6_2')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#5a4a3a] leading-relaxed tracking-wide"
              >
                {t('ourStoryPage.paragraph6_3')}
              </motion.p>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-16 h-[1px] bg-[#C19A6B] mx-auto mb-20 md:mb-28"
            />

            {/* Paragraph 7 - Not for everyone */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="mb-20 md:mb-32 text-center"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-xl md:text-2xl lg:text-3xl font-display text-[#1a1611] leading-relaxed tracking-wider mb-4 italic"
              >
                {t('ourStoryPage.paragraph7_1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#5a4a3a] leading-relaxed tracking-wide mb-2"
              >
                {t('ourStoryPage.paragraph7_2')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl lg:text-2xl font-body text-[#5a4a3a] leading-relaxed tracking-wide"
              >
                {t('ourStoryPage.paragraph7_3')}
              </motion.p>
            </motion.div>

            {/* Closing Statement */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="text-center mb-20 md:mb-32"
            >
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-2xl md:text-3xl lg:text-4xl font-display text-[#1a1611] tracking-wider leading-relaxed mb-2"
              >
                {t('ourStoryPage.closing1')}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                transition={{ duration: 0.8 }}
                className="text-2xl md:text-3xl lg:text-4xl font-display text-[#1a1611] tracking-wider leading-relaxed italic"
              >
                {t('ourStoryPage.closing2')}
              </motion.p>
            </motion.div>

            {/* Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-32 h-[2px] bg-[#C19A6B] mx-auto mb-16 md:mb-24"
            />

            {/* Final Tagline */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center mb-16 md:mb-20"
            >
              <p className="text-xl md:text-2xl lg:text-3xl font-display text-[#1a1611] tracking-[0.2em] md:tracking-[0.25em] leading-relaxed uppercase">
                {t('ourStoryPage.tagline')}
              </p>
            </motion.div>

          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
};

export default OurStory;
