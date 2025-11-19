import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

interface Track {
  id: number;
  title: string;
  description: string;
  src: string;
  image?: string;
  publisher?: string;
}

interface AudioPlayerProps {
  tracks: Track[];
  autoPlay?: boolean;
  playRequestId?: number;
  onPlayStateChange?: (isPlaying: boolean) => void;
  currentTrackIndex?: number;
  onTrackChange?: (index: number) => void;
}

const AudioPlayer = ({ 
  tracks, 
  autoPlay = false, 
  playRequestId,
  onPlayStateChange,
  currentTrackIndex: externalTrackIndex,
  onTrackChange 
}: AudioPlayerProps) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(externalTrackIndex || 0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }, [autoPlay, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => handleNext();

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  // Sync with external track index
  useEffect(() => {
    if (externalTrackIndex !== undefined && externalTrackIndex !== currentTrackIndex) {
      setCurrentTrackIndex(externalTrackIndex);
    }
  }, [externalTrackIndex]);

  // Respond to explicit play requests (e.g., Featured Tracks click or Hero CTA)
  useEffect(() => {
    if (!audioRef.current || playRequestId === undefined) return;
    const playAudio = async () => {
      try {
        await audioRef.current!.play();
        setIsPlaying(true);
        onPlayStateChange?.(true);
      } catch (error) {
        console.error("Unable to start playback:", error);
      }
    };
    playAudio();
  }, [playRequestId]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      const newPlayState = !isPlaying;
      setIsPlaying(newPlayState);
      onPlayStateChange?.(newPlayState);
    }
  };

  const handlePrevious = () => {
    const newIndex = currentTrackIndex > 0 ? currentTrackIndex - 1 : tracks.length - 1;
    setCurrentTrackIndex(newIndex);
    onTrackChange?.(newIndex);
    setIsPlaying(true);
    onPlayStateChange?.(true);
    setTimeout(() => audioRef.current?.play(), 100);
  };

  const handleNext = () => {
    const newIndex = currentTrackIndex < tracks.length - 1 ? currentTrackIndex + 1 : 0;
    setCurrentTrackIndex(newIndex);
    onTrackChange?.(newIndex);
    setIsPlaying(true);
    onPlayStateChange?.(true);
    setTimeout(() => audioRef.current?.play(), 100);
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <section className="py-20 px-6" id="player">
      <div className="max-w-4xl mx-auto">
        <div className="glass-effect rounded-3xl p-8 md:p-12 border border-border/20">
          {/* Track Info */}
          <div className="mb-8 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            {currentTrack.image && (
              <div className="w-48 h-48 rounded-3xl overflow-hidden border border-primary/30 shadow-2xl">
                <img
                  src={currentTrack.image}
                  alt={`${currentTrack.title} artwork`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              {currentTrack.publisher && (
                <p className="text-sm uppercase tracking-[0.4em] text-primary/70 mb-2">
                  {currentTrack.publisher}
                </p>
              )}
              <h3 className="text-3xl font-bold text-gradient-gold mb-2">
                {currentTrack.title}
              </h3>
              <p className="text-muted-foreground">{currentTrack.description}</p>
            </div>
          </div>

          {/* Waveform Visual (Decorative) */}
          <div className="flex items-center justify-center gap-1 h-20 mb-8">
            {[...Array(40)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  "w-1 bg-primary/30 rounded-full transition-all duration-300",
                  isPlaying && "animate-pulse"
                )}
                style={{
                  height: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={0.1}
              onValueChange={handleSeek}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevious}
              className="hover:text-primary hover:scale-110 transition-all"
            >
              <SkipBack className="h-6 w-6" />
            </Button>

            <Button
              onClick={togglePlay}
              size="icon"
              className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 gold-glow hover:scale-105 transition-all"
            >
              {isPlaying ? (
                <Pause className="h-7 w-7 fill-current" />
              ) : (
                <Play className="h-7 w-7 fill-current" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleNext}
              className="hover:text-primary hover:scale-110 transition-all"
            >
              <SkipForward className="h-6 w-6" />
            </Button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-4 max-w-xs mx-auto">
            <Volume2 className="h-5 w-5 text-muted-foreground" />
            <Slider
              value={[volume]}
              max={100}
              step={1}
              onValueChange={(value) => setVolume(value[0])}
              className="flex-1"
            />
          </div>

          {/* Audio Element */}
          <audio ref={audioRef} src={currentTrack.src} />
        </div>

        {/* Track List */}
        <div className="mt-8 space-y-2">
          {tracks.map((track, index) => (
            <button
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(index);
                onTrackChange?.(index);
                setIsPlaying(true);
                onPlayStateChange?.(true);
                setTimeout(() => audioRef.current?.play(), 100);
              }}
              className={cn(
                "w-full text-left px-6 py-4 rounded-xl transition-all duration-300 hover:bg-muted/50",
                currentTrackIndex === index && "bg-muted/80 gold-glow"
              )}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{track.title}</p>
                  <p className="text-sm text-muted-foreground">{track.description}</p>
                </div>
                {currentTrackIndex === index && isPlaying && (
                  <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 h-4 bg-primary rounded-full animate-pulse"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudioPlayer;
