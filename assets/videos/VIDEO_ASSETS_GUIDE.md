# Video Assets Guide

This directory should contain all video files for the timeline page experience.

## Required Video Files

### Section 1: Morning Wake-Up (6:00 AM)
**Files:**
- `morning-wakeup.mp4`
- `morning-wakeup.webm`
- `morning-poster.jpg` (optional)

**Content:**
Person waking up naturally, stretching in bed with warm morning sunlight filtering through windows. Peaceful, energizing atmosphere.

**Mood:** Refreshed, optimistic, gentle awakening

---

### Section 2: Midday Movement (12:00 PM)
**Files:**
- `midday-movement.mp4`
- `midday-movement.webm`
- `midday-poster.jpg` (optional)

**Content:**
Person walking outdoors or doing light activity. Natural movement, casual pace. Could be walking in a park, taking stairs, or gentle outdoor exercise.

**Mood:** Active, natural, energetic

---

### Section 3: Afternoon Balance (3:00 PM)
**Files:**
- `afternoon-balance.mp4`
- `afternoon-balance.webm`
- `afternoon-poster.jpg` (optional)

**Content:**
Person in a calm moment - desk break, deep breathing exercise, looking peaceful. Could be at a window, doing breathing exercises, or mindful pause.

**Mood:** Calm, balanced, centered

---

### Section 4: Evening Recovery (6:00 PM)
**Files:**
- `evening-recovery.mp4`
- `evening-recovery.webm`
- `evening-poster.jpg` (optional)

**Content:**
Person winding down with gentle yoga, reading, or relaxing at home. Warm interior lighting, cozy environment.

**Mood:** Restorative, peaceful, intentional recovery

---

### Section 5: Night Sleep (10:00 PM)
**Files:**
- `night-sleep.mp4`
- `night-sleep.webm`
- `night-poster.jpg` (optional)

**Content:**
Peaceful bedroom scene, person sleeping comfortably. Soft dim lighting, serene atmosphere. Can show person already asleep or preparing for bed.

**Mood:** Tranquil, restful, serene

---

## Technical Specifications

### Video Format Requirements

**MP4 (Primary):**
- Codec: H.264
- Resolution: 1920x1080 (minimum)
- Aspect Ratio: 16:9
- Bitrate: 1500-2500 kbps
- Frame Rate: 24-30 fps
- Duration: 10-20 seconds
- Audio: None (muted)

**WebM (Fallback):**
- Codec: VP9
- Same specs as MP4
- Provides better compression for some browsers

**Poster Images:**
- Format: JPEG
- Resolution: 1920x1080
- Quality: 80-85%
- File size: < 200KB

### Optimization Tips

#### Using FFmpeg (Command Line)

**Convert to optimized MP4:**
```bash
ffmpeg -i input.mp4 \
  -vcodec h264 \
  -b:v 1500k \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -an \
  -movflags +faststart \
  output.mp4
```

**Convert to WebM:**
```bash
ffmpeg -i input.mp4 \
  -c:v libvpx-vp9 \
  -b:v 1500k \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -an \
  output.webm
```

**Extract poster frame:**
```bash
ffmpeg -i input.mp4 -ss 00:00:02 -vframes 1 -q:v 2 poster.jpg
```

#### Using HandBrake (GUI)

1. Open video in HandBrake
2. Set preset to "Web > Gmail Large 3 Minutes 720p30"
3. Change dimensions to 1920x1080
4. Video tab: Set bitrate to 1500 kbps
5. Audio tab: Remove all audio tracks
6. Click "Start Encode"

#### Using Online Tools

**CloudConvert** (https://cloudconvert.com/)
- Upload video
- Select MP4 or WebM output
- Set quality to "Medium" or custom 1500 kbps
- Set resolution to 1920x1080
- Download optimized file

**Ezgif Video Optimizer** (https://ezgif.com/optimize-video)
- Upload video
- Select compression level
- Download result

### File Size Guidelines

**Target Sizes:**
- MP4: 1.5 - 3 MB per video
- WebM: 1 - 2.5 MB per video (better compression)
- Poster: < 200 KB

**Total bandwidth:**
- 5 videos × 2 formats × 2.5 MB = ~25 MB
- With lazy loading, users typically load 2-3 videos

### Stock Video Sources (If Needed)

**Free Stock Video:**
- Pexels Videos (https://www.pexels.com/videos/)
- Pixabay Videos (https://pixabay.com/videos/)
- Videvo (https://www.videvo.net/)
- Coverr (https://coverr.co/)

**Premium Stock Video:**
- Artgrid (https://artgrid.io/)
- Storyblocks (https://www.storyblocks.com/)
- Adobe Stock (https://stock.adobe.com/)

**Search Keywords:**
- "person waking up morning"
- "walking outside nature"
- "meditation breathing"
- "yoga home evening"
- "sleeping peaceful bedroom"

### Video Content Guidelines

**DO:**
- ✅ Use natural, authentic moments
- ✅ Show diverse subjects when possible
- ✅ Ensure good lighting (warm, natural)
- ✅ Keep movements slow and subtle
- ✅ Film in realistic home/outdoor settings
- ✅ Use 16:9 aspect ratio

**DON'T:**
- ❌ Use overly staged or artificial scenarios
- ❌ Include jarring movements or cuts
- ❌ Use harsh lighting or dark scenes
- ❌ Add music or sound effects
- ❌ Include branding or logos
- ❌ Use vertical (9:16) videos

### Testing Checklist

After adding videos:

- [ ] All videos load without errors
- [ ] Videos autoplay when scrolling into view
- [ ] Videos pause when scrolling out of view
- [ ] File sizes are optimized (< 3MB each)
- [ ] Videos loop seamlessly
- [ ] Aspect ratio is correct (no letterboxing)
- [ ] Quality is sharp on desktop and mobile
- [ ] Page loads in < 3 seconds on 4G connection

### Placeholder Videos (Development)

For testing without final videos, you can use:

**Solid Color Videos:**
Create a 10-second colored video as placeholder:
```bash
ffmpeg -f lavfi -i color=c=blue:s=1920x1080:d=10 -vf "drawtext=text='Morning Wakeup':fontsize=60:fontcolor=white:x=(w-text_w)/2:y=(h-text_h)/2" morning-wakeup.mp4
```

**Sample Videos:**
Download from Pexels and optimize using instructions above.

---

## File Organization

```
assets/videos/
├── morning-wakeup.mp4
├── morning-wakeup.webm
├── morning-poster.jpg
├── midday-movement.mp4
├── midday-movement.webm
├── midday-poster.jpg
├── afternoon-balance.mp4
├── afternoon-balance.webm
├── afternoon-poster.jpg
├── evening-recovery.mp4
├── evening-recovery.webm
├── evening-poster.jpg
├── night-sleep.mp4
├── night-sleep.webm
├── night-poster.jpg
└── VIDEO_ASSETS_GUIDE.md (this file)
```

---

## Troubleshooting

**Video won't play in browser:**
- Ensure codec is H.264 (MP4) or VP9 (WebM)
- Check that `-movflags +faststart` was used for MP4
- Try opening video in VLC to verify it's valid

**Video is too large:**
- Reduce bitrate: `-b:v 1000k` instead of 1500k
- Reduce resolution: `1280x720` instead of 1920x1080
- Shorten duration: 8-10 seconds instead of 15-20

**Video quality is poor:**
- Increase bitrate: `-b:v 2000k` or higher
- Check source video quality
- Ensure resolution matches display size

**Video doesn't loop smoothly:**
- Use `-loop -1` flag in FFmpeg
- Ensure first and last frames are similar
- Trim video to create seamless loop

---

**Need help? Check the main README.md or open an issue!**
