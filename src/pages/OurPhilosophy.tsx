import { motion, useTransform } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useRef } from 'react';
import { useElementScrollProgress } from '@/hooks/useElementScrollProgress';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import philosophyHero from '@/assets/our-philosophy-hero.webp';

const OurPhilosophy = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const scrollYProgress = useElementScrollProgress(heroRef);

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const philosophyParts = [
    {
      lines: [
        { text: "We believe true refinement begins with ", normal: true },
        { text: "restraint", golden: true },
        { text: ".", normal: true },
      ],
      continuation: [
        "Not everything needs to be said.",
        "Not everything needs to be shown.",
      ]
    },
    {
      lines: [
        { text: "Our philosophy is built on ", normal: true },
        { text: "intention", golden: true },
        { text: ":", normal: true },
      ],
      continuation: [
        "where every choice is deliberate,",
        "and every creation serves a purpose.",
      ]
    },
    {
      lines: [
        { text: "We do not rush.", normal: true },
      ],
      continuation: [
        "We do not follow trends.",
        "We allow time, craft, and instinct to guide every decision.",
      ]
    },
    {
      lines: [
        { text: "Oud is not an ingredient to us.", normal: true },
      ],
      continuation: [
        "It is a responsibility.",
        "Handled with respect, studied with patience,",
        "and blended with discipline,",
        "so its depth is revealed, not disguised.",
      ]
    },
    {
      lines: [
        { text: "We believe fragrance should feel ", normal: true },
        { text: "personal", golden: true },
        { text: ", not performative.", normal: true },
      ],
      continuation: [
        "Something that becomes part of who you are,",
        "not something worn to be noticed.",
        "A quiet presence that speaks through balance, confidence, and authenticity.",
      ]
    },
    {
      lines: [
        { text: "Excellence", golden: true },
        { text: " lives in the details.", normal: true },
      ],
      continuation: [
        "In the purity of materials.",
        "In the harmony of composition.",
        "In knowing when to stop.",
      ]
    },
    {
      lines: [
        { text: "We create with ", normal: true },
        { text: "integrity", golden: true },
        { text: ", produce with purpose,", normal: true },
      ],
      continuation: [
        "and release only what we believe in.",
        "No excess. No compromise. No repetition.",
      ]
    },
    {
      lines: [
        { text: "Our philosophy is simple:", normal: true },
      ],
      continuation: [
        "Luxury should feel natural.",
        "Power should feel calm.",
        "And presence should never need explanation.",
      ]
    },
  ];

  return (
    <>
      <Helmet>
        <title>Our Philosophy | SUQA OUD - Luxury Fragrances</title>
        <meta 
          name="description" 
          content="Luxury is not created to impress. It is created to endure. Discover the philosophy behind SUQA OUD luxury perfumery." 
        />
        <link rel="canonical" href="https://suqaoud.com/our-philosophy" />
      </Helmet>

      <Header variant="transparent" />

      <main className="bg-[#E8DFD3]">
        {/* Immersive Hero Section */}
        <section ref={heroRef} className="relative h-screen min-h-[700px] overflow-hidden">
          <motion.div 
            style={{ y: heroY }}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          >
            <img
              src={philosophyHero}
              alt="SUQA OUD Royal Collection inside Arabian tent"
              className="w-full h-[120%] object-cover object-[center_60%] md:object-[center_55%]"
            />
            {/* 3-layer cinematic vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-[#1a1611]" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
            <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.5)]" />
          </motion.div>
          
          <motion.div 
            style={{ opacity: heroOpacity }}
            className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl text-white tracking-[0.15em] mb-10"
              style={{ textShadow: '0 4px 40px rgba(0,0,0,0.6)' }}
            >
              OUR PHILOSOPHY
            </motion.h1>
            
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="w-32 h-px bg-gradient-to-r from-transparent via-[#D3AF54] to-transparent origin-center mb-10"
            />
            
            {/* Hero Quote with golden glow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="relative max-w-2xl"
            >
              {/* Subtle glow background */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(211,175,84,0.15)_0%,_transparent_70%)] blur-xl" />
              
              <div className="relative backdrop-blur-[2px] bg-black/20 rounded-sm px-8 py-6 border border-[#D3AF54]/20">
                <p 
                  className="font-body text-xl md:text-2xl lg:text-3xl text-white/95 italic leading-relaxed tracking-wide"
                  style={{ textShadow: '0 2px 20px rgba(211,175,84,0.3)' }}
                >
                  "Luxury is not created to impress.
                </p>
                <p 
                  className="font-body text-xl md:text-2xl lg:text-3xl text-white/95 italic leading-relaxed tracking-wide mt-2"
                  style={{ textShadow: '0 2px 20px rgba(211,175,84,0.3)' }}
                >
                  It is created to endure."
                </p>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
          >
            <span className="text-white/50 text-xs tracking-[0.3em] uppercase font-body">Scroll</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-14 bg-gradient-to-b from-[#D3AF54]/80 to-transparent"
            />
          </motion.div>
        </section>

        {/* Philosophy Narrative Section */}
        <section className="relative py-32 md:py-48 overflow-hidden bg-gradient-to-b from-[#E8DFD3] via-[#DDD4C6] to-[#E8DFD3]">
          {/* Subtle texture overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} />
          
          {/* Decorative golden line from top */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-[#D3AF54]/70 to-transparent" />
          
          <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
            <div className="max-w-3xl mx-auto space-y-20 md:space-y-28">
              {philosophyParts.map((part, partIndex) => (
                <motion.div
                  key={partIndex}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, delay: partIndex * 0.05, ease: "easeOut" }}
                  className="text-center"
                >
                  {/* Main line with golden highlights */}
                  <p className="font-body text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-4 md:mb-5">
                    {part.lines.map((segment, segIndex) => (
                      <span
                        key={segIndex}
                        className={
                          segment.golden 
                            ? 'text-[#7f4721] font-semibold' 
                            : 'text-[#7f4721]'
                        }
                      >
                        {segment.text}
                      </span>
                    ))}
                  </p>
                  
                  {/* Continuation lines */}
                  {part.continuation.map((line, lineIndex) => (
                    <p
                      key={lineIndex}
                      className="font-body text-xl md:text-2xl lg:text-3xl leading-loose mb-3 md:mb-4 font-medium text-[#8B7355]"
                    >
                      {line}
                    </p>
                  ))}
                  
                  {/* Decorative divider between parts */}
                  {partIndex < philosophyParts.length - 1 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="flex items-center justify-center gap-3 mt-12 md:mt-16"
                    >
                      <div className="w-8 h-px bg-gradient-to-r from-transparent to-[#D3AF54]/40" />
                      <div className="w-1 h-1 rounded-full bg-[#D3AF54]/50" />
                      <div className="w-8 h-px bg-gradient-to-l from-transparent to-[#D3AF54]/40" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Decorative golden line to bottom */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-t from-[#D3AF54]/70 to-transparent" />
        </section>

        {/* Closing Quote Section */}
        <section className="py-36 md:py-52 bg-[#E8DFD3] relative overflow-hidden">
          {/* Radial golden glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(211,175,84,0.12)_0%,_transparent_60%)]" />
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="container mx-auto px-6 md:px-12 text-center relative z-10"
          >
            {/* Large quote mark */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-[#D3AF54]/30 text-8xl md:text-[12rem] font-display leading-none select-none">"</span>
            </motion.div>
            
            {/* Main closing quote */}
            <blockquote className="font-display text-2xl md:text-4xl lg:text-5xl text-[#D3AF54] tracking-wide max-w-4xl mx-auto leading-relaxed -mt-8 md:-mt-16">
              Quiet power. Timeless presence. Pure intention.
            </blockquote>
            
            {/* Decorative divider */}
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex items-center justify-center gap-4 mt-14"
            >
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#D3AF54]/70" />
              <div className="w-2 h-2 rounded-full bg-[#D3AF54]" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#D3AF54]/70" />
            </motion.div>
            
            {/* SUQA OUD logo text */}
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-10 text-[#D3AF54] font-display text-xl md:text-2xl tracking-[0.5em]"
            >
              SUQA OUD
            </motion.p>
          </motion.div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </>
  );
};

export default OurPhilosophy;
