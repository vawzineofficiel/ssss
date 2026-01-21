import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import GuidanceCollection from '@/components/GuidanceCollection';
import OutlandsSection from '@/components/OutlandsSection';
import LuxuryBodyLine from '@/components/LuxuryBodyLine';
import SohoFlagshipBoutique from '@/components/SohoFlagshipBoutique';
import PerfectGift from '@/components/PerfectGift';
import FeaturedProductsGrid from '@/components/FeaturedProductsGrid';
import StoreLocatorSection from '@/components/StoreLocatorSection';
import HouseOfSuqaOudSection from '@/components/HouseOfSuqaOudSection';
import HighPerfumeryGallery from '@/components/HighPerfumeryGallery';
import InsiderAccess from '@/components/InsiderAccess';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { Helmet } from 'react-helmet-async';

/**
 * SUQA OUD Homepage
 * 
 * Features the header, hero section, and various collection sections
 * for the SUQA OUD luxury fragrance brand.
 */
const Index = () => {
  return (
    <>
      <Helmet>
        <title>SUQA OUD | Luxury Fragrances | To Be Royal Is To Breathe The Kingdom of Oud</title>
        <meta 
          name="description" 
          content="SUQA OUD - For those who don't follow moments, but define their own. Where luxury is felt inwardly, presence is natural, and value is created, not borrowed." 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://suqaoud.com" />
      </Helmet>
      
      <Header />
      
      <main>
        
        <HeroSection />
        <GuidanceCollection />
        <OutlandsSection />
        <LuxuryBodyLine />
        <SohoFlagshipBoutique />
        <PerfectGift />
        <FeaturedProductsGrid />
        <StoreLocatorSection />
        <HouseOfSuqaOudSection />
        <HighPerfumeryGallery />
        <InsiderAccess />
      </main>
      
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Index;
