# Integrate slide 8 into the local morphology prototype

Prerequisites are the [review decision](morphology-pdd.md#current-review),
the [file and control specification](morphology-ddd.md), the original
presentation and macOS with Swift.

1. Ignore the specified output directory. Add and run the preparation
   script from the checkout root. Verify all four originals against the
   presentation, three pairs of stills and 99 complete 2785 × 800 frames.
   Confirm that Git ignores them.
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
5. Run the repository documentation checks. Finish when the above
   checks pass, the embedded observations still match data-v1 and no
   private assets or changes to the public site are included.
