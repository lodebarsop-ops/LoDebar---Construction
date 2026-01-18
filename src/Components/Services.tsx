import { ArrowRight } from "lucide-react";
import backsplashImg from "@/assets/service-backsplash.jpg";
import cabinetsImg from "@/assets/service-cabinets.jpg";
import paintingImg from "@/assets/service-painting.jpg";
import remodelingImg from "@/assets/service-remodeling.jpg";

const services = [
  {
    title: "Kitchen Backsplash",
    description: "Transform your kitchen with stunning tile backsplash installations. From classic subway tiles to modern mosaic designs.",
    image: backsplashImg,
  },
  {
    title: "Cabinet Installation",
    description: "Custom cabinet solutions that maximize your space and elevate your kitchen's style and functionality.",
    image: cabinetsImg,
  },
  {
    title: "Interior Painting",
    description: "Professional painting services that bring fresh life to any room with flawless finishes and attention to detail.",
    image: paintingImg,
  },
  {
    title: "Complete Remodeling",
    description: "Full-service home remodeling to create the perfect living space tailored to your vision and lifestyle.",
    image: remodelingImg,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 section-fade">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-navy font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-6">
            Quality Craftsmanship for Every Project
          </h2>
          <p className="text-muted-foreground text-lg">
            From small updates to complete transformations, we bring expertise and dedication to every home improvement project.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-xl bg-card shadow-md hover:shadow-xl transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Content */}
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground mb-3 group-hover:text-navy transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {service.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-navy font-semibold group-hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;