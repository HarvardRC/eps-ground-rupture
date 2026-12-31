# ADR-0023: Estimate slip from fault geometry

- **Status**: Proposed, 2026-12-23
- **Date**: 2026-12-23
- **Deciders**: Michael Bouzinier (project owner)
- **Scope**: Amends the conversion parts of [ADR-0012](0012-product-data-exports.md) and [ADR-0015](0015-golden-scenario-parity.md).

## Context

[Kristen’s reply](../../notes/research-group-questions.md) says that the
geometric relationship was what was originally intended and is the
easiest to use in field investigations. It is the project’s own reading
that the fitted lines describe the simulations and are not the field
estimate. Inverting a fitted line could give nonzero slip at zero
offset. The small numerical difference at 1 m and 70° matters less
than making the estimate match the stated physical assumption.

## Decision

Use the vertical component of motion along a fault. Estimate slip by
dividing vertical offset by the sine of the dip for each selected angle.
Both Explorer pages, their coverage guidance and downloads use the same
calculation. Keep the warning that using ridge height as vertical
offset can overestimate slip. Direct entry of slip stays unchanged.

## Alternatives

- **Keep inverting the fitted line**, as the version before this change
  does. The line describes the simulations. It gives 0.010 to 0.015 m
  of slip at zero offset and differs from geometry by at most about
  15 mm within what the simulations cover.
- **Use geometry on the guided page only.** The paused page would keep
  the fitted line, so one site would give two answers.
- **Use geometry in both Explorer pages and their downloads**, leaving
  the slip-regression dashboard as a description of the data. This is
  the decision proposed above. Using geometry follows Kristen’s
  December reply; keeping the dashboard is the project’s own proposal.

## Consequences

The browser needs no fitted coefficients for this calculation. Leave the
published data and regression dashboard intact. Keep the original
data-v1 fitted scenario as a historical check. Verify today's offset
results against a separate Python calculation tied to the same scenario
data. Recompute saved inputs under the new rule. Counts can change,
including when a zero-slip stage now falls inside the window. The
coverage limits change with the rule: at 30° the limit is 2.50675 m,
so the shortcut button offers 2.5 m where it offered 2.51 m.

The test suite keeps a small snapshot of aggregate expectations for
one scenario, linked to the uncompressed input checksum. It contains
no source records and is never bundled with the site. The Python
full-data test regenerates and checks it. Product data and the original
reference export remain in the release assets under
[ADR-0014](0014-committed-content-hashed-artifacts.md).

The unit tests state by hand the results that follow from arithmetic
alone: the conversion (for example 3 m of offset at 30° is 6 m of
slip) and the coverage limit it implies.
[ADR-0015 — Golden-scenario references and a pipeline↔client parity harness](0015-golden-scenario-parity.md)
rejected hand-maintained expected values in the web app's tests; this
is an exception for such closed-form results. Every expectation
derived from data still comes from a generated reference.

## Open points before acceptance

The change has the effects below, on readers and on the repository.
Nobody has decided them yet; each recommendation is a proposal.

1. **Zero-slip starting stages.** Offset results now include them. At
   30°, an offset of 0 m reports 491 matching stages and no chart. The
   golden example rises from 25,920 to 26,325 matching records: 270
   zero-slip stages and 135 further stages at 40°. Options: keep this,
   or leave zero-slip stages out of offset results. *Proposed:* keep,
   because slip entered from 0 already behaves so.
2. **Displayed version.** It stays 0.4.1 although the calculation
   changes. A saved `scenario.json` does not name the method; the
   provenance text does (`provenance.txt`, the report and the chart
   image’s sidecar). Options: keep 0.4.1, or give the changed
   calculation its own displayed version. *Proposed:* give it its own
   version before it is deployed.
3. **A generated file in git.**
   `subprojects/webapp/test/snapshots/geometry-reference.json` is
   generated from data and committed, while
   [ADR-0014](0014-committed-content-hashed-artifacts.md) keeps
   generated data out of git. `docs/app/prototypes/course-data.js` is
   a precedent. Options: accept the exception, or generate the file in
   CI. *Proposed:* accept and record the exception.
4. **The paused `/scenario/` page.** Its estimated slip, its
   conversion text and formula line, its width note, its SURE labels
   and its downloads change too. This is a second exception to the
   rule that the page stays byte-identical; the first is recorded in
   guided DDD
   [17. Licence notices (G-28)](../app/guided-journey-ddd.md#17-licence-notices-g-28).
   Options: record this exception, or leave the page on the fitted
   line, so that the two pages estimate different slips for the same
   offset. *Proposed:* record the exception.
5. **The new data check.** It changes nothing a reader sees. A test
   fails on any negative scarp height at 0.5 m of slip or more,
   however small. It runs only where the source data file is present;
   CI does not have the file and skips it. Options: keep it, or make
   it report without failing, or add a size threshold. *Proposed:*
   keep it, and take a failure to the research group as a report.
