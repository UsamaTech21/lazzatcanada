import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroProps {
  onPlayClick: () => void;
}

const Hero = ({ onPlayClick }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" id="home">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 scale-110"
        style={{ 
          backgroundImage: `url(${heroBg})`,
          transform: 'translateZ(0)',
        }}
      />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/50 to-background" />
      
      {/* Animated Gold Glow Effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] rounded-full bg-primary/20 blur-[150px] animate-gold-glow-pulse" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 fade-in-up">
        <h1 className="luxury-title text-6xl md:text-8xl font-bold mb-6 text-gradient-gold tracking-[0.4em] hover:scale-105 transition-transform duration-500">
          LAZZAT MUSIC
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-light tracking-wide animate-fade-in">
          Crafted Beats for Crafted Flavor.
        </p>
        
        <p className="text-base md:text-lg text-muted-foreground/80 mb-12 italic animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Music that feels like Lazzat.
        </p>

        {/* Enhanced Play Button */}
        <Button
          onClick={onPlayClick}
          size="lg"
          className="group relative bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-12 py-8 text-lg font-semibold shadow-2xl transition-all duration-500 hover:scale-110 gold-glow overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <Play className="mr-3 h-6 w-6 fill-current relative z-10" />
          <span className="relative z-10">Play Featured Track</span>
        </Button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
