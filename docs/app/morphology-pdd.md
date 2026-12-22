# Scarp shapes and animations

**Product definition supplement, proposed for review.** Read the
[requirements and learner needs](morphology-prd.md) first. The
[existing education requirements](pdd.md#8-education-and-media-surfaces)
still apply. This draft describes one way to meet them. It records no
new approvals.

## Current review

**[Open the prototype](prototypes/scarp-shapes.html)** in a browser from
this checkout. The owner selected these four examples from slide 8 of
the research group's *DEM website GUI* presentation for local review.

The first reader requested larger print, floating explanations and
more interaction. The following changes are for prototype review.
Offer a further increase in print size. Hover over or focus a marked
term to read a short definition. Tap to keep it open. Dismiss it with
Escape or by tapping elsewhere. Keep ordinary links to the full
glossary. Reading a definition preserves the current example.

1. Start with the surface a person could walk on. A line on an
   enlarged side view marks it. Compare the flat start with a still
   near the end and hide the line to find the shape unaided. Switch
   between a **Ramp** (Monoclinal), a **Ridge** (Pressure Ridge)
   and a **Step** (Simple). Try a question about the shape and see
   the reason for the answer. Play the original movie or pause at
   7.5 or 14.5 seconds. In the movie key, compare two grains pressing
   together, pulling apart and sliding. The key distinguishes what
   happened to the bond from the rule for how the grains interact.
2. Compare the drawings below the movie. Select **Simple**, jump to
   the first collapse label and step back one observation. The
   [recorded stages](../adr/0022-scarp-animation-examples.md#evidence-for-the-first-review)
   have their own controls. The presentation gives no way to match
   the movies to those runs or stages.
3. Open **How were these measured?** Play the annotated example or
   move through it one frame at a time. Pause at the beginning, middle
   and end. Read the shape name and slip value in larger type below
   each frame. Compare frames 50 and 51 to see the change in label.
   Enlarge a frame to inspect the marks and compare them with Figure 5.

Motion starts only on request. Starting one sequence pauses the
others. With the local files missing, readers can still explore the
drawings, recorded stages, measurement definitions and study figure.
The [prototype design](morphology-hld.md) describes local preparation
and playback. The sections below describe the proposed public lesson.

### Sources for the beginner explanations

Use short, original explanations and drawings. Credit the following
adaptations in the lesson. Only the text was used. The licenses here
do not describe the movies or the study figure.

* For sudden movement, simplify Lisa Wald's [The Science of Earthquakes](https://www.usgs.gov/programs/earthquake-hazards/science-earthquakes?qt-science_center_objects=0).
  The US Geological Survey identifies [its own work as public domain
  in the US](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits).
* For one side rising as rock is squeezed, adapt Steven Earle's
  [Physical Geology, second edition, section 12.3](https://opentextbc.ca/physicalgeology2ed/chapter/12-3-fracturing-and-faulting/)
  (2019). For particle contacts and bonds, adapt Xiao-Fei Guo,
  Yosuke Aoki and Jiang-Hai Li's [section 2.1 on modeling fault
  rupture](https://www.mdpi.com/2076-3417/16/3/1265) (2026).
  Both texts use [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).
  Their examples do not identify the simulations on slide 8.
* Check software labels against the [PFC 6 contact documentation](https://docs.itascacg.com/pfc600/pfc/docproject/source/manual/numerical_simulations_with_pfc/pfc_formulation/force_displacement.html)
  and [bond states](https://docs.itascacg.com/pfc600/common/contactmodel/linearpbond/doc/manual/cmlinearpbond.html).
  These are references for terminology only.

## The first minute

Open **Scarp shapes** without selecting site conditions. Start with
one question, “Where does the ground surface change?” Explain that a
[scarp](../../subprojects/mkdocs/docs/glossary.md#scarp) is a step,
slope or ridge left at the surface. Invite the reader to follow the
outline of the ground from one side to the other.

Show six named examples in the [study's order and colors](prd.md#fr-g2-scarp-type-colors-and-identification).
Each has a description, a still from a simulation, a link explaining
the term, and an animation when available. Each basic shape sits beside
its collapse variant, or immediately above it on a narrow screen. A
reader who knows the name can go directly to that shape. The proposed
comparison works with all six names visible and needs no decision on
the separate [grouping option](pdd.md#37-population-scarp-filter-family-view-reset).

### Proposed comparison prompts

These questions accompany the [six draft descriptions](pdd.md#512-morphology-descriptions-fr-e1-research-group-review-required).
Both the descriptions and the prompts need scientific review.

| Compare | Follow the surface |
| --- | --- |
| [Monoclinal](../../subprojects/mkdocs/docs/glossary.md#monoclinal) and Monoclinal Collapse | Where does the smooth ramp bend? Where has part of the face slumped? |
| [Pressure Ridge](../../subprojects/mkdocs/docs/glossary.md#pressure-ridge) and Pressure Ridge Collapse | Find the crest. How does the slope below the crest differ between the two examples? |
| [Simple](../../subprojects/mkdocs/docs/glossary.md#simple) and Simple Collapse | Find the steep step. Where can you see material at its base after the face crumbles? |

Explain [collapse](../../subprojects/mkdocs/docs/glossary.md#collapse)
once, beside the comparisons. A face can give way as the ground moves.
The pairs show possible differences. Some simulations keep the same
shape, and others change several times.

## Following one simulation

**Proposed first experience.** Let the reader choose **Follow this
example** for a pair. Prefer a run that shows both shapes clearly.
Give its fault angle, sediment depth, density and strength profile,
the study credit and a way to identify the run. Display the selected
shape and the [fault slip](../../subprojects/mkdocs/docs/glossary.md#slip)
at each verified [stage](../../subprojects/mkdocs/docs/glossary.md#model-stage).
Between verified observations, hide the stage label and slip value.
Do not estimate a measurement from elapsed playback time.
Explain that the sequence shows one computer simulation. Two selected
observations cannot establish the exact instant of collapse.

* Begin paused on an identified still. Offer play, pause, replay and a
  way to revisit either observation without having to pause at exactly
  the right instant. Playback stops at the end. Starting a different
  example stops the previous one.
* Show **Sediment layers** first so the reader can follow the surface.
  Where a second view has been checked against the same stages, offer
  **Bonds between particles** to show changes inside the sediment.
  Changing views pauses at the same observation, or returns to the
  last verified observation if playback was between them.
  When only a contact view is available, explain its key and show
  that view alone. Omit the switch if the views cannot be matched.
* If the two images come from different simulations, label each with
  its own conditions and say “Two different simulations.” Show them as
  a comparison with separate controls. Never play them as a single
  sequence. Avoid implying that one changed input explains the difference
  when several conditions differ.
* Keep the still, its description, credit and glossary link available
  throughout. Include text describing the visible change and captions
  for any narration. Make every action usable from the keyboard with
  visible focus. A reader can finish the lesson without sound or motion.

| Situation | What the reader sees |
| --- | --- |
| No approved clip | The existing “Animation not yet available” message beside the still. No inactive play control. |
| A published clip fails to load | Keep the still and explanation. Show “The animation could not load.” Offer **Try again** for that clip. Clear the error when it loads. |
| A movie exists but its example cannot be identified confidently | Treat it as unavailable for that type. A movie's last image alone cannot establish which stages demonstrate a shape. |
| A still has no verified example | Mark the gap in the review material. The [requirement for six representative images](prd.md#fr-e1-morphology-education) remains unmet. |

## How the measurements are made

Open this explanation from the lesson or through **How were these
measured?** at every Explorer measurement statistics table. Include
a **Scarp shapes** link back to the lesson. From the Explorer,
use its existing [supporting-link behavior](../../subprojects/mkdocs/docs/explore.md)
and open a new tab so the original results and any edits stay in place.
Keep a route to the full disclaimer on each page.

Proposed introductory text for review against the
[earlier draft](pdd.md#513-measurement-explanation-fr-e2), the
[group's definitions](ddd-review.md#the-reviews-updated-definitions-2026-11-06-verbatim)
and the [adopted spelling](guided-journey-ddd.md#157-deformation-zone-width-the-reviews-spelling):

> A computer program examined images of the simulated ground surface
> at each saved stage. It located the top of the scarp and the edges
> of the disturbed ground. Some stages lack a measurement. The Explorer
> tells you how many values it used for each result.

Use the complete [Figure 5 with its citation](../../subprojects/mkdocs/docs/figures.md#fig-5).
Its three examples each show 3 m of fault slip. Invite the reader to
pick out the same features on each profile.

* [Scarp height](../../subprojects/mkdocs/docs/glossary.md#scarp-height)
  measures the vertical distance from the undisturbed ground on the
  lower side to the top of the scarp.
* [Deformation zone width](../../subprojects/mkdocs/docs/glossary.md#dzw)
  measures how far the main disturbed area extends across the surface.
* [Scarp dip](../../subprojects/mkdocs/docs/glossary.md#scarp-dip)
  measures the slope of the scarp face from horizontal. The
  [fault angle](../../subprojects/mkdocs/docs/glossary.md#fault-dip)
  describes the fault underground.

State that these measurements come from simulations. The example gives
no measured or predicted value for a reader's site. Keep the
[current qualification on scarp dip](pdd.md#54-scarp-dip-provisional-notice-fr-o4-d-5).
If the measuring animation is included, explain the [caution below
0.5 m of slip](pdd.md#59-low-slip-caveat-d-4-interim) near its opening
image. For comparison across
sediment conditions, point to [Figure 7](../../subprojects/mkdocs/docs/figures.md#fig-7).

## Decisions still open

| Who | Question and recommendation |
| --- | --- |
| Product owner | Should the first lesson use paired examples from one run where possible? Recommended. A reader can watch a change as slip increases while the site conditions stay fixed. Exact lookup by simulation is a different use case. |
| Product owner | Where should people find the pages? [The earlier plan](pdd.md#22-entry-point-d-2-decided-2026-10-28) assumes a navigation group absent from the [current site](../../subprojects/mkdocs/mkdocs.yml). Consider placing both pages next to Glossary and linking back from the table of six shapes. |
| Research group | Does [the supply of movies](../../notes/research-group-questions.md#12-how-complete-must-the-animation-collection-be) yield six clear examples? If only some clips qualify, may the lesson open with all six stills and fewer clips? [Coverage remains open](pdd.md#82-animation-library-d-8-open). |
| Research group | Review each chosen moment, the prompts, descriptions, captions and measurement wording. In particular, prefer “can stand above” for a pressure ridge, consistent with the [guided explanation](guided-journey-ddd.md#156-pressure-ridge-and-additional-uplift-the-reviews). |

The [proposal for recommending animations with results](pdd.md#64-animation-offer-and-dominance-fr-d4-p2-d-7-proposed)
sets no rule for choosing these teaching examples. No recommendation
threshold, new navigation entry or release date is decided here.
