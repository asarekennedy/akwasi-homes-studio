import { Compass, PenTool, Home, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Compass,
    title: "Master Planning",
    description: "Comprehensive site analysis and strategic planning to maximize your property's potential.",
  },
  {
    icon: PenTool,
    title: "Architectural Design",
    description: "Custom residential designs that reflect your vision while incorporating innovative solutions.",
  },
  {
    icon: Home,
    title: "Interior Architecture",
    description: "Seamless integration of interior spaces with cohesive design language throughout.",
  },
  {
    icon: Lightbulb,
    title: "Design Consultation",
    description: "Expert guidance on materials, finishes, and sustainable design practices.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services
          </h2>
          <div className="h-1 w-24 bg-accent mb-6 mx-auto" />
          <p className="font-inter text-lg text-muted-foreground">
            From initial concept to final construction, we provide comprehensive architectural 
            services tailored to bring your dream home to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-lg hover:bg-muted/50 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
