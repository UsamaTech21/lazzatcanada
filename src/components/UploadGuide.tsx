import { Upload, Music, FolderOpen, FileAudio } from "lucide-react";

const UploadGuide = () => {
  const steps = [
    {
      icon: FolderOpen,
      title: "Locate the Music Folder",
      description: "Navigate to your project's /public/music/ directory",
      detail: "This folder is where all audio files should be placed for the website to access them."
    },
    {
      icon: FileAudio,
      title: "Prepare Your Audio Files",
      description: "Use MP3 format for best compatibility",
      detail: "Make sure files are named clearly with lowercase letters and hyphens (e.g., my-track-name.mp3)"
    },
    {
      icon: Upload,
      title: "Upload Your Tracks",
      description: "Copy or move your .mp3 files into /public/music/",
      detail: "You can add as many tracks as you want. The website will automatically detect them."
    },
    {
      icon: Music,
      title: "Update Track Information",
      description: "Edit src/pages/Index.tsx to add track details",
      detail: "Add track title, description, and file path to the tracks array in the code."
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-muted/5 to-background" id="upload-guide">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-5xl md:text-6xl font-bold text-gradient-gold mb-4">
            Upload Your Music
          </h2>
          <p className="text-muted-foreground text-lg">
            Follow these simple steps to add your audio files
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div
                key={index}
                className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-500 fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center gold-glow">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl font-bold text-primary">
                        {index + 1}
                      </span>
                      <h3 className="text-xl font-bold text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-2">
                      {step.description}
                    </p>
                    
                    <p className="text-sm text-muted-foreground/80 italic">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Code Example */}
        <div className="mt-12 glass-effect rounded-2xl p-8 fade-in-up">
          <h3 className="text-2xl font-bold text-gradient-gold mb-4">
            Example Track Configuration
          </h3>
          <p className="text-muted-foreground mb-4">
            Add this to the tracks array in <code className="text-primary bg-muted px-2 py-1 rounded">src/pages/Index.tsx</code>:
          </p>
          <pre className="bg-muted/50 rounded-lg p-6 overflow-x-auto text-sm text-foreground">
{`{
  id: 5,
  title: "Your Track Name",
  description: "Your track description",
  src: "/music/your-file-name.mp3"
}`}
          </pre>
        </div>

        {/* File Structure */}
        <div className="mt-8 glass-effect rounded-2xl p-8 fade-in-up">
          <h3 className="text-2xl font-bold text-gradient-gold mb-4">
            Expected File Structure
          </h3>
          <pre className="bg-muted/50 rounded-lg p-6 overflow-x-auto text-sm text-foreground font-mono">
{`project/
└── public/
    └── music/
        ├── lazzat-intro.mp3
        ├── lazzat-lofi-01.mp3
        ├── lazzat-night-vibes.mp3
        ├── lazzat-golden-ember.mp3
        └── your-new-track.mp3  ← Add here`}
          </pre>
        </div>
      </div>
    </section>
  );
};

export default UploadGuide;
