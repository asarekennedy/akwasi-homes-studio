import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const projects = [
  {
    id: 1,
    title: "Modern Oasis",
    location: "Beverly Hills, CA",
    image: project1,
    description: "A stunning contemporary villa featuring open-plan living and seamless indoor-outdoor integration.",
  },
  {
    id: 2,
    title: "Twilight Residence",
    location: "Aspen, CO",
    image: project2,
    description: "Sophisticated mountain retreat combining natural materials with modern luxury and warm ambient lighting.",
  },
  {
    id: 3,
    title: "Coastal Haven",
    location: "Malibu, CA",
    image: project3,
    description: "Minimalist beach house with panoramic ocean views and a perfect balance of wood and glass elements.",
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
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
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
