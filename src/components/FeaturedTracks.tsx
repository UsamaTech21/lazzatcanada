import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
interface FeaturedTracksProps {
  tracks: FeaturedTrack[];
  onTrackPlay: (trackIndex: number) => void;
}

interface FeaturedTrack {
  id: number;
  title: string;
  publisher: string;
  description: string;
  image: string;
}
const FeaturedTracks = ({ tracks, onTrackPlay }: FeaturedTracksProps) => {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-background to-muted/20" id="tracks">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold text-gradient-gold mb-4 hover:scale-105 transition-transform duration-300">
            Featured Tracks
          </h2>
          <p className="text-muted-foreground text-lg">
            Curated sounds for every moment
          </p>
          
          {/* Decorative Line */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-primary/50" />
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-primary/50" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {tracks.map((track, index) => (
            <div
              key={track.id}
              className="group relative glass-effect rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 cursor-pointer fade-in-up hover:gold-glow"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => onTrackPlay(index)}
            >
              {/* Track Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={track.image}
                  alt={`${track.title} - Lazzat Music track artwork`}
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 transition-all duration-700"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Gold Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100">
                  <Button
                    size="icon"
                    className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 gold-glow shadow-2xl"
                  >
                    <Play className="h-7 w-7 fill-current" />
                  </Button>
                </div>

                {/* Track Number Badge */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground font-bold text-sm gold-glow">
                  {index + 1}
                </div>
              </div>

              {/* Track Info */}
              <div className="p-6 relative">
                <p className="text-sm uppercase tracking-[0.25em] text-primary/80 mb-2">
                  {track.publisher}
                </p>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {track.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {track.description}
                </p>
                
                {/* Hover Line Effect */}
                <div className="absolute bottom-0 left-6 right-6 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTracks;
