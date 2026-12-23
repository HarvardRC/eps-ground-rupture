# Local playback for the scarp shapes prototype

This implements the [prototype design](morphology-hld.md) only.

## Media preparation

Run `swift docs/app/prototypes/prepare-scarp-media.swift` on macOS
from the checkout root. Read the original `legacy/DEM website GUI.pptx`
or its identical copy in `legacy/mockup/`. Validate the slide 8 source
files by SHA-256 before writing to the course media directory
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
Keep the optional file picker scoped to its own video in the local version.
Leave the embedded observations and the stage lookup unchanged.

Give the measuring example an independent range input with one-based
frame numbers. Subtract one for the filenames. Provide direct stops at
1, 50 and 99 and adjacent-frame buttons. Transcribe the slip values
directly from the GIF. Its labels read Monoclinal on frame 1 and
Pressure Ridge on frames 2–50, 58, 60, 66, 69 and 88–90. All other frames read
Pressure Ridge Collapse. Link to the still and original GIF. End playback
on frame 99. Pause competing videos and timers on play, selection
changes or document hiding. A failed load offers a retry and leaves
unrelated controls usable. Keep the two stills available after a
movie failure. Advance the frame, caption, slip and controls together
when the requested image loads. Ignore superseded requests. All media
references are local.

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
  with one [shared definition card](#course-glossary). Use native buttons for explanations
  and preserve direct glossary anchors. Keep an opened definition
  inside the viewport. Source credits follow the [reuse record](morphology-pdd.md#sources-for-the-beginner-explanations).

## Second reading

* Keep the original video and stills. For the ridge close-up use
  `975 466 620 298` as the SVG view box for both stills. Only in
  the marked After view extend the left surface at y=624 beneath
  the crest at (1242,604). Remove the guide for playback.
* Group the three bond states separately from the two active
  contact models. In the linear spring illustration double the
  push-back arrows when the compression doubles. For the smooth
  joint rotate the line and possible sliding direction together.
  Use no values from the study in these demonstrations.
* Plot columns 3 and 4 (zero-based) against the row index of the
  selected excerpt. Use separate fixed axes from zero to the
  ceiling of the column maximum in meters. Align the current marker
  with the stage input and mark the first collapse row. Keep
  numbers, dots, shape selection and text on the same row, including
  during reverse stepping. Stop shortcuts use actual row indices.
* Mark the deformation zone on paused frame 50. In original
  2785 × 800 coordinates the centers of the two marks are near
  (900,292) and (1576,334). Draw horizontal width between their x
  coordinates. Keep the full-size link and Figure 5 unchanged.

## Animated profiles

Use `prepare-profiles.py` beside the prototype. Check the digest of
`data/raw/DEM_dataset.csv` in the [release pointer](../../subprojects/webapp/data/pointer.json).
Group by Trial and sort by numeric Slip. For every embedded observation
check stage index, slip, class, height and width. Embed a second JSON
object keyed by trial, in observation order. Store DZW xmin and its y,
Us_x, DZW xmax and its y. Subtract Us_y minus Scarp_Height from both y
values and round to millimeters. Use Scarp_Height as the top elevation.
Require ordered x positions and width agreement to 1 mm.

Use the full excerpt’s x limits and maximum height for both panels.
Draw the measured points and connect them with a schematic curve.
For the step, follow the overhang back from the top to DZW xmin
before continuing to DZW xmax. Show a horizontal bracket between
the two x limits and a vertical line to the lower reference level.
Explain the different horizontal and vertical scales. Keep chart
and playback indices unchanged. With i the selected row and c the
first collapse row, draw min(i,c−1) and max(i,c). Mark the current
side and identify the preview or held stage. Use discrete frames.
At initial load, accept an optional `stage` query parameter that
matches a stage in the selected excerpt. Otherwise keep the first
row. The `#profiles` anchor brings the comparison into view.

Fit the [original sketch](../../subprojects/webapp/src/explore/app.ts)
to each face. For the ramp, scale the cubic and the collapsed
quadratic with its two straight segments from top to right edge.
For the ridge, join the left point to the crest with a shoulder,
then use a straight descent or the original two slopes. For the
step, retain the measured overhang. Illustrate a crumbled base on
the collapse side with a short angular pile between the low points.
Keep the fill and outline on the same path.

## Student questions

Use a visible “Test your knowledge” label with a decorative circled
question mark hidden from assistive technology. Give answer groups
the question as their accessible name and announce feedback through
a status region. Keep labels outside dynamically replaced text.
Apply the marker to both pages, including the three grid questions.
Use native answer disclosures for the frame and Figure 5 exercises.

On a shape change clear the stage answer and set the comparison
shortcut to the later row in the pair below. Use the existing
stage controls to show it and the held earlier row. Answering
pauses playback and leaves both rows in place.

| Shape | Stages | Check |
| --- | --- | --- |
| Ramp | 54 and 100 | Height increases more than width, 2.160 m versus 0.037 m. |
| Ridge | 58 and 59 | The highest point is farther left at 59. Its identity may change. |
| Step | 47 and 48 | Only the right end of the width line shifts horizontally. |

## Measurement practice

Keep the exercise inside `#measure`. In a one-meter square grid
place the start at (2,2), top at (7,3) and foot at (10,0).
Show a vertical height, horizontal span or angle from horizontal
as the reader selects height, width or dip. Provide answer buttons,
text alternatives, repeatable feedback and a route to the next
question. The answers are 3 m, 8 m and 45°. No scoring or storage.

Use the recorded horizontal positions for the ridge at stage 34
in a worked example. Verify that 32.244 − 22.429 = 9.815 m in
the inspected row. Start paused at frame 99 of the independent
animation. Offer the same three choices on that frame. Its points
are near (874,246), (1295,167) and (1604,334) in the original image.
For height extend the lower ground level at y=341. For dip use
the line to the foot and a horizontal through the foot. Keep
frame 50's existing width shortcut. Remove guides on all other
frames and during playback. Preserve the unmarked image links,
the early-slip warning and the provisional scarp dip note.

## DesignSafe media and comparison

Use the [heterogeneous experiments](https://doi.org/10.17603/ds2-gfsj-pp60)
under Simulation Model → Heterogeneous DEM Experiments →
`Heterogeneous_Results_2024-06-09 19-17-11`. Give
`prototypes/prepare-designsafe.sh` three paths in order, one
per source. The script checks SHA-256 before encoding.

| Run | File within the run | Panel |
| --- | --- | --- |
| D10_K_dip20_FS0.25 | video/particles/video.mp4 | A, both comparisons |
| D10_K_dip20_FS0.25 | video/contacts/video.mp4 | B, first comparison |
| D10_K_dip60_FS0.25 | video/particles/video.mp4 | B, second comparison |

Use FFmpeg with libx264 to sample every third frame from each
3840 × 2160 source starting at frame index zero. Keep all three
in index order, crop each to 2688 × 1248 starting at (1056,592)
and rescale to 1120 × 520. Stack vertically in the order above.
Encode 372 frames at 74/3 frames per second with regular keyframes
and front-loaded metadata. Write the selected course clip to
`scarp-shapes-media/designsafe.mp4`. The last sample is source
frame 1113, at 15.041 seconds.

In `prototypes/designsafe.html`, use a single video element
and draw the two chosen regions into separate canvases. Pause
when switching, answering, seeking or leaving. Display seconds
and offer stops at 0, 7.5 and 14.5 seconds. Disable unavailable
controls on media failure, allow retry and retain descriptions,
questions, data and navigation. Use relative links throughout.

### Lesson 2 guides

Keep the same source and crop. Match canvas coordinates in A and B
only for the 20° layers and contacts. Use the existing preview
sample 358 (14.5 s). On this sample place pointers at (590,340)
for the bend, (233,345) for red, (649,159) for purple and (512,294)
for dark blue. Read each magnifier from the source panel at its
own vertical offset. Mark its center. Describe the layer and bond
views in text. Use native buttons for the color key and guide toggle.

Choosing a color pauses both views and seeks to sample 358. During
playback and manual seeks indicate the fixed region near the bend
without a color diagnosis. Clicking either picture or using arrow
keys pauses and matches a position in both crops, without naming a
color. Clear this inspection on playback, seeking or switching.
Preserve the time across mode switches. Hide guidance in the angle
comparison and handle retry without stale callouts.

For the first question use the two answers “All the bonds held”
and “Some bonds broke” in that order, with the second correct.
Explain the unchanged layer colors in A and evidence of breakage
in B. Leave the angle question separate.

### Lesson 2 worked example

Use a local SVG side view of the 20° fault with a horizontal bed
of sediment. Derive the example's end labels from the stage 40
ridge record below. Start at the end. Use a native range from 0
to 100 percent, before and after buttons, and user-initiated
play, pause, resume and replay. Expose the current illustrated
slip in meters on the range. Stop on manual input, leaving the
page, changing movie views or starting the movie. Pause the movie
without seeking on interaction with the drawing. Use no autoplay.

Translate the upper rock, its stripe and endpoint together along
the fault. For a positive distance d in drawing units, use
`(d cos 20°, −d sin 20°)` in screen coordinates. Keep the other
rock and endpoint fixed. Draw the slip segment between the two
ends and a layer of grains lifting into a ridge above. The grain
motion is illustrative. Show the horizontal width bracket only
at the end. Keep the worked example independent of the selector
below it. Explain the scale difference and supply the example
in plain text even when the movie fails.

### Lesson 2 slip comparison

Embed stages 20, 40 and 60 (zero-based, sorted by increasing slip)
for both D10_K trials above. Start at stage 40. Read Slip, DZW,
Scarp_Class, Scarp_Height and the same point fields used for the
[animated profiles](#animated-profiles). Validate against
`data/raw/DEM_dataset.csv` and data-v1. The three slip values are
1.0081, 2.0072 and 3.0108 m. The 20° widths are 21.367, 26.801
and 28.772 m. The 60° widths are 7.902, 10.739 and 11.789 m.

Show a close-up of the two rocks with the same stripe and marks
as the worked example. Tilt the fault up and right at 20° or 60°.
Use the same drawing units per meter of slip for both close-ups.
In separate surface drawings subtract DZW xmin from horizontal
positions and use the same 0–30 m ruler. Use a common exaggerated
vertical scale. Show a bracket from the first disturbance to the
foot, mark those two points with white dots and round each width
to tenths of a meter. Recompute the ratio
from the unrounded pair and provide the original values. Changing
slip never seeks the movie. Keep the default reading in plain HTML.

### Lesson 2 ridge history

Use `#ridge-history` in `designsafe.html`. Draw three schematic SVG
profiles with a consistent baseline, a crest marker on the ridges
and a dashed former face and fallen material in the last sketch.
Leave the drawings fixed when the selected reading changes.

Sort the 20° trial above by numeric Slip. Exclude the unnamed
stage 0. Check against data-v1. Stages 1–5 are Monoclinal. From
6 to 100 the name is Pressure Ridge except at 74, 76 and 98,
where it is Pressure Ridge Collapse. Use the following heights.

| Stages | Scarp_Height in meters, in order |
| --- | --- |
| 73–77 | 2.137, 2.192, 2.210, 2.247, 2.266 |
| 97–99 | 2.818, 2.837, 2.855 |

Use a table with stage, shape and height. Keep all eight rows
available without JavaScript. With scripting, use three native
pressed-state buttons to select a collapse stage, initially 74.
Show just that row and its two neighbors. Report the change from
the preceding height in centimeters to one decimal place in a
status region. Pause playback without seeking. Leave the movie
counts in a closed disclosure by the credits. Load movie metadata
before the initial seek. For stages 1–3 show the label with its
measurement limits. At 74, 76 and 98 report differences in recorded
height without tracking an individual grain. For the dataset counts
ignore the unnamed stage, count distinct labels per trial and repeat
with the “ Collapse” suffix removed (2,956 and 2,196 respectively).

Link to `scarp-shapes.html?shape=ridge&stage=59#profiles`. Resolve
`shape=ridge` before reading the existing stage parameter. Retain
the original `#ridge` movie shortcut and default to Ramp for an
unknown shape. Use `#key` for the color guide, `#measure` for
measurement practice and the plain page URL for the lesson start.

## Course glossary

Load `course-glossary.js` with `defer` on the overview and eight lessons.
Use the keys of existing Lesson 1 buttons for the shared catalog. Each
entry has a title, a short definition, a glossary fragment and spellings.
Group the catalog in a disclosure just after the opening paragraph.
Retain a direct link to the full glossary in the header. Match whole
terms, longest first. Wrap eligible text nodes in place. Preserve
existing controls, navigation, illustrations, labels, credits, technical
identifiers and quiz answers. Observe changes to prose and term keys
without rescanning the page on animation frames.

Use one nonmodal card outside the lesson. Include a named close button,
an entry or related topic link, focus and hover support, and dismissal
on Escape, outside click, page scroll, resizing or trigger replacement.
Allow Tab to reach the card and return focus on explicit dismissal.
Constrain the card to the viewport even with larger text.

## Eight page course

In `docs/app/prototypes`, add `course.html`, `course.css`, `course.js`,
`course-data.js`, `prepare-course.py` and `serve-course.py`. The pages
are `scarp-shapes.html`, `designsafe.html` and `lesson-3.html` through
`lesson-8.html`. Use relative URLs, same-origin local scripts and
styles, no remote dependencies, and no new permissions for the movies.
Use an ordered array of short names, URLs and descriptions in
`course.js`. On each page mark the current destination, offer a
skip link, overview and ordered navigation before credits. Keep a
single keyboard-accessible list in the left margin from 1220 CSS px.
Allow toggling it with an expanded-state button. Below this breakpoint
start closed, expand in flow above the content. Close with Escape.
Do not intercept fragments or change existing control bindings.

For pages 3–8 use `body.lesson[data-lesson]`, `header .wrap` with
`.brand` and `#larger`, and `main.wrap`. Put the lesson number, h1,
intro, interactive sections, question and optional notes in that
order. Use `.panel`, `.controls`, `.small`, `.primary` and `.quiz`.
The shared script creates the quiz marker and handles buttons in
`.quiz` with `data-feedback` and optional `data-correct`, producing
explanations in `.feedback[role=status]`. Keep lesson logic in a
page-local script. Support keyboard and 320 px layouts. Use native
buttons with visible selected states and labeled range inputs.

### Comparing how layers move

Use `course-layers.js` with a `#layers` section on pages 3 and 4.
Place the section before the measured comparison. Render two
original SVG side views per page. Use an equal path length, a fixed
lower block, a moving upper block, a row of highlighted grains and
a break or band of many small shifts. Pair 20° ridge with 50° ramp,
then 70° ramp with 70° step. Provide synchronized before, after,
play and pause controls. Keep the cross sections readable as stills.
Use the local glossary for the second break (backthrust) and the
spread of sliding between grains (distributed shear).

For the seven Lesson 3 records read `HD_HW` and `VD_HW` from the
checked source CSV. Keep these measurements separate from the
ideal 2 m triangle. Explain the changes with the selected shape,
the difference between the peak and the left marker, and the
widths. Give coincident markers a white rim. In Lesson 4 compare
both widths at the selected slip and highlight that the stronger
example can have a lower top. Credit the paper near both activities.

### Reading the Lesson 4 bars

For the three strength pairs read `VD_HW` and `Conversion_Factor`
as `up` and `metersPerPixel`. Check that both agree within each pair.
Verify that the slips round to 1, 2 and 3 m respectively, heights
are distinct and within 0–3 m, and the ramp is wider at each stage.
Select by `data-slip` on the three buttons. Accept `?slip=1`, `2` or
`3` and default to 2. Replace the query value on a selection in
the served page. Preserve other parameters and the fragment.

Scale each bar by height divided by 3 m. Stripe only the portion
above the shorter bar. Label both heights and the profile widths
to three decimals in meters. Use the difference between the recorded
heights in tenths of a centimeter and the ratio of the recorded widths
to one decimal. For the third ramp explain the distance from x0 to xt.
Distinguish the lower reference level from the right width marker.
In an initially closed disclosure, use the same pair for the exact
slip, vertical rock movement, approximate original pixel difference,
height subtraction, width division and trial IDs. Keep the disclosure
open when updating the pair.

Place the width profiles before the bars. Repeat the slip buttons
at the bars and share selection by `data-slip`. Keep focus near
the group used. Use native `details` elements with illustrated
summaries and visible expand and collapse indicators before the quiz.
Give each teaching drawing an accessible description. In the method
show slip up the 70° fault, the vertical rise, a ramp with guides at
the measured landmarks, and an enlargement of the height difference.
Use the lower level at y = 0 as the vertical reference. Round each
height divided by `metersPerPixel` before subtracting to show the
estimated gap in whole squares. Keep the centimeter arithmetic above
independent of that estimate. Mark the overhang in the step close-up.
Draw the initial break to a point 1.25 m vertically above the rock
under 3.75 m of unbroken sediment.

### Teaching data

Build `window.courseData` with arrays keyed as follows. Verify
the source CSV against the release pointer. Sort each trial by
numeric slip. Use zero-based stages with 101 rows per trial.
Each profile has trial, stage, slip, dip, name, shape (Ramp, Ridge
or Step), collapse (boolean), height, width, x0, y0, xt, yt, x1, y1.
Keep the original meter coordinates for x. Subtract Us_y minus
Scarp_Height for relative y. Use DZW for width and Scarp_Height for
height. Accept a 1 mm difference between width and endpoint span.

* `angle` contains D10_K_dip{20,30,40,45,50,60,70}_FS0.25 at 40.
  For lesson 3 start at 20°, compare to the original 20° record
  as the selection changes. Distinguish the ideal vertical and
  horizontal components of slip from height and width.
  In the first drawing translate the upper rock, a distinctive
  stripe and inclusions together by (dx, −dy) times the travel
  fraction. Extend the block past the viewport and keep the lower
  texture fixed. The stripe must line up at zero slip. Preserve
  start, pause, resume, reset and selection of all seven angles.
* `strength` contains pairs M5_F_dip70_FS0.25 and M5_H_dip70_FS0.25
  at 20, 40 and 60. Start at 40. Use equal horizontal scales and
  keep the conceptual bond demonstration separate from the data.
* `collapse` contains before/after pairs for the three Lesson 1
  examples at 54/55, 58/59 and 47/48 in that order. Separate
  the teaching sketch from measured positions. In Lesson 5 qualify
  small changes by image scale and show when the highest point
  changes position between observations.
* Lesson 6 uses an invented ridge 4 m high, 10 m wide, with 4 m
  of horizontal run from crest to toe. Ask for landmarks, show
  the 45° face on equal axes and distinguish it from the buried
  fault. The study's measured slope angles remain provisional.
* `counts` groups the 3,434 stage-40 records by dip. Each item
  has dip, total, shapes (counts including collapse in Ramp, Ridge,
  Step order), and failed (collapse subsets in that order). In
  lesson 7 start at 70°. Show how to read the denominator, subsets,
  other varying inputs and actual slip range of 2.0060–2.0098 m.
* `mystery` is the M5_H_dip20_FS0.25 profile at 40. Lesson 8 keeps
  the label hidden until a choice. Ask about shape, measurement
  and comparison to the stronger example in lesson 4. Give
  feedback for each, then a recap and restart.

Credits name the study and DesignSafe collections, the license and
the example identifiers. The review server binds loopback only.
Allow only the course pages, shared files, existing media and Figure 5,
with byte ranges for media and no directory listings.

## Pages build

Provide a visible review notice, disclaimer and study citation in
the shared course script, including the overview. In the Pages build
add a no-script fallback for the notice and links, and a `noindex`
directive on every course page. Remove only the
optional `details#movie` from the packaged Lesson 1. Exclude the
course from a source archive identified by Git's export substitution.
In that archive only, replace the four paper images in
`figures.md` with links to their sections on the published site.
In a checkout, check the inventory of prepared assets and generated
lesson data against their recorded SHA-256 hashes in the site tests.
The [review inventory](morphology-review.md) identifies review surfaces
and the required evidence. Keep it outside the site.


Register `subprojects/mkdocs/hooks/course.py` before the site checks.
Use MkDocs generated files under `course/` for the overview as
`index.html`, the eight lessons and five shared files named by
`serve-course.py`. Adjust overview links, the source-tree path to
Figure 5 and the required site loader in the built copy. Keep the
standalone pages out of the site navigation and search. Use the
existing publication inventory to check the allowed media.

Package the media table above including the three start posters
and the prepared `designsafe.mp4`. Reject missing, empty or linked
files. Never enumerate and publish the whole prototypes directory.
Include the lesson sources in both Gradle builds and the Pages
workflow path filter. A clean checkout needs no local preparation
scripts to build the course.

See the [implementation plan](morphology-ip.md) for verification.
