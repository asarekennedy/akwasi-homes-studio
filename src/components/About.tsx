const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
            About the Firm
          </h2>
          <div className="h-1 w-24 bg-accent mb-12" />
          
          <div className="space-y-6 font-inter text-lg text-muted-foreground leading-relaxed">
            <p>
              Akwasi Ankamah is an award-winning architecture firm dedicated to creating 
              exceptional residential spaces that transcend traditional design boundaries. 
              With over two decades of experience, we've established ourselves as leaders 
              in luxury home architecture.
            </p>
            <p>
              Our philosophy centers on the belief that a home should be more than just 
              a structure—it should be a reflection of your aspirations, a sanctuary that 
              nurtures your lifestyle, and a legacy that endures for generations.
            </p>
            <p>
              Every project begins with understanding our clients' unique vision. We blend 
              cutting-edge design principles with timeless aesthetics, ensuring each home 
              we create is both contemporary and enduring. Our attention to detail, commitment 
              to sustainability, and unwavering pursuit of excellence define everything we do.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
