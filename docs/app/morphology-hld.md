# Scarp shapes prototype design

This design covers the [course review](morphology-pdd.md#current-review).
It follows the [distinction between illustrations and recorded examples](../adr/0022-scarp-animation-examples.md#evidence-for-the-first-review).
The Explorer remains unchanged.

One page presents three ways to examine a shape. A shape selector
chooses a movie and a pair of drawings. The drawings accompany a
sequence of saved observations. A separate section shows how the
researchers marked measurements and keeps the study figure alongside
its definitions. Each section owns its position. They share only a
rule that limits motion to one sequence at a time.

The [guide decision](../adr/0022-scarp-animation-examples.md#evidence-for-the-first-review)
governs the two still views beside each movie. A question about the
selected shape gives feedback immediately. An independent drawing
explains the movie key with just two grains. Short, floating
definitions follow the [Explorer's glossary behavior](guided-journey-ddd.md#6-downloads-and-supporting-content).
These activities run in the page. They require no learner account,
saved score or connection to a research service.

Following the [stage decision](../adr/0022-scarp-animation-examples.md#evidence-for-the-first-review),
the two drawings and two charts share the selected observation and
stage controls. Preparation pairs each observation with measured
points from the research data. The drawing uses the [decision on
shape differences](../adr/0022-scarp-animation-examples.md#evidence-for-the-first-review)
to join the points on a common scale within each example.

Each exercise keeps the question, choices and explanation together.
The [question marker](morphology-pdd.md#moving-drawings-and-a-measurement-lesson)
has the same meaning on both pages. The question beside the stages
uses the same controls as the drawings. It changes with the selected
shape and stays visible while the reader compares stages.

The [measurement lesson](morphology-pdd.md#moving-drawings-and-a-measurement-lesson)
has its own link and practice drawing on the same page. Each
exercise connects a measurement to a guide on the research image.
Readers can go back to the same stage with their choice intact.
The movie key has independent illustrations of contact
rules. Their controls affect only those illustrations. The enlarged
ridge view and the measurement guides each belong to their source images.

The browser reads the review files from this checkout. A local
preparation step extracts them from the presentation and saves stills
so a reader can study a single frame. The page also works without the
presentation or those files, with the limitations described in the
[product definition](morphology-pdd.md#current-review).

The linked DesignSafe exercise follows the [local comparison
decision](../adr/0022-scarp-animation-examples.md#comparing-views-in-local-review).
Preparation produces a compact movie for the browser. A single
player supplies both visible panels. A shared location drives
both magnifiers in the first comparison. The second comparison
uses only the layer views. A self-contained drawing introduces
the [slip example](../adr/0022-scarp-animation-examples.md#comparing-views-in-local-review).
It uses the same marks on the rocks as the two-angle comparison.
The drawing has its own playback controls and uses the two-meter
ridge reading for its final label. The separate comparison uses
paired records from the same release as the shape lesson. One
selection updates both fault drawings, both surface drawings and
the accompanying text. It remains available if the player fails.

The [ridge history](../adr/0022-scarp-animation-examples.md#comparing-views-in-local-review)
pairs a fixed illustrated guide with a choice of three groups of
readings. It works independently of the movie and the slip example.
A direct link to another experiment selects the shape and saved
stage together on the first lesson page. Neither page contacts a
video service during playback.

## Course navigation and evidence

Following the [local course decision](../adr/0022-scarp-animation-examples.md#course-for-local-review),
shared navigation connects the overview and all eight lesson pages.
The same list supplies previous and next destinations. Existing
movie controls stay with their original pages. A common presentation
and question system supports six new activities. Each page owns the
state of its drawings, so changing an answer cannot accidentally
move the movie in another lesson.

Following the [decision on word meanings](../adr/0022-scarp-animation-examples.md#word-meanings-in-the-local-course),
one shared component handles the introductory word list, explanations
in the text and links to the study glossary. It follows changes to
the lesson text as readers explore. Each lesson retains responsibility
for its choices, images and measurements.

The [Lesson 3 illustration](../adr/0022-scarp-animation-examples.md#showing-slip-in-lesson-3)
uses the same position for the moving rock, its marker and the
two distance readings throughout the slide.

Following the [decision on explaining shapes](../adr/0022-scarp-animation-examples.md#explaining-the-shapes-in-lessons-3-and-4),
one illustration system shows two moving layers side by side.
The drawings share a playback control. Each lesson separately reads
the measured results and explains the selected example. The study
glossary and paper provide context for the processes shown.

Following the [height comparison decision](../adr/0022-scarp-animation-examples.md#comparing-the-two-heights-in-lesson-4),
Lesson 4 pairs each saved surface with the corresponding movement
of the buried rock and the scale of the original image. The reader's
choice of slip identifies the pair used throughout the activity.
The lesson calculates the differences from the study records.
The teaching sketches play no part in the measurement.
Both sets of slip controls update the same comparison. The optional
illustrations follow it too, except for the initial experiment setup,
which always shows the ground before movement.

A preparation step checks the source experiment records and writes
the small set of measurements and counts used by the lessons.
The local preview serves these files and the existing teaching
media. It excludes original data files and unrelated project files.

## Sharing the review

Following the [Pages decision](../adr/0022-scarp-animation-examples.md#serving-the-course-on-github-pages),
the companion site's build takes the course from the same files as
the local preview. It places the lessons and their media together,
reuses the study figure already on the site and checks the selected
files before deployment. Both the preview and publication builds
include the course for unlisted review in 0.4.1. The [Pages decision](../adr/0022-scarp-animation-examples.md#serving-the-course-on-github-pages)
keeps the local movie picker out of the published copy. Shared
page controls supply a consistent review notice, source and
disclaimer. A [review inventory](morphology-review.md) connects
each lesson, the explanations and the media to the questions
that still require scientific approval.

See the [technical design](morphology-ddd.md) for the file layout and
controls.
