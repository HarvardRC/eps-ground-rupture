# Learning to recognize scarp shapes

**Product requirements supplement, draft for review.** This develops the
[teaching story](prd.md#us-5-teaching-surface-rupture-morphology) for a
later release. It leaves [0.4.0](ip.md#5-parked-capabilities-p2p3)
unchanged. The requirements below distinguish the existing commitments
from the additions proposed here.

## The problem

A [scarp](../../subprojects/mkdocs/docs/glossary.md#scarp) is a step,
slope or ridge at the ground surface. *Morphology* means its shape.
The Explorer gives each shape a name and a small drawing. A reader can
look up “Simple Collapse” in the [glossary](../../subprojects/mkdocs/docs/glossary.md#scarp-classes)
and still wonder what changed, where to look or how the researchers
measured it.

A second difficulty is that the shape can change within one simulation.
Each [stage](../../subprojects/mkdocs/docs/glossary.md#model-stage) is a
saved observation as [fault slip](../../subprojects/mkdocs/docs/glossary.md#slip)
increases. In the [first data release](../../subprojects/webapp/data/pointer.json),
2,956 of 3,434 simulations have more than one shape among their classified
stages. A name attached to the entire movie could mislead a reader about
what they are seeing.

## Whose needs matter

The [original personas](prd.md#3-users-and-personas) and the teaching
story describe intended needs. The existing [acceptance exercises](../testing/acceptance-try-outs.md)
concern engineering work. The first prototype review adds one
observation from a reader who reports little earthquake knowledge.
The type was very small, the instruction to follow the upper edge was
unclear and the labels “Contacts” and “Contact model name” had no
obvious meaning. The reader asked for explanations where the terms
appear. Other needs below remain hypotheses to test.

**Someone learning to read a surface profile.** A student or interested
reader may recognize a step in a landscape but have little experience
reading a side view through the ground. They want to tell the shapes
apart and understand what collapse changes. A moving image can make it
hard to decide which edge to follow. They need a still reference, a
plain description of a distinguishing feature and a way to revisit the
same change at their own pace.
Before learning the scientific names, they need to recognize a view
from the side, locate the ground surface and distinguish it from
marks showing what happens underground.

**Someone interpreting a simulation result.** An engineer or reviewer
may already understand fault movement and statistics. Their immediate
question is what a particular label or measurement means in an analysis.
They need to connect the shape to the measured surface and tell which
conditions belong to the teaching example. Confusing an illustration
with evidence about their own site is the particular risk.

An instructor needs to bring a comparison back on screen and discuss it
with others. This is a use of the same material. We have no evidence
yet for a separate teaching or course management product.

## Who opens the lesson

A person opens the lesson directly in a browser, including when showing
it to a class. Others can learn by watching. A reader may also arrive
from the Explorer with a question about a result. The proposal is that
neither route requires a new scenario or changes an existing one. The
research group supplies material and reviews its interpretation.

## Scope and goals

| Need | Existing requirement | Proposed addition for this lesson |
| --- | --- | --- |
| Get oriented | [Accessible text and controls](prd.md#nfr-5-accessibility) and [explanations of terms](prd.md#fr-e1-morphology-education). | Use larger print, let the reader inspect the same ground before and after movement, and give immediate feedback on what they notice. Explain the movie key in everyday language. Keep short definitions beside the lesson and preserve the full glossary links. |
| Recognize the shape | [Describe all six types](prd.md#fr-e1-morphology-education) with a representative model image, explanation of terms and an animation wherever appropriate material is available. | A reader can compare each basic shape with its collapse variant and name the visible difference without playing a movie. |
| Understand a change | [Teach through representative examples](prd.md#us-5-teaching-surface-rupture-morphology) and distinguish the [six types by name as well as color](prd.md#fr-g2-scarp-type-colors-and-identification). | Identify the stages an example illustrates. Distinguish two moments from one simulation from examples drawn from different runs. Avoid implying that collapse is inevitable. |
| Interpret a measurement | [Explain how the measurements are made](prd.md#fr-e2-explain-how-the-measurements-are-made) with existing study material. | A reader can distinguish the height, width and slope of the simulated surface and tell the slope of the scarp from the angle of the underground fault. |
| Judge relevance | Preserve the [scientific limits](prd.md#cr-2-avoid-unsupported-claims) and the [source of the work](prd.md#cr-9-citation-and-sourcing-language). | Keep the example's conditions and credit with it. Make clear that it illustrates a shape and cannot forecast a specific site's outcome on its own. |

The [research group reports](../../notes/research-group-questions.md#12-how-complete-must-the-animation-collection-be)
that every model has two views, one showing sediment layers and another
showing bonds between particles. It confirmed permission to distribute
the collection. Whether a particular sequence clearly illustrates a
given shape still needs review.

**Current prototype.** The owner selected the four animations on slide 8
of the group's *DEM website GUI* presentation for this review. A learner
should be able to recognize a ramp, ridge and step in the three views
of particle contacts, then pause the fourth example to read the
measurement marks. The presentation gives no run identifiers. The
learner must be able to tell which values come from the animation and
which come from the separate recorded examples. Selection for this
review leaves publication and coverage of all six shapes open.

The first proposal covers the shape lesson and the explanation of
measurements. [Suggestions based on a reader's results](prd.md#fr-d4-offer-representative-scarp-type-animations)
remain separate work. Looking up a movie for every individual simulation,
new model runs, field photographs and changes to calculations are outside
this proposal.

## How we will judge the lesson

These are proposed checks for the next review. We have yet to test
whether the revisions address the first reader's questions.

Start with the first image. Ask the reader to point to the surface
with the guide hidden, describe which side rose, and explain the
difference between a contact and the rule used at that contact.
Check whether the reader can enlarge the type and get help without
losing their place.

1. Show a learner previously unseen, reviewed model images in a different
   order. Ask them to match the ramp, ridge and step with their collapse
   variants and explain one distinguishing feature of each pair. Repeat
   without motion or color cues. Record which pairs they confuse.
2. For a verified sequence, ask the presenter to find two stages,
   explain what changed and return to the earlier observation. For a
   pair from separate runs, ask them to identify which conditions belong
   to each image and explain why the images cannot show a single event.
3. Ask a reader coming from a result to locate the three measurements on
   the study figure, explain what the example says about their scenario
   and return to their original work unchanged.
4. Check all six explanations and images with a keyboard and with movies
   unavailable. Required information must remain accessible under the
   [existing accessibility requirements](prd.md#nfr-5-accessibility).

For publication, every displayed asset needs documented
[permission](prd.md#nfr-6-licensing) and credit, and the research group
must [approve the science](prd.md#cr-10-scientific-content-approval).
Whether all six animations must be ready at once remains an
[open coverage question](pdd.md#82-animation-library-d-8-open).
