import project1 from "@/assets/project-1.jpg";
import project1_2 from "@/assets/project-1-2.jpg";
import project1_3 from "@/assets/project-1-3.jpg";
import project2 from "@/assets/project-2.jpg";
import project2_2 from "@/assets/project-2-2.jpg";
import project2_3 from "@/assets/project-2-3.jpg";
import project3 from "@/assets/project-3.jpg";
import project3_2 from "@/assets/project-3-2.jpg";
import project3_3 from "@/assets/project-3-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project4_2 from "@/assets/project-4-2.jpg";
import project4_3 from "@/assets/project-4-3.jpg";
import project5 from "@/assets/project-5.jpg";
import project5_2 from "@/assets/project-5-2.jpg";
import project5_3 from "@/assets/project-5-3.jpg";
import project6 from "@/assets/project-6.jpg";
import project6_2 from "@/assets/project-6-2.jpg";
import project6_3 from "@/assets/project-6-3.jpg";
import project7 from "@/assets/project-7.jpg";
import project7_2 from "@/assets/project-7-2.jpg";
import project7_3 from "@/assets/project-7-3.jpg";
import project8 from "@/assets/project-8.jpg";
import project8_2 from "@/assets/project-8-2.jpg";
import project8_3 from "@/assets/project-8-3.jpg";
import project9 from "@/assets/project-9.jpg";
import project9_2 from "@/assets/project-9-2.jpg";
import project9_3 from "@/assets/project-9-3.jpg";
import project10 from "@/assets/project-10.jpg";
import project10_2 from "@/assets/project-10-2.jpg";
import project10_3 from "@/assets/project-10-3.jpg";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const projects = [
  {
    id: 1,
    title: "Modern Oasis",
    location: "Beverly Hills, CA",
    images: [project1, project1_2, project1_3],
    description: "A stunning contemporary villa featuring open-plan living and seamless indoor-outdoor integration.",
  },
  {
    id: 2,
    title: "Twilight Residence",
    location: "Aspen, CO",
    images: [project2, project2_2, project2_3],
    description: "Sophisticated mountain retreat combining natural materials with modern luxury and warm ambient lighting.",
  },
  {
    id: 3,
    title: "Coastal Haven",
    location: "Malibu, CA",
    images: [project3, project3_2, project3_3],
    description: "Minimalist beach house with panoramic ocean views and a perfect balance of wood and glass elements.",
  },
  {
    id: 4,
    title: "Manhattan Skyline",
    location: "New York, NY",
    images: [project4, project4_2, project4_3],
    description: "Luxury penthouse with breathtaking city views, featuring floor-to-ceiling glass and sophisticated urban design.",
  },
  {
    id: 5,
    title: "Desert Modernism",
    location: "Scottsdale, AZ",
    images: [project5, project5_2, project5_3],
    description: "Contemporary desert residence blending seamlessly with the natural landscape through earth tones and organic design.",
  },
  {
    id: 6,
    title: "Lakeside Serenity",
    location: "Seattle, WA",
    images: [project6, project6_2, project6_3],
    description: "Pacific Northwest estate with stunning lake views, natural wood finishes, and modern architectural excellence.",
  },
  {
    id: 7,
    title: "Urban Sanctuary",
    location: "Chicago, IL",
    images: [project7, project7_2, project7_3],
    description: "Modern townhouse featuring mixed materials, double-height spaces, and a private rooftop oasis in the heart of the city.",
  },
  {
    id: 8,
    title: "Mediterranean Dream",
    location: "Miami, FL",
    images: [project8, project8_2, project8_3],
    description: "Elegant coastal villa with Mediterranean influences, featuring arched windows, courtyard fountain, and ocean views.",
  },
  {
    id: 9,
    title: "Hill Country Ranch",
    location: "Austin, TX",
    images: [project9, project9_2, project9_3],
    description: "Contemporary farmhouse combining rustic charm with modern amenities, set against the backdrop of rolling hills.",
  },
  {
    id: 10,
    title: "Art House",
    location: "Los Angeles, CA",
    images: [project10, project10_2, project10_3],
    description: "Minimalist concrete and glass masterpiece with museum-quality spaces and dramatic rooftop infinity pool.",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            Featured Projects
          </h2>
          <div className="h-1 w-24 bg-accent mb-6" />
          <p className="font-inter text-lg text-muted-foreground">
            Explore our portfolio of exceptional homes that showcase our commitment to 
            architectural excellence and innovative design.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {projects.map((project) => (
              <CarouselItem key={project.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="group">
                  <Carousel className="mb-4" opts={{ loop: true }}>
                    <CarouselContent>
                      {project.images.map((image, index) => (
                        <CarouselItem key={index}>
                          <div className="relative overflow-hidden rounded-lg aspect-square">
                            <img
                              src={image}
                              alt={`${project.title} - Image ${index + 1}`}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-4" />
                    <CarouselNext className="right-4" />
                  </Carousel>
                  <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="font-inter text-sm text-accent mb-2">
                    {project.location}
                  </p>
                  <p className="font-inter text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-12 hidden md:flex" />
          <CarouselNext className="-right-12 hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default Portfolio;
