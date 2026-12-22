# Local playback for the scarp shapes prototype

This implements the [prototype design](morphology-hld.md) only.

## Media preparation

Run `swift docs/app/prototypes/prepare-scarp-media.swift` on macOS
from the checkout root. Read the original `legacy/DEM website GUI.pptx`
or its identical copy in `legacy/mockup/`. Validate the slide 8 source
files by SHA-256 before writing to the ignored directory
`docs/app/prototypes/scarp-shapes-media/`. Preserve the originals.

| Slide label | Member under `ppt/media/` | Additional files |
| --- | --- | --- |
| Monoclinal Scarp | `media2.mp4` | `media2.png` |
| Pressure Ridge | `media1.mp4` | `media1.png` |
| Simple Scarp | `media3.mp4` | `media3.png` |
| Measurements | `image18.gif` | `frame-0.png` through `frame-98.png` |

Use AVFoundation to take each movie poster at 14.5 seconds and
`mediaN-start.png` from the same movie at 0 seconds. Use
ImageIO to decode all 99 complete, full-size GIF frames with their
original 200 ms interval. These PNGs allow stepping and enlarging a
paused frame offline without browser-specific animated image APIs.

## Interaction

In `prototypes/scarp-shapes.html`, assign the native video, poster,
description, source link and shape pair from the same selection.
Start playback at zero. Each shortcut pauses and seeks in seconds.
Keep the existing optional file picker scoped to its own video.
Leave the embedded observations and the stage lookup unchanged.

Give the measuring example an independent range input with one-based
frame numbers. Subtract one for the filenames. Provide direct stops at
1, 50 and 99 and adjacent-frame buttons. Transcribe the slip values
directly from the GIF. Its labels read Monoclinal on frame 1 and
Pressure Ridge on frames 2–50, 69 and 88–90. All other frames read
Pressure Ridge Collapse. Link to the still and original GIF. End playback
on frame 99. Pause competing videos and timers on play, selection
changes or document hiding. A failed load offers a retry and leaves
unrelated controls usable. All media references are local.

## First-time reader controls

* Use 22 px body text on desktop and 20 px on phones at default
  browser settings. Provide an additional 20 percent increase using
  relative sizes. Let controls wrap and keep the table scrollable.
* Show a magnified portion of the 1920 × 1080 still in the same
  coordinates as its SVG guide. Use the observed flat line at the
  start and a separate polyline for each final preview. Hide both
  layers for the original video. Only the three shape selectors
  change the movie and the pair. Clear feedback on a shape change.
* Associate the ramp with a question about which side rose, the
  ridge with the small rise above the upper ground and the step with
  how abruptly the ground drops. Keep each choice repeatable and
  announce its explanation. Illustrate contact, tension and shear
  with an independent two-particle diagram and a text equivalent.
* Follow [Explorer help behavior](guided-journey-ddd.md#6-downloads-and-supporting-content)
  with one text-only tooltip. Use native buttons for explanations
  and preserve direct glossary anchors. Keep an opened definition
  inside the viewport. Source credits follow the [reuse record](morphology-pdd.md#sources-for-the-beginner-explanations).

See the [implementation plan](morphology-ip.md) for verification.
