import { CheckCircle2 } from "lucide-react";

const features = [
  "Licensed & Insured Professionals",
  "Free Consultations & Estimates",
  "Quality Materials & Workmanship",
  "On-Time Project Completion",
  "Competitive & Transparent Pricing",
  "Customer Satisfaction Guaranteed",
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-navy font-semibold text-sm uppercase tracking-wider">
              About LoDebar Construction
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-6">
              Your Trusted Partner in Home Remodeling
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At LoDebar Construction, we believe every home deserves to reflect the unique style and needs of its owners. With years of experience serving Rolling Meadows and the greater Chicago area, we've built our reputation on quality craftsmanship and exceptional customer service.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Whether you're looking to update your kitchen with a beautiful new backsplash, install custom cabinets, refresh your walls with a professional paint job, or embark on a complete home renovation, our skilled team is here to bring your vision to life.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-navy flex-shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Card */}
          <div className="relative">
            <div className="bg-navy rounded-2xl p-8 md:p-12 text-primary-foreground">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-display font-bold mb-2">500+</div>
                  <div className="text-primary-foreground/80">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-display font-bold mb-2">10+</div>
                  <div className="text-primary-foreground/80">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-display font-bold mb-2">100%</div>
                  <div className="text-primary-foreground/80">Satisfaction Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-display font-bold mb-2">24/7</div>
                  <div className="text-primary-foreground/80">Customer Support</div>
                </div>
              </div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-silver-light rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;