# Lazzat Music - Audio Files

## 📁 How to Upload Your Audio Files

Place your audio files (.mp3 format recommended) in this directory (`/public/music/`).

### Quick Start Guide:

1. **Add your MP3 files here** - Simply drop your audio files into this folder
2. **Update track information** - Edit `src/pages/Index.tsx` to add your track details
3. **Restart development server** - Changes should reflect automatically

## 📋 Expected Files

The website is currently configured to load these tracks:

1. `Lazzat music a world of flavor by usama.mp3` - A World of Flavor
2. `Lazzat music a world of flavor 01 by usama.mp3` - A World of Flavor (Heatwave Mix)
3. `Lazzat music-taste-the-world by usama.mp3` - Taste the World
4. `Lazzat Only Music theam by Usama.mp3` - Only Music Theme
5. `lazzat girl-music-a-world-woven-bright by usama.mp3` - Girl Woven Bright
6. `lazzat-music-a-world-woven-bright 001.mp3` - Woven Bright 001
7. `Lazzat-music-a-taste-beyond-compare by usama.mp3` - Taste Beyond Compare
8. `lazzat-music-a-world-in-every-bite bu usama.mp3` - World in Every Bite

## ➕ Adding New Tracks

### Step 1: Add Audio File
Copy your `.mp3` file to `/public/music/`

Example:
```
/public/music/my-awesome-track.mp3
```

### Step 2: Update Track Configuration
Open `src/pages/Index.tsx` and add your track to the `tracks` array:

```javascript
{
  id: 5, // Increment from last ID
  title: "Your Track Name",
  description: "Your track description",
  src: "/music/my-awesome-track.mp3"
}
```

### Step 3: Add Featured Track Image (Optional)
To display your track in the Featured Tracks section:
1. Add a track image to `/src/assets/` (e.g., `track-4.jpg`)
2. Update `src/components/FeaturedTracks.tsx` to include your track (and publisher info if needed)

## 📝 File Requirements

- **Format**: MP3 (recommended) or other HTML5 audio formats (WAV, OGG)
- **Naming**: Use lowercase with hyphens (e.g., `my-new-track.mp3`)
- **Size**: Keep files reasonably sized for web playback (compressed/optimized)
- **Quality**: 128kbps to 320kbps recommended for web streaming

## 🎵 Best Practices

- Use descriptive file names
- Keep file sizes under 10MB for faster loading
- Test playback after adding new tracks
- Use consistent audio quality across all tracks

## 🔄 Troubleshooting

- If tracks don't play, check the file path in `src/pages/Index.tsx`
- Make sure file names match exactly (case-sensitive)
- Clear browser cache if audio doesn't update
- Check browser console for any error messages

## 📚 Need Help?

Ping the Lazzat Music team or refer back to this README if you run into issues.
