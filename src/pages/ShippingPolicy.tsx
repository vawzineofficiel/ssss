import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const ShippingPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Shipping Policy | SUQA OUD</title>
        <meta name="description" content="SUQA OUD delivery and shipping information. Learn about our international and local UAE shipping times, customs fees, and urgent delivery options." />
      </Helmet>
      
      <ScrollToTop />
      <Header />
      
      <main className="bg-cream min-h-screen pt-36 md:pt-40 pb-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h1 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-gold tracking-wide text-center mb-4">
            Shipping Policy
          </h1>
          
          <p className="text-center text-gold/70 text-sm md:text-base tracking-wide mb-12">
            SUQA OUD Delivery Information
          </p>

          <div className="space-y-10 text-gold/90">
            
            {/* Address & Contact Information */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gold mb-4 tracking-wide">
                Address & Contact Information
              </h2>
              <p className="text-base md:text-lg leading-relaxed">
                Please ensure your full address and correct phone number are provided at checkout to guarantee a smooth and efficient delivery process.
              </p>
            </section>

            {/* Delivery Times */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gold mb-4 tracking-wide">
                Delivery Times
              </h2>
              <div className="space-y-4">
                <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                  <h3 className="font-display font-bold text-lg md:text-xl text-gold mb-2">International Shipping</h3>
                  <p className="text-base md:text-lg text-gold/80 leading-relaxed">Typically takes 7-10 working days after dispatch, depending on the destination.</p>
                </div>
                <div className="bg-cream-light/50 p-5 md:p-6 rounded-lg border border-gold/20">
                  <h3 className="font-display font-bold text-lg md:text-xl text-gold mb-2">Local (UAE) Shipping</h3>
                  <p className="text-base md:text-lg text-gold/80 leading-relaxed">Takes 1-2 days.</p>
                </div>
                <p className="text-sm md:text-base text-gold/70 italic">
                  We are not responsible for unforeseen delays caused by the carrier.
                </p>
              </div>
            </section>

            {/* Additional Charges */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gold mb-4 tracking-wide">
                Additional Charges
              </h2>
              <p className="text-base md:text-lg leading-relaxed">
                For international and GCC orders, purchasing more than one adult product may incur additional delivery charges due to increased weight. You will be contacted regarding any extra fees before shipping.
              </p>
            </section>

            {/* Customs & Import Fees */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gold mb-4 tracking-wide">
                Customs & Import Fees
              </h2>
              <p className="text-base md:text-lg leading-relaxed">
                Please note that any applicable customs or import fees will be your responsibility.
              </p>
            </section>

            {/* Urgent Deliveries */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gold mb-4 tracking-wide">
                Urgent Deliveries
              </h2>
              <p className="text-base md:text-lg leading-relaxed">
                For urgent deliveries, please contact us via WhatsApp.
              </p>
            </section>

            {/* Our Location */}
            <section>
              <h2 className="font-display font-bold text-xl md:text-2xl text-gold mb-4 tracking-wide">
                Our Location
              </h2>
              <p className="text-base md:text-lg leading-relaxed">
                Our main location is in <strong>Dubai, UAE</strong>.
              </p>
            </section>

            {/* Contact */}
            <section className="border-t border-gold/20 pt-10">
              <h2 className="font-display font-bold text-xl md:text-2xl text-gold mb-4 tracking-wide">
                Contact Us
              </h2>
              <p className="text-base md:text-lg leading-relaxed">
                For any questions regarding shipping, please contact us at{" "}
                <a 
                  href="mailto:info@suqaoud.com" 
                  className="text-gold hover:text-gold/80 underline transition-colors"
                >
                  info@suqaoud.com
                </a>
              </p>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ShippingPolicy;
