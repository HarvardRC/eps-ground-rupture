# Learning to recognize scarp shapes

**Product requirements supplement, draft for review.** This develops the
[teaching story](prd.md#us-5-teaching-surface-rupture-morphology) for review. The [0.4.1 teaching requirements](ip.md#5-parked-capabilities-p2p3)
remain deferred. The development branch already includes the course
and its media, and deploying that branch makes the course reachable
by direct link. The owner chose to include it in 0.4.1 as an unlisted prototype
with a review notice and disclaimer.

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
2,956 of 3,434 simulations have more than one study label. Grouping
each shape with its collapse variant, 2,196 have more than one shape. A name attached to the entire movie could mislead a reader about
what they are seeing.

## Whose needs matter

The [original personas](prd.md#3-users-and-personas) and the teaching
story describe intended needs. The existing [acceptance exercises](../testing/acceptance-try-outs.md)
concern engineering work. The first prototype review adds one
observation from a reader who reports little earthquake knowledge.
The type was very small, the instruction to follow the upper edge was
unclear and the labels “Contacts” and “Contact model name” had no
obvious meaning. The reader asked for explanations where the terms
appear. On a second reading, the same reader could not tell how
“Ridge” related to “Pressure Ridge”, what the two sets of colors
meant or what “dz” stood for. Moving the stage slider seemed to
change only numbers. The reader asked for examples of how the rules
for grains affect the result. The same reader then asked to see the
curve change with each stage, keep the last earlier shape in view
and learn how the measurements are made. On seeing the animated
ramp at stage 100, the reader noticed it differed from the earlier
sketch and said that questions were easy to mistake for explanation.
When reviewing the eight lessons this reader asked for definitions
throughout, including words such as “fault”, “ramp” and “ridge”,
and suggested “sediment” as another possible stumbling point.
In Lesson 3 the reader saw a moving line and circle but could
not see the rock sliding. They need to see which rock moves and
which stays in place even when looking away from the markers.
The reader could compare the widths at 20° and 50° but asked why
the shape changed. They wanted an explanation for every angle and
the role of sediment strength in Lesson 4.
In that lesson the reader mistook the height comparison at about
1 m of slip for the one at about 3 m. Both differences round to
9 cm, but a different surface is taller. The reader asked for
two colored bars and optional detail about how the model produced
the numbers. On seeing that comparison they preferred to see the
surfaces before the bars. They valued the optional explanations but
found them easy to overlook and asked for illustrations.
These are observations from one reader. Other needs below remain
hypotheses to test.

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
| Judge relevance | Preserve the [scientific limits](prd.md#cr-2-avoid-unsupported-claims) and the [source of the work](prd.md#cr-9-citation-and-sourcing-language). | Keep the example's conditions and credit with it. Make clear that it illustrates a shape and cannot predict what will happen at a particular site. |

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
which come from the separate recorded examples. Coverage of all
six shapes remains open.

For the next local review, let beginners follow changes in the ground
and recognize which parts of a drawing have supporting measurements.
Try a separate measurement lesson that someone can start without
first learning the six names. The aim is to choose the right starting
and ending points and explain why they matter. The place of this
lesson in a longer course remains open.

[Suggestions based on a reader's results](prd.md#fr-d4-offer-representative-scarp-type-animations)
remain separate work. Looking up a movie for every individual simulation,
new model runs, field photographs and changes to calculations are outside
this proposal.

## Comparing DesignSafe examples

The reader asked how the thousands of movies differ and whether
the sediment views could help someone learning about earthquakes.
The same beginner found it difficult to follow a color key while
the movie played, relate the two views and understand what changed
when choosing the second comparison. The reader could not find
the [slip](../../subprojects/mkdocs/docs/glossary.md#slip) reading
or tell what the two colored bars measured. In a further review the
reader found that identifying the view of a layer taught little.
The arrow along the fault and the drawings of the surface still
left the meaning of the two distances unclear.
The reader also asked how the ridge changed later, why the lesson
ended with the size of the movie collection and where each link
back to the first lesson would lead.

For this reader, the second lesson needs to explain what happens
within the sediment as the surface rises. Our hypothesis is that
recognizing one place in both views helps a learner connect the
bend in a layer with what happens where grains meet. They also need
to understand how a small movement underground can affect a much
wider stretch of ground above it.

The learner needs to distinguish a change on the side of the
ridge from a change in the height of its top. They should be
able to follow the observations of this one ridge to the end,
recognize the limits of the observations and know when they are
about to leave the example for a different experiment.

For local review, keep the first lesson available and add two
comparisons. A learner should be able to tell what changed when
the same simulation is shown in different ways, then compare two
simulations where only the [fault angle](../../subprojects/mkdocs/docs/glossary.md#fault-dip)
changes among the selected inputs. They should be able to tell
why different movies can come from the same experiment and why a
single pair of results cannot establish a general rule.

## Eight lessons for local review

The reader has accepted the first two lessons for now and asked for
the remaining six. They would like a way to find a lesson without
competing with the main site navigation and prefer to avoid a second
menu on the right. We expect a returning reader to need a way to
resume a particular topic. A newcomer may instead want to work
through the course in order. Both should know where they are, even
if they arrived through a link into the middle of an activity.

The course should help a beginner explain what can change a surface
shape, measure a change and interpret evidence from several experiments.
Each new lesson needs a distinct question, a visual example the learner
can explore and feedback explaining their conclusion. The learner
should be able to use what they learned on an unfamiliar example.
Distinguish measurements from teaching sketches and class counts from
predictions for real sites. Keep the two reviewed lessons and existing
links usable.

**Sharing the course for review.** The owner has asked to include
the course and its images and clips in the companion site's GitHub
Pages deployment on merge. A reader with the link should be able to
play and step through the examples without a research archive account
or a copy of the original presentation. This request does not record
scientific approval or a decision to list the course in the main menu.
A reader opening any lesson directly needs to know that the prototype
is under review, where the evidence comes from and how to find its
limits. Reviewers need a list of the texts, media and outstanding
questions before they can sign off.

For review, ask a reader to find any lesson, follow the whole sequence,
return to a specific earlier exercise, explain which variable changed
in a comparison, measure a new profile and defend a shape identification.
Check the same tasks using a keyboard, large text and a narrow screen.

## How we will judge the lesson

These are proposed checks for the next review. We have yet to test
whether the revisions address the first reader's questions.

In Lesson 4 ask a learner to compare the first and last readings
without relying on color. Can they say which surface is taller at
each amount of slip, which is wider in both, and how to check one
height difference using the researchers’ measurements? The main
comparison should make sense without opening the technical details.
Can the learner find the optional explanation and point to where
each distance was measured?

In the second lesson, ask the learner to find the same place in
either picture, explain the three bond colors and predict which
picture will change when comparing angles. Ask them to find the
two-meter slip example, point along the underground movement and
then across the affected surface. Can they explain which distance
is equal and which differs, without looking for a movie time?
Can they explain why a visible stripe can contain broken bonds and
why a ridge 26.8 m wide does not mean the rocks slid 26.8 m?
Ask them to show what happened to height when part of the slope
gave way. Can they say what the next shape name does and does
not tell them, and predict where a review link will take them?

Start with the first image. Ask the reader to point to the surface
with the guide hidden, describe which side rose, and explain the
difference between a contact and the rule used at that contact.
Check whether the reader can enlarge the type and get help without
losing their place.

Ask the reader to find the pressure ridge, tell sliding from pulling
in the movie key and explain what would change if the same model
grains were pressed closer together. Can the reader find the two
edges of the deformed ground and tell whether the measured height
went up or down when the first collapse label appeared?

Ask the reader to stop just after the label changes, identify the
last earlier shape and tell which points came from the simulation.
Ask what distinguishes the two ramp faces at stages 54 and 100
and whether the location of the slump was measured. Can the reader
find the questions that invite an answer without a hint?
Then ask them to measure a practice ridge, explain why the full
disturbed width can exceed the width of its sloping face and find
the same marks in a research image.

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
5. Start in any lesson. A newcomer should be able to look up a word
   from the text, a diagram or an answer choice, connect the classroom
   name to the study name and reach the relevant part of the
   [glossary](../../subprojects/mkdocs/docs/glossary.md).
   Checking the meaning must leave their work intact.
6. Ask the reader to explain how the same amount of movement can
   leave a ridge or a ramp, then why stronger bonds can leave a step.
   They should be able to find an example where increasing the angle
   makes the disturbed strip wider and explain why the angle alone
   cannot specify an exact width.

For publication, every displayed asset needs documented
[permission](prd.md#nfr-6-licensing) and credit, and the research group
must [approve the science](prd.md#cr-10-scientific-content-approval).
Whether all six animations must be ready at once remains an
[open coverage question](pdd.md#82-animation-library-d-8-open).
