# ADR-0022. Which part of a simulation illustrates a scarp shape?

**Proposed for owner review.** This architecture decision record concerns
the [shape lesson](../app/morphology-pdd.md). It leaves the
[shared media inventory](0012-product-data-exports.md) in force.
It changes neither the release nor the published data format.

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
Keep the original files and any extracted frames local to the review.

**Guide for the first-time reader.** For the [revised local
review](../app/morphology-pdd.md#current-review), place a removable
line on two identified stills from each movie. A line drawn on one
frame would point to the wrong place as the ground moves. Keeping the
guide separate also lets a reader try finding the surface unaided and
preserves the original movie and its key. The line is a visual aid.
It supplies no measurements or additional stage labels.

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

## Consequences and outstanding choices

Once the corresponding movies are identified, check **Simple** first.
Its collapse label lasts
only eight saved observations before the type changes again. If the
change is unclear, prefer two well identified stills from separate runs
over a misleading sequence. Label those as separate simulations.

This proposal does not decide whether the lesson may ship with missing
clips, where the media will be served, or how the Explorer will suggest
examples. The [educational pages](../app/pdd.md#8-education-and-media-surfaces)
and [suggestions with results](../app/pdd.md#64-animation-offer-and-dominance-fr-d4-p2-d-7-proposed)
retain their separate decisions. Before implementation, reconcile the
[current site-file plan](../app/ddd.md#64-product-pages-beyond-the-scenario-page-p2p3)
with the [review's suggestion to distribute selected media with releases](../app/ddd-review.md#research-group-review-questions-413-answered-2026-11-06)
once example file sizes and distribution terms are known.
