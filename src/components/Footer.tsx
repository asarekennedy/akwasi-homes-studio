const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center">
          <h3 className="font-playfair text-2xl font-semibold mb-4">
            Akwasi Ankamah
          </h3>
          <p className="font-inter text-sm text-primary-foreground/80 mb-6">
            Exquisite Residential Architecture
          </p>
          <div className="h-px w-24 bg-accent mx-auto mb-6" />
          <p className="font-inter text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} Akwasi Ankamah Architecture. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
