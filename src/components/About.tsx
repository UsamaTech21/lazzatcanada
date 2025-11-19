const About = () => {
  return (
    <section className="py-20 px-6 bg-muted/10" id="about">
      <div className="max-w-4xl mx-auto text-center fade-in-up">
        <h2 className="text-5xl md:text-6xl font-bold text-gradient-gold mb-8 luxury-title tracking-[0.3em]">
          About Lazzat Music
        </h2>
        
        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            <span className="text-primary font-semibold">Lazzat Music</span> is a curated 
            collection of original tracks inspired by smoke, fire, flavor, and culture.
          </p>
          
          <p>
            These beats are designed to elevate the Lazzat dining experience — and now 
            you can enjoy them anywhere.
          </p>
          
          <p className="italic text-foreground/80">
            From the grill to your headphones, experience the sound of flavor.
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="mt-12 flex items-center justify-center gap-8">
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-primary/50" />
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-primary/50" />
        </div>
      </div>
    </section>
  );
};

export default About;
