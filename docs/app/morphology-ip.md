# Prepare and verify the eight-lesson morphology course

Use the [review decision](morphology-pdd.md#current-review) and
[file and control specification](morphology-ddd.md). Only media
regeneration requires the original presentation and macOS with Swift.

1. For media regeneration only, run the preparation
   script from the checkout root. Verify all four originals against the
   presentation, three pairs of stills and 99 complete 2785 × 800 frames.
   Check the selected files against the inventory in item 17.
2. Update `docs/app/prototypes/scarp-shapes.html` following the
   [interaction specification](morphology-ddd.md#interaction). Retain
   Figure 5, its credit, the provisional dip notice and the original
   observation data. Implement the [first-time reader controls](morphology-ddd.md#first-time-reader-controls)
   in the same HTML file. Record the integrated review in the local notes.
3. Open the page. Test all three selections, both movie stops and
   playback from the beginning. Verify that seeking leaves the stage
   unchanged. Check Simple stages 47 and 48 in both directions.
4. Check all transcribed values and labels against the source frames.
   Test the three measurement stops, adjacent buttons, keyboard stepping, play, pause,
   end and replay. Check that the other sequences pause. Verify
   a narrow layout at 320 px and a desktop layout. Test missing
   media and retry while keeping the recorded values and figure usable.
   Verify both stills for each shape, trace
   visibility, unmarked video, feedback on both choices and the
   three contact illustrations. Test the larger size at 320 px.
   Check hover, focus, tap, Escape, scrolling and glossary links.
   Compare source credits with the cited license pages.
5. Apply the [second reading changes](morphology-ddd.md#second-reading)
   in the same HTML. Check the paired shape names, ridge magnification
   before and after, both contact examples and the width marks at
   frames 49, 50 and 51. Check chart positions for all three excerpts.
   Compare ridge stages 34 and 35, then 58 and 59, in both directions.
   Confirm that movie time remains independent of the controls.
6. Follow [DesignSafe media and comparison](morphology-ddd.md#designsafe-media-and-comparison).
   Run `bash docs/app/prototypes/prepare-designsafe.sh PATH_A PATH_B PATH_C`
   from the checkout root with the three downloaded originals in
   table order and FFmpeg on PATH or in the FFMPEG variable.
   Check dimensions and duration, then compare decoded beginning,
   middle and late frames with the source views. Link the original
   lesson to the new exercise, and return to the ridge, color key
   and measurements using relative links. Test both choices,
   switching at a pause, seeking, slow play, replay, feedback,
   the unloaded state, retry and narrow layout with enlarged text.
   Check the two recorded widths and labels at equal slip separately.
7. Implement [animated profiles](morphology-ddd.md#animated-profiles)
   in the same HTML and add the preparation script. With the raw
   dataset present, run `python3 docs/app/prototypes/prepare-profiles.py --write`,
   then run without the flag to check all 202 records. Test playback,
   pause, manual steps, reversing and replay. Check both drawings,
   labels and chart values across 54/55, 58/59 and 47/48 for ramp,
   ridge and step respectively. Confirm that only the left drawing
   changes before each boundary and only the right after it.
8. Implement [measurement practice](morphology-ddd.md#measurement-practice).
   Open the measurement link directly and from the shapes. Check each
   answer and the next question with a keyboard. Compare all three
   guides on frame 99 with the original. Step to 98, play, and check
   frame 50 again. Check the return link, narrow and enlarged views
   and the practice drawing without the local images.
9. Apply the [face shapes](morphology-ddd.md#animated-profiles) and
   [student questions](morphology-ddd.md#student-questions) to the
   local prototype. Check the ramp at 54, 55 and 100, the ridge at
   58 and 59 and the step at 47 and 48. Check that opening
   `?stage=100#profiles` shows 54 and 100 and that an unavailable
   stage falls back to the first row. Verify the measurements,
   each comparison shortcut, both answers, changing the shape and
   both answer disclosures. Check markers and keyboard access on
   both pages, including a 320 px view with enlarged text.
10. Update only `prototypes/designsafe.html` for the [lesson 2
    guides](morphology-ddd.md#lesson-2-guides) and [slip comparison](morphology-ddd.md#lesson-2-slip-comparison).
    Check all four guides on the decoded preview and inspect a point
    from each panel. Test keyboard access, hide, play, pause, seek,
    comparison changes, both quizzes, media failure and retry.
    Apply the [worked example](morphology-ddd.md#lesson-2-worked-example)
    and revised bond question. Check both choices and the feedback
    against the layer and bond views. Verify the stripe is continuous
    before movement and the lower endpoint stays fixed. Check play,
    pause, resume, replay, both endpoints and range input. Confirm
    that only the final drawing shows the 26.8 m bracket, including
    when the movie fails. Check all six widths and labels, the shared
    scale, equal slip distances between marks and the unchanged movie
    position and worked example on changing the comparison.
    Inspect desktop and 320 px layouts, including larger text.
11. Implement [ridge history](morphology-ddd.md#lesson-2-ridge-history)
    in `prototypes/designsafe.html` and the initial ridge selection
    in `prototypes/scarp-shapes.html`. Verify all 100 labels, the
    eight heights and the three increases of 5.5, 3.7 and 1.9 cm.
    Check keyboard access, narrow screens, larger text, a missing
    movie and the closed collection note. Follow each review link.
    Confirm the ridge comparison opens paused at 58 and 59. Recheck
    the existing Ramp and `#ridge` destinations.
12. Build the [course](morphology-ddd.md#eight-page-course) in
    `docs/app/prototypes`. Generate the [teaching data](morphology-ddd.md#teaching-data)
    with `python3 prepare-course.py --write`. Run it without
    arguments to check for drift. Add the common files and overview.
    Integrate navigation without changing the two earlier lessons'
    interactions. Build pages 3–8 in the specified order using
    the prepared records. Run `python3 serve-course.py`. Check every
    index destination and both navigation directions. Test the
    seven angles, three strength pairs and three collapses. Verify
    measurement guides, regrouped counts, hidden mystery label,
    feedback and restart. Confirm older fragment links and playback,
    narrow layout with larger text, keyboard access and menu state.
13. Apply the [course glossary design](morphology-ddd.md#course-glossary)
    to all nine pages. Add the shared file to the local server, move
    the Lesson 1 definitions into it and retire the old event handlers.
    Check every destination against the study glossary. Test a shape
    and a sediment term, changing stage labels, quiz feedback, diagram
    terms, keyboard navigation, dismissal and narrow screens with
    enlarged text. Verify that opening a word preserves the answer
    and the current measurement.
14. In Lesson 3 link directly to `designsafe.html#widths` at first
    mention of slip and apply the [moving block specification](morphology-ddd.md#teaching-data).
    Verify the stripe at reset, during playback and after 2 m of
    slip at 20°, 45° and 70°. Check the moving rock never reveals
    a gap and that the two distance readings agree with its travel.
15. Build the [layer comparisons](morphology-ddd.md#comparing-how-layers-move)
    in Lessons 3 and 4. Add the shared script to the preview server
    and both pages. Regenerate the course data. Check before, play,
    pause and after on each page, the new terms and quiz, all seven
    angles in both selectors, and the three pairs of strengths.
    Verify the reported distances against the raw records, especially
    30° and 40° at equal height and the wider ramp at 60° than 50°.
    Check the stacked drawings and larger text on a phone.
16. Apply [the Lesson 4 bar specification](morphology-ddd.md#reading-the-lesson-4-bars)
    to `prototypes/prepare-course.py` and `prototypes/lesson-4.html`.
    Regenerate and verify `course-data.js` as in item 12. Test 2, 3,
    1 and 3 m in order. Expect the step by 11.1 cm, the ramp by
    9.2 cm, the step by 9.3 cm and the ramp by 9.2 cm. Verify the
    bar heights, width brackets, calculations and selected slip
    together, including reload and invalid input. Check the quiz,
    keyboard, glossary and 320 px layout with larger text.
    Verify the profiles precede the bars. Change slip at each
    group with all three explanations open. Confirm both selections
    match, the ramp guides and overhang follow the data, the gap
    shows 5, 6 and 5 squares respectively for 1, 2 and 3 m, and
    the initial setup stays fixed. Check the previews and keyboard
    toggles on the closed explanations.
17. Apply the [Pages build specification](morphology-ddd.md#pages-build).
    Track the 110 named files, preserving the binary and archive
    rules. Test packaging, missing inputs, relative links and media
    coverage. Run the site tests and both strict MkDocs builds.
    Confirm the overview, all eight lessons, movie playback, the
    measurement frames and Figure 5 under the project URL prefix.
18. Compare the 99 image labels with the [frame list](morphology-ddd.md#interaction).
    Throttle loading, seek backward and pause. Check that the image,
    label and slip agree. Disable the movie and check both stills.
    Confirm every page shows the review notice, paper and disclaimer.
    Verify the published copy omits the reviewer picker and the local
    one still works. Run the site tests with the prepared assets and
    compare the generated data with the pinned release.
19. Include the unlisted course in the 0.4.1 Pages build. Verify
    that search, sitemap and main navigation omit it. Check that
    source archives build with figure links and omit the course.
    Before a manual development deployment, check the [review inventory](morphology-review.md)
    and the scope of redistribution with the owner. Before publishing a
    GitHub release that includes the course or linking the course from
    the main site, follow the [release checklist](release-checklist.md)
    and record the decision and approvals for the reviewed revision.
20. Run the repository documentation checks. Finish when the above
    checks pass, the embedded observations still match data-v1 and
    no private assets or unrelated changes are included.
