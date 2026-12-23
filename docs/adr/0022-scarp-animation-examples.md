# ADR-0022. Which part of a simulation illustrates a scarp shape?

**Accepted for the unlisted 0.4.1 review.** The owner chose a public
review URL with a notice and disclaimer on every page. Wider publication and the selection of a full
library remain proposals. This decision concerns
the [shape lesson](../app/morphology-pdd.md). It leaves the
[shared media inventory](0012-product-data-exports.md) in force.
The published data format stays the same.

## Context

The [research group](../../notes/research-group-questions.md#12-how-complete-must-the-animation-collection-be)
has movies organized by simulation. A lesson is organized by
[scarp type](../../subprojects/mkdocs/docs/glossary.md#scarp-classes).
These are different ways of describing the same material. A simulation
can show several types at different [stages](../../subprojects/mkdocs/docs/glossary.md#model-stage).

In the [first data release](../../subprojects/webapp/data/pointer.json),
478 simulations retain one type, 2,956 show more than one and 22 of
those show all six. For example, in `D10_M_dip60_FS0.5` the recorded
type is Simple at stages 36–47, Simple Collapse at 48–55 and
Monoclinal Collapse at 56–100. Choosing the last label for the whole
movie would hide the very comparison the lesson needs.

## Comparing views in local review

The [DesignSafe exercise](../app/morphology-pdd.md#from-layers-to-movement)
compares images at the same elapsed movie time. The three clips
each have 1,114 frames at 74 frames per second. Prepare the views
together so a pause or a change of view keeps the same frame index.
Use an identical crop to make small changes visible, with a separate
key for each view. Keep the downloaded originals for verification.

The movie files do not establish which frame corresponds to a
particular saved observation. Use the data tables to compare equal
slip. Keep this local exercise separate from the proposed public
examples below, which require a verified match to stages.

**How to point out a contact.** In the [lesson 2 review](../app/morphology-pdd.md#from-layers-to-movement),
match a place in the two views of a single run. A fixed place
can show different grains as they move. Point out specific colors
only on an inspected still. Tiny purple and blue marks mix in the
movie, so magnify the same area in each view and use the original
key to explain the colors. Do not assign a bond state to a whole
patch or infer one from a pixel chosen by a learner.

**How to compare distances.** Replace the two isolated bars with
side views of the surface on a common horizontal scale. Anchor
each at the start of the disturbed ground so readers can compare
widths directly. Show movement on the underground fault separately.
The surface drawings need extra vertical scale for the shapes to be
legible. Drawing the fault on that scale would distort its angle.

**How to introduce slip.** An arrow alone left the reader unsure
what moved. First show a separate teaching drawing with two rocks
and a recognizable stripe crossing the break. Follow the ends of
the stripe to show relative travel. Include the sediment above so
the reader can see how a slide below can bend the surface. Use
the 20° example for the final labels. The drawing illustrates the
motion and has no common distance scale with the measured profiles.
Only the end of this example has a recorded width. Assign no
intermediate measurements, movie times or simulated grain paths
to the illustration.

**How to show the later changes.** Separate the meaning of each
shape name from the measurements at individual stages. The first
three named observations have zero recorded width, and at stage
5 the highest point lies beyond the recorded end of the slope.
Even the later landmarks cannot locate a slump. Use illustrative
side views to show what can give way, and the recorded heights to
show what changed across each set of three observations. A later
ridge label gives no evidence that fallen material moved back.
The [other ridge](#evidence-for-the-first-review) has a different
history. Open that comparison at its first collapse label so the
reader sees the relevant pair immediately.

## Course for local review

The [eight lessons](../app/morphology-pdd.md#eight-lessons-for-review)
need stable destinations for individual activities. Use a local page
per lesson and one list of destinations. Place it in the space used
by the site's left navigation. Let the reader hide it to make room
for two large diagrams. Keep the two established page addresses and
their links into specific examples.

Teach from original diagrams and a checked selection of observations.
This keeps the added lessons usable without downloading more movies.
For controlled comparisons, use matching slip and hold the other
recorded inputs fixed. For a wider survey, count each experiment
once at the same stage. Keep the small difference in slip visible.
Give the last exercise an example the first seven lessons have not
already identified individually. The local data selection is
reproducible from the release and does not change its format.

## Word meanings in the local course

Keep one collection of beginner explanations beside the course.
Each refers to a specific [study glossary](../../subprojects/mkdocs/docs/glossary.md)
entry or a clearly identified related topic. This lets everyday and
scientific names share an explanation even when the study only lists
one name. It also keeps short definitions available offline and lets
readers check a term in a movie or an exercise without operating it.

## Showing slip in Lesson 3

Move the upper block as one piece and leave the lower one in place.
The earlier moving dot showed a distance but the reader could not
see which rock carried it. A stripe across the break provides a
reference like the one in Lesson 2.

## Explaining the shapes in Lessons 3 and 4

Pair original teaching drawings with the separate recorded profiles.
The [study](https://doi.org/10.1177/87552930251346434) explains the
main processes in the discussion of Figures 2, 11 and 12. Its surface
measurements alone cannot reveal each underground break or explain
the exact width of a particular run. Use the same visual conventions
in both comparisons so the reader can follow the change in the layer
when either the angle or the strength changes.

## Comparing the two heights in Lesson 4

Use one fixed height scale for all three observations. The original
side views help readers judge width, but a few centimeters of height
are hard to compare in separate drawings. Rounding to whole centimeters
also hides the difference between the first and last comparisons.
Show tenths of a centimeter for the arithmetic and explain the image
resolution separately. Use a single selection for the drawings, the
bars, the optional calculations and the link so a reader can return
to the same evidence.

Show the surfaces first and repeat the slip choice at the bars.
On a small screen the original choice can be several screens away.
Use small illustrated previews on the closed explanations so
readers can see what each offers without opening all three.
Keep the original image measurements distinct from enlarged
teaching illustrations, especially when showing individual pixels.

## Proposed decision

**Identify the example by its source simulation and the part being
shown.** Keep a record linking the data release, run, illustrated stages,
movie view, checked playback times, still and credit for each example.
The same source movie can supply more than one example. Preserve this
record with the selection work so another reviewer can reproduce the
choice. Keep private folder links out of the public record.

Prefer a pair of observations from one continuous run. For each still
and clip, check the visible shape against the recorded stage and confirm
how the source movie relates to the saved observations. A stage number
does not establish a frame number or a time in seconds. Check each
camera view separately. If the correspondence cannot be established,
keep the candidate out of the lesson and look for another.

The [existing public inventory](../app/ddd.md#37-media-index-p2)
already describes individually credited, approved assets. Under this
proposal, a selected excerpt can remain an ordinary animation in that
inventory. The supporting review record supplies the evidence behind
it. If the owner prefers seeking within full movies instead, revisit
what information the player needs before changing the inventory.

## Alternatives

| Approach | What a learner gains | What must be checked or could go wrong |
| --- | --- | --- |
| Give the entire movie its final label | A continuous view of the experiment with very little preparation. | Earlier stages often have a different label. This works only if the entire illustrated interval has been checked. |
| Select short, reviewed passages by shape, as proposed | A direct comparison a presenter can repeat. The same passage can help explain a result later. | Someone must check the timing and context, preserve the source reference and confirm that the cut is permitted. A short passage can hide later changes. |
| Keep the full movie and mark the relevant moments | A reader can explore what happened earlier and later. | Still needs checked timings. Long movies may be slow to open. Their size and playback behavior have yet to be inspected. |
| Find the movie for each simulation in the reader's results | A researcher can trace an individual run. | Matching a run still leaves the stage question open. Large selections have many runs. This extends the [current illustrative purpose](../app/prd.md#fr-d4-offer-representative-scarp-type-animations). |

## Evidence for the first review

The owner selected four illustrations from the research group's
*DEM website GUI*, slide 8, for the [local review](../app/morphology-pdd.md#current-review).
The three movies use the slide's titles, Monoclinal Scarp, Pressure
Ridge and Simple Scarp. The fourth animation has its own measurement
labels. We can inspect all four, but the slide gives no way to connect
them to the runs below. Keep movie controls separate from the recorded
stages. The slide supplies no verified timing for a collapse label.
The first review kept these files local. The [Pages decision](#serving-the-course-on-github-pages)
below supersedes that restriction for the selected examples.

**Guide for the first-time reader.** For the [revised local
review](../app/morphology-pdd.md#current-review), place a removable
line on two identified stills from each movie. A line drawn on one
frame would point to the wrong place as the ground moves. Keeping the
guide separate also lets a reader try finding the surface unaided and
preserves the original movie and its key. The line is a visual aid.
It supplies no measurements or additional stage labels.

**What can move with a saved stage?** For the [next local
review](../app/morphology-pdd.md#moving-drawings-and-a-measurement-lesson)
replace the fixed symbols with sketches through three points in
the [original data](https://doi.org/10.17603/ds2-gfsj-pp60). The scarp top
and both limits of the disturbed ground are recorded at every stage
in these excerpts. This lets the reader see the area widen or the
top rise. Several outlines could join the same points. Label the
joining curves as illustrative and advance one record at a time.
Smoothing the motion could suggest that the same grain traveled
between successive high points.

**How should the two faces differ?** In the first animated version
one smooth curve made the two ramp faces look alike. Use the
[Explorer’s shape drawings](../../subprojects/webapp/src/explore/app.ts)
as a guide to the bends between measured points, including the
flatter stretch in the slumped ramp. Where the sketch and the
recorded points disagree, keep the points. For example, the top
of the step extends past its base in both parts of this excerpt.
Describe bends and debris as teaching examples. Their position
and size cannot be recovered from these three measurements.

**What can the reader measure?** Use a separate exercise with a
known scale so a reader can count whole meters. The teaching
animation has no verified link to a particular run. Place guides
only on individually inspected frames and use them to identify
landmarks and directions. Keep the study figure intact.

These are **candidates from stage labels only**. The times, visible
shapes, image quality and suitability for teaching await movie review.
The ranges are inclusive. Stage zero is the unclassified starting point.

| Run in data-v1 | Earlier stages and fault slip | Later stages and fault slip |
| --- | --- | --- |
| `D10_Q_dip70_FS0.25` | Monoclinal, 10–54, 0.5045–2.7072 m | Monoclinal Collapse, 55–100, 2.7613–5.0135 m |
| `M5_Q_dip20_FS0.75` | Pressure Ridge, 10–58, 0.5045–2.9099 m | Pressure Ridge Collapse, 59–100, 2.9595–5.0135 m |
| `D10_M_dip60_FS0.5` | Simple, 36–47, 1.8063–2.3604 m | Simple Collapse, 48–55, 2.4099–2.7613 m |

To repeat the comparison, group the released records by simulation and
read them in increasing order of [fault slip](../../subprojects/mkdocs/docs/glossary.md#slip).
Count distinct classified shapes across each complete run for the totals
above. For the shortlist only, set aside observations below
[0.5 m](../app/pdd.md#59-low-slip-caveat-d-4-interim). Look for an
uninterrupted sequence of one type followed immediately by its collapse
variant. Favor the pair with the longest **shorter** stretch, so that
both sides give the reviewer time to examine the shape. Count saved
observations, which may be spaced unevenly in the movie.

For Monoclinal, `D10_M_dip45_FS0.25` ties the first candidate.
The table uses the run that shares the cohesive top layer with the
ridge example. All three are layered experiments. They were selected
for review and do not establish how often collapse occurs or which
input causes a change.

## Serving the course on GitHub Pages

The owner requested [deployment with the companion site](../app/morphology-pdd.md#sharing-the-review).
Keep the selected media with the lessons in version control. The
[group confirmed distribution rights for the per-model collection](../../notes/research-group-questions.md#12-how-complete-must-the-animation-collection-be).
The record mentions a measurement animation without naming the
individual slide 8 files. Ask for explicit confirmation of the
slide clips, GIF and derived stills, and their reuse terms.
The four movies, measurement animation and stills total about 90 MB.
This makes builds reproducible without fetching from private folders
or installing media tools on the build machine. It also increases
checkout size. Limit the deployment to named lesson files. Keep
original presentations, unrelated prototypes and private links out.
Exclude the research media from source release archives like the
paper's figures. The direct review link is public but unlisted.
Apply the [review notice precedent](0017-unadvertised-prototype-before-public-release.md)
on all nine pages and keep the [review inventory](../app/morphology-review.md)
separate from the Explorer's approval record.

Hosting files elsewhere would reduce checkout size but require
stable public URLs and a second publication process. Regenerating
the stills during deployment would require the media tools and
access to original materials. For this limited set, check the
prepared files against a recorded inventory. Omit the course
from media-free source archives while retaining strict checks
for missing assets in a checkout. Use links to the published paper
figures in a source archive, which also omits those image files.

## Consequences and outstanding choices

Once the corresponding movies are identified, check **Simple** first.
Its collapse label lasts
only eight saved observations before the type changes again. If the
change is unclear, prefer two well identified stills from separate runs
over a misleading sequence. Label those as separate simulations.

The wider proposal leaves open whether a full library may ship with
missing clips or how the Explorer will suggest examples.
The [educational pages](../app/pdd.md#8-education-and-media-surfaces)
and [suggestions with results](../app/pdd.md#64-animation-offer-and-dominance-fr-d4-p2-d-7-proposed)
retain their separate decisions. Before implementation, reconcile the
[current site-file plan](../app/ddd.md#64-product-pages-beyond-the-scenario-page-p2p3)
with the [review's suggestion to distribute selected media with releases](../app/ddd-review.md#research-group-review-questions-413-answered-2026-11-06)
once example file sizes and distribution terms are known.
