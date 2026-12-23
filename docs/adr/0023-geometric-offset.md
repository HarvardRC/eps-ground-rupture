# ADR-0023: Estimate slip from fault geometry

- **Status**: Implemented for review, 2026-12-23
- **Scope**: Amends the conversion parts of [ADR-0012](0012-product-data-exports.md) and [ADR-0015](0015-golden-scenario-parity.md).

## Context

[Kristen’s reply](../../notes/research-group-questions.md) distinguishes
the intended field estimate from the fitted lines that describe the
simulations. Inverting a fitted line could give nonzero slip at zero
offset. The small numerical difference at 1 m and 70° matters less
than making the estimate match the stated physical assumption.

## Decision

Use the vertical component of motion along a fault. Estimate slip by
dividing vertical offset by the sine of the dip for each selected angle.
Both Explorer pages, their coverage guidance and downloads use the same
calculation. Keep the warning that using ridge height as vertical
offset can overestimate slip. Direct entry of slip stays unchanged.

## Consequences

The browser needs no fitted coefficients for this calculation. Leave the
published data and regression dashboard intact. Keep the original
data-v1 fitted scenario as a historical check. Verify today's offset
results against a separate Python calculation tied to the same scenario
data. Recompute saved inputs under the new rule. Counts can change,
including when a zero-slip stage now falls inside the window.

The test suite keeps a small snapshot of aggregate expectations for
one scenario, linked to the uncompressed input checksum. It contains
no source records and is never bundled with the site. The Python
full-data test regenerates and checks it. Product data and the original
reference export remain in the release assets under
[ADR-0014](0014-committed-content-hashed-artifacts.md).
