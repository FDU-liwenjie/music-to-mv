# Music to MV

**Make a music video. Keep the edit.**

A Codex skill for turning your recording into a directed music video, with reviewed lyrics, an editable motion score and a native Blender scene. Choose a small story or a visual reading of a phrase, review a short cut, then change the timing, artwork or camera.

[![Watch the 30-second Music to MV demo](gallery/launch-poster.jpg)](gallery/launch-demo.mp4)

**[Watch the 30-second demo](gallery/launch-demo.mp4)** · [Try an example](#try-an-example) · [Install the skill](#install-the-skill) · [Read the workflow](references/first-video.md)

## Two ways to read a song

| Tell a small story | Give a phrase a visible action |
| --- | --- |
| ![Two passengers pass a red coat before a train crosses the frame](gallery/mg-rain-station.webp) | ![Two clock hands start together, then fall out of step](gallery/mg-out-of-time.webp) |
| **The Red Coat.** Establish the distance, move in for the handoff, then let the passing train reveal what changed. [Editable example](examples/mg-rain-station/) | **Phase Difference.** Keep a common reference while two hands separate into different rhythms. [Editable example](examples/mg-out-of-time/) |

These examples use an original instrumental that you can synthesize locally. The previews above loop silently. The trailer includes a real keyframe edit and a before/after render; [see how it was made](launch/README.md).

## What stays editable

| File | What you can change |
| --- | --- |
| `motion.json` | Subjects, shapes, paths, cue boundaries, colors and camera keys, timed in seconds. |
| `scene.blend` | Native geometry, materials, camera and animation curves in Blender. |
| `project.json` | Recording, shot ranges and reviewed lyric cues. |
| MP4 + optional SRT | A finished cut and a subtitle file when the project includes lyrics. |

New projects begin with a geometric study. Direct the subjects, gestures and pacing for your song, then rebuild the scene. You can also refine the `.blend` by hand and save it as a separate variant. [Motion score reference](scripts/MOTION.md)

## Try an example

**Prerequisites:** Git, Node.js 20+, Python 3.10+, Blender 4.5 LTS, FFmpeg and ffprobe. These shell commands work on macOS and Linux. Install Blender on your PATH, in a standard macOS Applications folder, or set `BLENDER_BIN` to its executable.

```sh
git clone https://github.com/FDU-liwenjie/music-to-mv.git
cd music-to-mv
npm ci
python3 examples/night-train/make_audio.py

# Inspect a frame before rendering a short cut.
node render/cli.mjs examples/mg-rain-station/project.json outputs/frame.png --start 4
node render/cli.mjs examples/mg-rain-station/project.json outputs/first-cut.mp4 --duration 4 --width 960 --height 540 --fps 24
```

Open `outputs/frame.png` and `outputs/first-cut.mp4`. To try the other example, replace `mg-rain-station` with `mg-out-of-time`. The supplied scenes run for 12 seconds; render the full example by omitting `--duration`.

## Install the skill

If you already cloned the repository above, move that folder into your personal skills directory. Otherwise:

```sh
mkdir -p ~/.agents/skills
git clone https://github.com/FDU-liwenjie/music-to-mv.git ~/.agents/skills/music-to-mv
cd ~/.agents/skills/music-to-mv
npm ci
```

If your personal skills live under `~/.codex/skills`, use that directory instead. A ZIP download works too: name the extracted folder containing `SKILL.md` as `music-to-mv` and place it in your skills directory.

Open a new Codex chat, attach your recording and try:

> Use $music-to-mv with this recording. Review the timed lyrics first. For one phrase, show me a small story and a direct visual interpretation. Let me watch a short cut with the original audio before we make the full video. Keep the Blender scene editable.

For an instrumental, ask for a wordless sequence. Your own productions keep the recording and lyric language you provide.

## Work one phrase at a time

1. **Review the words and timing.** Import LRC/SRT, supply your lyrics, or use optional local transcription. Correct uncertain lines before directing the picture.
2. **Choose the action.** Describe a subject, a gesture and what changes. A repeated chorus can advance the same action.
3. **Watch a short cut.** Check the sung entrance, the strongest pose and the following rest with the recording.
4. **Revise and export.** Adjust the score, rebuild the scene and render again. Keep hand-edited Blender variants under separate filenames.

The bundled instrumental examples need no paid API. Optional local transcription uses faster-whisper and a downloaded model. [Lyrics and audio tools](tools/README.md) · [Visual direction](references/direction.md) · [Native Blender workflow](references/blender.md)

## Share what you make

[Show a result or report a problem](https://github.com/FDU-liwenjie/music-to-mv/issues/new?template=feedback.yml). A frame, the command you ran and one thing you wanted to change are useful starting points. Share only recordings and assets you have permission to publish.

If this fits your workflow, **Star the repository** to keep it handy. Feedback and reproducible examples help shape the next version.

## Gallery, credits and use

[Earlier pixel, print, watercolor and three-dimensional studies](gallery/README.md) show other treatments. The shot-by-shot review process draws on [Anything2Explainer](https://github.com/Vincentwei1021/anything2explainer); earlier print and watercolor studies also drew on [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar).

Third-party music, fonts, tools and source materials retain their own terms. This repository currently has no project-wide `LICENSE` file; [ask the maintainer](https://github.com/FDU-liwenjie/music-to-mv/issues) about reuse terms. The trailer's supplied soundtrack is separate from the examples' reproducible practice instrumental.
