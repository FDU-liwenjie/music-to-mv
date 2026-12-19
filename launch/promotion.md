# Music to MV — launch copy

All text below is a draft for the maintainer to publish. No social posts have been sent.

## Short post

I’m building Music to MV: a Codex skill for editable Blender music videos.
Review the lyrics, direct a gesture, change a keyframe, render again.

The 30-second demo shows the result and a real before/after edit.

https://github.com/FDU-liwenjie/music-to-mv

## Longer launch post

**Music to MV: make a music video, keep the edit**

I’ve been working on a Codex skill for making music videos that stay editable in Blender.

The process starts with the recording and reviewed lyrics. For one phrase, you can direct a small story or a visual reading of the words, watch a short cut with the audio, then revise the gesture, timing or camera.

The 30-second demo shows two examples: a red coat passing between passengers, and two clock hands falling out of step. It also shows one real edit: a keyframe moves from 6.84s to 8.04s, then the scene is rebuilt and rendered for comparison.

You keep the MP4, motion.json, project.json and a native scene.blend. The repository includes a locally generated original instrumental and two editable examples, so you can try a short render before bringing your own song.

You’ll need Blender 4.5 LTS, Node.js 20+, Python 3.10+, FFmpeg and ffprobe. The examples need no paid API; optional local transcription uses faster-whisper.

Repository and setup:
https://github.com/FDU-liwenjie/music-to-mv

I’d especially like feedback from people who make lyric videos, music visuals or small narrative clips: which part would you want to direct or change first? If the project fits your workflow, a Star helps others find it too.

Credits: the review workflow draws on Anything2Explainer; earlier print and watercolor studies also drew on Lemo-Opuscar. See the repository for attribution and current reuse terms.

## Video listing

**Title:** I made a music video workflow that stays editable in Blender

**Description:**
Watch two directed motion-graphics examples, then change one keyframe and compare the render. Music to MV is a Codex skill for reviewing lyrics, shaping a phrase into an action and keeping the Blender scene editable.

00:00 A narrative example: The Red Coat
00:12 A lyric-visual example: Phase Difference
00:18 One keyframe, before and after
00:24 Your video and editable project files

Try the supplied examples:
https://github.com/FDU-liwenjie/music-to-mv

The repository's practice instrumental is original and locally reproducible. The promotional trailer uses a separate soundtrack supplied by the project owner. Project-wide reuse terms are not yet specified; see the repository's credits and contact information.

## One-line description

Turn a song into an editable Blender music video. Review the lyrics, direct the motion and refine the cut with a Codex skill.

## Follow-up post: invite one useful test

Can you make the two clock hands fall out of step at a different moment?

The Music to MV example includes motion.json and a native Blender scene. Try moving a keyframe, render a short cut and show the difference. I’m looking for places where the first edit still feels harder than it should.

https://github.com/FDU-liwenjie/music-to-mv
