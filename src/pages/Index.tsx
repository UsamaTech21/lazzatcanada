import { useState } from "react";
import Hero from "@/components/Hero";
import AudioPlayer from "@/components/AudioPlayer";
import FeaturedTracks from "@/components/FeaturedTracks";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import track1 from "@/assets/track-1.jpg";
import track2 from "@/assets/track-2.jpg";
import track3 from "@/assets/track-3.jpg";
import track4 from "@/assets/track-4.jpg";
import coverAbs from "@/assets/lazzat-abs-image-1.jpg";
import coverGirl from "@/assets/lazzat-girl-woven-bright.jpg";
import coverImage2 from "@/assets/lazzat-image-2.jpg";
import coverImage3 from "@/assets/lazzat-image-3.jpg";
import coverWoven from "@/assets/lazzat-woven-bright-001.jpg";

// Live tracks stored in /public/music/
const tracks = [
  {
    id: 1,
    title: "A World of Flavor",
    description: "Signature Lazzat anthem produced by Usama.",
    src: "/music/Lazzat music a world of flavor by usama.mp3",
    publisher: "Usama",
    image: track1,
  },
  {
    id: 2,
    title: "A World of Flavor (Heatwave Mix)",
    description: "Percussive grill-side mix crafted by Usama.",
    src: "/music/Lazzat music a world of flavor 01 by usama.mp3",
    publisher: "Usama",
    image: track2,
  },
  {
    id: 3,
    title: "Taste the World",
    description: "Global fusion groove from Usama for Lazzat.",
    src: "/music/Lazzat music-taste-the-world by usama.mp3",
    publisher: "Usama",
    image: track3,
  },
  {
    id: 4,
    title: "Only Music Theme",
    description: "A cinematic theme tailored exclusively for Lazzat lounges.",
    src: "/music/Lazzat Only Music theam by Usama.mp3",
    publisher: "Usama",
    image: track4,
  },
  {
    id: 5,
    title: "Girl Woven Bright",
    description: "Dreamy textures inspired by woven light and city nights.",
    src: "/music/lazzat girl-music-a-world-woven-bright by usama.mp3",
    publisher: "Usama",
    image: coverGirl,
  },
  {
    id: 6,
    title: "Woven Bright 001",
    description: "An instrumental journey through ember-lit soundscapes.",
    src: "/music/lazzat-music-a-world-woven-bright 001.mp3",
    publisher: "Usama",
    image: coverWoven,
  },
  {
    id: 7,
    title: "Taste Beyond Compare",
    description: "Luxurious pads and rhythms that echo signature dishes.",
    src: "/music/Lazzat-music-a-taste-beyond-compare by usama.mp3",
    publisher: "Usama",
    image: coverImage2,
  },
  {
    id: 8,
    title: "World in Every Bite",
    description: "A globe-trotting beat celebrating flavor in every bite.",
    src: "/music/lazzat-music-a-world-in-every-bite bu usama.mp3",
    publisher: "Usama",
    image: coverImage3,
  },
];

const Index = () => {
  const [autoPlay, setAutoPlay] = useState(false);
  const [selectedTrackIndex, setSelectedTrackIndex] = useState(0);
  const [playRequestId, setPlayRequestId] = useState(0);

  const triggerPlay = () => {
    setAutoPlay(true);
    setPlayRequestId((prev) => prev + 1);
  };

  const handleHeroPlay = () => {
    triggerPlay();
    // Scroll to player
    document.getElementById("player")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleTrackPlay = (trackIndex: number) => {
    setSelectedTrackIndex(trackIndex);
    triggerPlay();
    // Scroll to player
    document.getElementById("player")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero onPlayClick={handleHeroPlay} />
      <AudioPlayer 
        tracks={tracks} 
        autoPlay={autoPlay}
        playRequestId={playRequestId}
        currentTrackIndex={selectedTrackIndex}
        onTrackChange={setSelectedTrackIndex}
      />
      <FeaturedTracks tracks={tracks} onTrackPlay={handleTrackPlay} />
      <About />
      <Footer />
    </div>
  );
};

export default Index;
