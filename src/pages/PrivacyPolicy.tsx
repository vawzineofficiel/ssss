import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const PrivacyPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | SUQA OUD</title>
        <meta name="description" content="SUQA OUD privacy policy. Learn how we collect, use, and protect your personal information." />
      </Helmet>
      <ScrollToTop />
      <Header />
      
      <main className="bg-[#F0E9E0] min-h-screen pt-36 md:pt-40 pb-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#7f4721] tracking-wide text-center mb-4">
            Privacy Policy
          </h1>
          <p className="text-center text-gold/70 text-base md:text-xl tracking-wide mb-12">
            SUQA OUD Privacy Information
          </p>
          
          <div className="space-y-10 text-gold/90">
            {/* Information We Collect */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-[#7f4721] mb-4 tracking-wide">
                Information We Collect
              </h2>
              <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  We collect information to provide you with the best luxury fragrance experience:
                </p>
                <ul className="list-disc list-inside marker:text-gold/50 space-y-3 text-lg md:text-xl leading-relaxed">
                  <li>Personal information (name, email address, phone number)</li>
                  <li>Shipping and billing addresses</li>
                  <li>Order history and payment information</li>
                  <li>Communication preferences</li>
                  <li>Browsing data and cookies</li>
                </ul>
              </div>
            </section>
            
            {/* How We Use Your Information */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-[#7f4721] mb-4 tracking-wide">
                How We Use Your Information
              </h2>
              <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  Your information helps us serve you better:
                </p>
                <ul className="list-disc list-inside marker:text-gold/50 space-y-3 text-lg md:text-xl leading-relaxed">
                  <li>Processing and fulfilling your orders</li>
                  <li>Communicating about your orders and deliveries</li>
                  <li>Providing customer support and assistance</li>
                  <li>Sending promotional offers and updates (with your consent)</li>
                  <li>Improving our products and services</li>
                  <li>Personalizing your shopping experience</li>
                </ul>
              </div>
            </section>
            
            {/* Information Sharing */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-[#7f4721] mb-4 tracking-wide">
                Information Sharing
              </h2>
              <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  We respect your privacy and only share information when necessary:
                </p>
                <ul className="list-disc list-inside marker:text-gold/50 space-y-3 text-lg md:text-xl leading-relaxed">
                  <li>We never sell your personal information to third parties</li>
                  <li>We share with shipping partners to deliver your orders</li>
                  <li>We share with payment processors for secure transactions</li>
                  <li>We may share when required by law or legal processes</li>
                </ul>
              </div>
            </section>
            
            {/* Data Security */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-[#7f4721] mb-4 tracking-wide">
                Data Security
              </h2>
              <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  We take the protection of your data seriously:
                </p>
                <ul className="list-disc list-inside marker:text-gold/50 space-y-3 text-lg md:text-xl leading-relaxed">
                  <li>SSL encryption for all data transmission</li>
                  <li>Secure payment processing with industry-standard protocols</li>
                  <li>Regular security audits and updates</li>
                  <li>Limited access to personal information by authorized personnel only</li>
                </ul>
              </div>
            </section>
            
            {/* Cookies */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-[#7f4721] mb-4 tracking-wide">
                Cookies & Tracking
              </h2>
              <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  We use cookies to enhance your experience:
                </p>
                <ul className="list-disc list-inside marker:text-gold/50 space-y-3 text-lg md:text-xl leading-relaxed">
                  <li>Essential cookies for website functionality</li>
                  <li>Analytics cookies to understand how you use our site</li>
                  <li>Marketing cookies to show relevant advertisements</li>
                  <li>You can manage cookie preferences in your browser settings</li>
                </ul>
              </div>
            </section>
            
            {/* Your Rights */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-[#7f4721] mb-4 tracking-wide">
                Your Rights
              </h2>
              <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  You have the following rights regarding your personal data:
                </p>
                <ul className="list-disc list-inside marker:text-gold/50 space-y-3 text-lg md:text-xl leading-relaxed">
                  <li>Access: Request a copy of your personal data</li>
                  <li>Correction: Request correction of inaccurate information</li>
                  <li>Deletion: Request deletion of your personal data</li>
                  <li>Opt-out: Unsubscribe from marketing communications</li>
                  <li>Portability: Request transfer of your data</li>
                </ul>
              </div>
            </section>
            
            {/* Contact Us */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-[#7f4721] mb-4 tracking-wide">
                Contact Us
              </h2>
              <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                <p className="text-lg md:text-xl leading-relaxed mb-4">
                  For any privacy-related questions or requests, please contact us:
                </p>
                <p className="text-lg md:text-xl leading-relaxed">
                  Email:{' '}
                  <a 
                    href="mailto:info@suqaoud.com" 
                    className="text-gold hover:text-gold/80 underline transition-colors"
                  >
                    info@suqaoud.com
                  </a>
                </p>
              </div>
            </section>
            
            {/* Policy Updates */}
            <p className="text-base md:text-xl text-gold/70 italic text-center pt-6">
              This privacy policy may be updated periodically. We encourage you to review it regularly for any changes.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

export default PrivacyPolicy;
