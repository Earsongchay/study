# Zero-Budget HTML Tutorial Video Production

This guide explains how to produce the [30-minute HTML lesson](README.md) with polished HTML-based visuals without paying for software, templates, stock assets, or recording equipment.

## Short answer

Yes, it is possible with a **$0 budget**.

Use:

- existing computer;
- headset microphone or phone microphone;
- HTML and CSS for visual explanations;
- OBS Studio for screen recording;
- Kdenlive for video editing;
- Audacity for optional audio cleanup;
- YouTube's built-in thumbnail and publishing tools.

Money is not the main requirement. The real cost is approximately **8–12 hours of work** for the first polished 30-minute video.

## Recommended free tool stack

| Job | Free tool | Why |
|---|---|---|
| Record editor, browser, and microphone | OBS Studio | Free, open source, and available on Windows, macOS, and Linux |
| Edit the final video | Kdenlive | Free and open source; supports multiple tracks, titles, effects, and subtitles |
| Clean voice audio | Audacity | Free and open source audio recorder/editor |
| Generate visual explanations | Plain HTML and CSS | Already available; no account, watermark, or subscription |
| Render advanced React visuals later | Remotion | Optional; currently free for eligible individuals and teams of up to three people |
| Code editor | VS Code or existing editor | Use the editor already installed |
| Thumbnail | HTML screenshot, GIMP, or Kdenlive title | Avoid paid templates for the first video |

For the first video, **do not begin with Remotion**. Plain HTML/CSS plus OBS is easier and sufficient. Consider Remotion only after publishing the first video.

## How HTML visuals become video

HTML does not become a video by itself. Use one of these methods:

### Method 1 — Browser recording: recommended for the first video

```text
HTML/CSS visual
      ↓
Open full-screen in Chrome
      ↓
Record the browser with OBS
      ↓
Trim and place the clip in Kdenlive
```

Advantages:

- simplest setup;
- no rendering framework;
- easy to change text and colors;
- suitable for static cards and CSS animations.

Limitations:

- animations must be triggered or replayed manually;
- timing is less precise than programmatic video rendering.

### Method 2 — Remotion: optional later

```text
React components
      ↓
Remotion timeline and animation
      ↓
Render an MP4
      ↓
Import into Kdenlive
```

Advantages:

- frame-accurate animation;
- reusable components;
- consistent timing across multiple videos.

Limitations:

- more setup and learning;
- unnecessary for a first 30-minute tutorial;
- licensing eligibility should be checked again if the creator or team grows.

## Visual style to copy—not branding

Learn from the reference video's principles:

- explain one idea per visual;
- use large typography;
- replace long verbal explanations with simple diagrams;
- alternate between code and visual explanations;
- animate only the element currently being discussed;
- keep transitions short;
- use a consistent visual system.

Do not copy another creator's exact colors, logo, intro, music, wording, illustrations, or distinctive animation sequence. Build a recognizable personal style.

## Simple design system

Use the same values for every generated visual:

```css
:root {
  --background: #0b1020;
  --surface: #151c32;
  --text: #f8fafc;
  --muted: #94a3b8;
  --primary: #60a5fa;
  --html: #f97316;
  --success: #34d399;
  --radius: 24px;
}
```

Recommended rules:

- canvas: `1920 × 1080`;
- video frame rate: 30 fps;
- heading: 64–80 px;
- body text: 36–44 px;
- code text: 36–42 px;
- safe margin: at least 100 px from every edge;
- one primary color plus the orange HTML accent;
- no more than three cards visible at once;
- animations normally last 300–600 ms.

Use a system font or a freely licensed font. Inter and JetBrains Mono are suitable choices, but the system fonts already installed are enough.

## Five visuals for the 30-minute lesson

Do not build eight or ten animations for the first video. Build only these five:

| Time | Visual | Duration in final video |
|---|---|---:|
| 00:00 | Title plus completed profile preview | 10–15 seconds |
| 01:30 | HTML, CSS, and JavaScript comparison cards | 20–30 seconds |
| 02:30 | Opening tag, content, and closing tag anatomy | 20–30 seconds |
| 06:00 | `html → head + body` document tree | 20–30 seconds |
| 18:00 | `header`, `main`, `section`, and `footer` page map | 30–45 seconds |
| 27:30 | Three-item viewer challenge | 15–20 seconds |

The rest should be a real editor and browser demonstration. Viewers are learning HTML, so they must see actual HTML being written.

Recommended balance:

```text
70% editor and browser
20% generated HTML visuals
10% title, transitions, and recap
```

## Build a reusable visual page

Create one local `visuals.html` file containing multiple full-screen scenes. Show only one scene at a time with a class or URL hash.

Example structure:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>HTML Video Visuals</title>
    <link rel="stylesheet" href="visuals.css">
  </head>

  <body>
    <section class="scene scene--active" id="html-css-js">
      <article class="card card--html">
        <h1>HTML</h1>
        <p>Structure and meaning</p>
      </article>

      <article class="card">
        <h1>CSS</h1>
        <p>Appearance</p>
      </article>

      <article class="card">
        <h1>JavaScript</h1>
        <p>Behaviour</p>
      </article>
    </section>
  </body>
</html>
```

Example styling:

```css
* {
  box-sizing: border-box;
}

body {
  width: 1920px;
  height: 1080px;
  margin: 0;
  overflow: hidden;
  color: var(--text);
  background: var(--background);
  font-family: Arial, sans-serif;
}

.scene {
  width: 100%;
  height: 100%;
  display: none;
  place-content: center;
  grid-template-columns: repeat(3, 420px);
  gap: 48px;
  padding: 100px;
}

.scene--active {
  display: grid;
}

.card {
  padding: 56px;
  border: 1px solid #334155;
  border-radius: var(--radius);
  background: var(--surface);
  animation: enter 500ms ease-out both;
}

.card--html {
  border-color: var(--html);
}

@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.97);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
```

The generated visual can be opened locally; it does not need hosting or a domain.

## OBS recording settings

Use these as a safe starting point:

| Setting | Value |
|---|---|
| Base canvas | `1920 × 1080` |
| Output resolution | `1920 × 1080` |
| Frame rate | `30 fps` |
| Recording format | `MKV` |
| Encoder | Hardware encoder if available; otherwise software encoder |
| Audio sample rate | `48 kHz` |

Why MKV: if OBS or the computer crashes, an MKV recording is less likely to become completely unusable. OBS can remux it to MP4 after recording.

Create three OBS scenes:

1. `Code` — VS Code plus browser;
2. `Visual` — full-screen browser displaying `visuals.html`;
3. `Intro` — completed webpage or title card.

Record short sections separately instead of attempting one perfect 30-minute take.

## Free audio setup

An inexpensive headset placed close to the mouth usually sounds clearer than an expensive microphone placed far away.

Use this setup:

- record in the quietest room available;
- close windows, turn off fans temporarily, and silence notifications;
- place the microphone approximately 10–15 cm from the mouth;
- keep it slightly beside the mouth to reduce breathing sounds;
- hang a blanket nearby if the room has strong echo;
- record a 30-second test and listen with headphones;
- keep the recording level below clipping.

Audacity is optional. Use it only for light noise reduction, volume adjustment, and removing obvious mistakes. Aggressive noise reduction can make the voice sound robotic.

## Kdenlive editing plan

Create a `1920 × 1080`, 30 fps project with these tracks:

```text
V3  Titles and small labels
V2  HTML visual clips and zoomed code
V1  Main screen recording
A2  Optional quiet music
A1  Voice recording
```

Editing order:

1. Place and clean the voice track.
2. Add the editor/browser recordings.
3. Insert the five generated visual clips.
4. Remove long pauses and mistakes.
5. Add subtle zooms only when code is difficult to read.
6. Add short technical labels such as `opening tag` or `attribute`.
7. Add captions after the structure is final.
8. Export and watch the entire video once.

Do not use a transition between every cut. Normal cuts, short fades, and simple movement are enough.

## Music and sound

Music is optional. Clear speech is more important.

For the first video:

- use no music during dense code explanations; or
- keep music quiet enough that every word remains clear;
- use only music and sound effects with a license that permits YouTube use;
- save proof of the asset's license;
- avoid copying the reference video's music.

The safest zero-budget option is to publish without background music.

## Thumbnail without paid software

Reuse the HTML visual system:

```text
HTML
IN 30 MINUTES

[small preview of the finished profile]
```

Requirements:

- very large text;
- maximum five or six words;
- strong contrast;
- one clear result;
- readable when displayed at phone size;
- export at `1280 × 720`.

Open the thumbnail HTML in the browser, take a clean screenshot, and crop it to the correct size. A face is optional.

## Zero-budget production schedule

| Work | Time |
|---|---:|
| Prepare and test OBS/Kdenlive | 1 hour |
| Create the reusable visual style | 1.5 hours |
| Build five HTML visual scenes | 2 hours |
| Record voice | 45 minutes |
| Record editor and browser | 1–1.5 hours |
| Edit and synchronize | 3–4 hours |
| Thumbnail, export, and final review | 1 hour |
| **First video total** | **10–12 hours** |

After templates and OBS scenes exist, the next video should require approximately **6–8 hours**.

## Minimum version if time is limited

Do this first:

- one animated title;
- HTML/CSS/JavaScript comparison;
- semantic layout diagram;
- editor and browser recording;
- clean voice;
- simple cuts;
- one readable thumbnail.

This version can be produced in approximately **6–8 hours** and will still look professional.

## Quality priorities

When time is limited, prioritize in this order:

1. understandable explanation;
2. clear voice;
3. readable code;
4. correct lesson structure;
5. clean cuts;
6. generated visuals;
7. music and decorative effects.

A simple video with excellent teaching is stronger than a beautiful video that confuses beginners.

## Final checklist

- [ ] Video stays at or below 30 minutes.
- [ ] Code is readable on a phone-sized screen.
- [ ] Voice is louder and clearer than any music.
- [ ] HTML visuals use the same colors and typography.
- [ ] Visuals explain concepts instead of being decoration.
- [ ] No paid or unlicensed assets are included.
- [ ] Personal notifications and sensitive data are not visible.
- [ ] The challenge is displayed at the end.
- [ ] The exported video was watched once before upload.

## References

- [OBS Studio](https://obsproject.com/)
- [Kdenlive](https://kdenlive.org/)
- [Audacity](https://www.audacityteam.org/)
- [Remotion license and terms](https://www.remotion.dev/docs/license)

## Review

- Last reviewed: 2026-08-21
- Confidence: learning

