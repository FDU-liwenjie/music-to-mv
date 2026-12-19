# The 30-second launch film

The trailer shows real output from the two native Blender motion-graphics examples. Its product labels are promotional annotations, separate from the wordless music-video artwork.

| Time | What is shown |
| --- | --- |
| 00:00–00:12 | The Red Coat: a handoff, a passing train and a reveal. |
| 00:12–00:18 | Phase Difference: two hands falling out of step. This excerpt plays at twice its example speed. |
| 00:18–00:24 | The same right-hand rotor before and after changing one keyframe time from 6.84s to 8.04s, while keeping its −104° rotation value. |
| 00:24–00:30 | Editable deliverables and the repository address. |

The before/after panels are rendered from two Blender scenes built from the scores. The compositor crops the same right dial in both renders. It does not simulate the keyframe edit by redrawing a hand.

## Reproduce

Install the repository prerequisites, run `npm ci`, then run these commands from the repository root:

```sh
python3 launch/prepare.py
python3 launch/render_all.py
node launch/build.mjs
```

The source plates use Blender's EEVEE renderer, unlit emission materials, 1920 × 1080 pixels and 60 fps. The normal example renderer keeps its own scene settings. Generated source scores, Blender files, native plates and intermediate audio stay under `.cache/launch/`.

The default soundtrack for a reproduction is the original practice instrumental synthesized by `examples/night-train/make_audio.py`. To use a different track you have permission to publish:

```sh
node launch/build.mjs --music /path/to/your-track.wav
```

The published promotional cut uses a separate background track supplied by the project owner. Its raw recording is not included in this repository or in the example projects. It is not offered as a reusable audio asset.

Outputs:

- `gallery/launch-demo.mp4`: 30 seconds, 1080p60, stereo AAC.
- `gallery/launch-poster.jpg`: a clickable README cover.
- `gallery/social-preview.jpg`: a 1280 × 640 repository-sharing image.

To inspect twelve representative frames and regenerate the covers:

```sh
node launch/build.mjs --stills
```

The frames stay under `.cache/launch/`. [English promotion copy](promotion.md) includes a short post, a longer launch post, a video listing and a follow-up test invitation. The copy is a draft; publishing it to social platforms is a separate action.
