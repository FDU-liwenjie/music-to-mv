# Make your first music video

## Start from your recording

```sh
python3 scripts/new_project.py "/path/to/song.wav" "/path/to/my-mv" --mode narrative
```

Choose `--mode lyric-visual` for direct interpretation. The new project includes a starter motion score and an editable Blender scene. The starter finds low-frequency accents in the recording and uses nearby ones to time changes of movement. Once you have the reviewed lyrics, replace the starter shapes with the subjects of the song. Rebuild the scene and render a preview.

```sh
python3 scripts/build_mg.py "/path/to/my-mv/motion.json" --output "/path/to/my-mv/scene.blend"
node render/cli.mjs "/path/to/my-mv/project.json" "/path/to/my-mv/preview.mp4" --start 0 --duration 4
```

**Edit timing in seconds.** `motion.json` holds cues, paths, colors, layer order, camera framing and animation keys. Blender evaluates the curves, fills and moving shapes. `project.json` points to the original recording and stores shot ranges and timed lyrics. FFmpeg encodes the picture and sound. After updating a lyric in the project, render the video again. After changing a shape in the score, rebuild the Blender scene first. You can also edit the .blend directly and render from it. Save hand-edited variants under a new filename before rebuilding from the score. [Motion score reference](../scripts/MOTION.md) · [Native Blender workflow](blender.md)


See the [lyrics tools](../tools/README.md), [direction guide](direction.md) and [Blender workflow](blender.md) for the next decisions.
