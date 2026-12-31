# Dashboard roadmap

A plan for reproducing the legacy notebook figures and the prior owner's
scatter script from the handoff materials (not in the repo) as interactive
Tableau dashboards, now embedded in the MkDocs companion site
(`subprojects/mkdocs/`, ADR-0008/0009).

Treat this as a working document — update as decisions are made and
scope shifts. For longer-lived design decisions, promote items to an
ADR under `docs/adr/`. For point-in-time chores, use `TODO.md`.

## Chart inventory

The canonical inventory of chart types in the paper and notebooks lives
in [`chart-families.md`](chart-families.md) — six conceptually distinct
families plus non-chart illustrations. Summary:

| Family | Question it answers | Status |
|--------|---------------------|--------|
| 1. Model vs reality scatter | Does the simulation behave like real earthquakes? | ✅ built |
| 2. Driver→response curves | How does the model respond to slip/magnitude per condition? | ✅ built |
| 3. Faceted distributions | What's the spread of each output; which parameter shifts it? | ✅ built (Dashboard 5) |
| 4. Mean ± σ summary | Typical values and spreads per scarp class at a glance? | ✅ built (Dashboard 5) |
| 5. Per-event boxplots | How variable are field measurements within each event? | ✅ built (Dashboard 3) |
| 6. Regression + inference | What slip would produce an observed displacement? | ✅ built (Dashboard 4) |
| Illustrations (static images) | Context: photos, schematics, model snapshots | ✅ on the site 2026-08-26; Figs. 1–2 withheld 2026-10-12 (build order #6) |

(The earlier A–E "theme" taxonomy is superseded by the families; the
mapping is at the bottom of `chart-families.md`.)

## Build order (priorities set 2026-06-10; statuses updated 2026-08-20)

1. ~~**Dashboard 1 — Model vs reality** (family 1)~~ — **built &
   published**: dual-axis DZW × Scarp_Height scatter, Event Map,
   Combinations coverage matrix; two dashboards ("Dashboard 1 — DEM
   Cloud & Historic Overlays", "Viable Combinations") in
   `dashboards/tableau/dem-model-vs-reality.twb` (renamed from
   `dem-overview.twb`), plus a `-public` twin
   (`dem-model-vs-reality-public.twb`, plus an 800×1200 `…web` variant
   for the site) on Tableau Public fed from a
   CSV export of `unified_observations`.
   Remaining polish (from the workbook review; not re-audited since the
   cosmetic-edit / palette commits — re-check which are still open):
   - Unify event color/shape encodings between the scatter and the map.
   - ~~Trend line: per-color or remove~~ — removed from the `-public`
     twin (2026-08-17); the desktop `.twb` still has the pooled OLS line.
   - ~~Map-only non-null `latitude` filter~~ — already a worksheet filter
     on the Event Map sheet in both workbooks (since 2026-06-09); promote
     to a datasource/context filter only if the query cost is measured.
   - Title zone width; exhaustive `Point Color` CASE; `'0 none'` coverage bucket.
2. ~~**Dashboard 2 — DEM response curves** (family 2)~~ — **built &
   published** (built 2026-06-17, on Tableau Public 2026-06-25):
   "DEM Response Curves" dashboard in
   `dashboards/tableau/dem-response-curve.twb` — `Driver` / `Response` /
   `Condition By` parameters switch the x-axis (`Slip` / `Magnitude`),
   y-axis (`Scarp_Height`, `DZW`, `Scarp_Dip` or `Us - Ud`) and hue
   (`Driver Value` / `Response Value` / `Condition` calcs); `-public`
   twin (`dem-response-curve-public.twb`, plus an 800×1000 `…web`
   variant) fed from the **local** CSV export of the `dem` view
   (`dist/csv/dem.csv` — the early Drive-CSV handoff is retired).
   - ~~Dropped from the original spec: the `VDHW` response — add it here
     or fold it into Dashboard 4~~ — resolved: folded into Dashboard 4,
     whose regressions plot `VD_HW` against slip.
3. ~~**Dashboard 3 — Per-event field statistics** (family 5)~~ — **built
   & published** (2026-08-01/02): two dashboards in
   `per-event-box-plots-public.twb` (a **public-only** workbook, no
   desktop twin): "Per-Event Boxplots — Model vs Field" (DEM
   distribution above the comparable field measure, shared axes,
   800×1200) and "VS & SURE" (1200×1200, plus an 800×2000 `…web`
   variant) with an event map and a per-panel event filter. Notable
   calls: fixed **log** width axis showing the full unrestricted field
   range — a documented deviation from the paper's 50 m selection
   criterion — principal-rupture + positive-value filters, magnitude
   labels via `unified_observations`. Populations, filters and axis
   decisions pinned in `notes/dashboard-3-build-spec.md`.
   - ~~Switch the width panel to the paper's 50 m criterion by default,
     with a toggle for the values beyond it~~ — **DONE 2026-08-26,
     rev 1.7** (decided 2026-08-20 in the author review: "we can safely switch it
     to 50 m and give a toggle on/off for the additional values outside
     that range that are likely due to distributed deformation").
     Boolean parameter `Show widths > 50 m` (default False, shown as
     *Paper's criterion (< 50 m)* / *All field widths*), `Keep FZW Row`
     filter on the FZW sheet only, control card on the Model-vs-Field
     dashboard (title off), axes untouched — shared fixed log 0.01–2,000.
     Restricted = the Fig.-13c window (13 rows, Kaikoura absent);
     toggled = 463 rows / 4 events. Site prose, dev twin and build spec
     were rewritten in the same pass (2026-08-25). The workbook's
     **default view on Tableau Public moved to
     `Per-EventBoxplotsModelvsField`** (was `…VSSUREweb`) — kept
     deliberately, since the toggle lives there; embeds unaffected.
     Deployed with PR #11 (merged 2026-08-27).
4. ~~**Dashboard 4 — Regression & inference** (family 6)~~ — **built &
   published** (2026-08-04): "Slip Regression & Kern Inference"
   (800×850) in `dem-slip-regression-public.twb` (**public-only**
   workbook). Dual axis over a 3-way CSV union: DEM cloud + seven
   per-dip black OLS fit lines (slopes ≈ sin dip) + Kern County stars
   that **slide between fit lines** via the `Kern Dip (measured: 30°)` parameter (renamed 2026-08-16)
   (20–70°, default 30°); dip checkbox filter and hover highlight. Fits
   computed in the pipeline, not the workbook (data-side work #2). Spec:
   `notes/dashboard-4-build-spec.md` (the click-by-click walkthrough
   in `notes/2026-08-04/` was retired 2026-08-15).
5. ~~**Dashboard 5 — Distributions & summary stats** (families 3 + 4)~~ —
   **built & published** (2026-08-15): "Distributions & Summary (web)"
   (800×1200, the only dashboard — a landscape twin was tried and
   dropped) in `dashboards/tableau/dem-distributions-public.twb`
   (**public-only**), fed from `dem.csv` + `historic_events.csv` in one
   union. Parameter-driven layered histogram (`Measure` × `Hue By` ×
   `Population`, per-measure bin widths) with per-measurement historic
   needles (LOD-sized, data-driven), plus the Fig-8 mean ± σ
   reconstruction (candidate populations pinned in
   `notes/dashboard-5-build-spec.md`). Spec: `dashboard-5-build-spec.md`.
   - **Fig-8 validation — code read 2026-09-10; sheet rebuild pending.**
     Kristen's two notebooks (sent 2026-08-26, now in `legacy/` as
     `DEM_slip_averages_figure - part {1,2}.ipynb`, with her rendered
     `Homogeneous_Heterogeneous_Averages_ScarpClass_FDHI.pdf`) settle O2:
     Figure 8 is **mean ± sample σ per 0.05 m slip increment** per scarp
     class — `s < Slip <= s + 0.05` on a 0.05 grid, `statistics.stdev`,
     NaNs dropped per measure — with a per-class polynomial fit over the
     bin means. Degrees, read off the 72 `np.polyfit` calls in cell 12
     (2026-09-16): **2 for scarp height and Us − Ud, all six classes**;
     **DZW 3 for the three plain classes, 4/5/4 for the Collapse ones**;
     **scarp dip 2 for the three plain classes, 5/4/4 for the Collapse
     ones** — so the range is 2–5, not 3–5, and the degree only varies
     between classes inside the Collapse panels. **Neither candidate A nor B**: the pooled per-class
     summary the published sheet shows is a different statistic. The
     `dem_slip_bin_stats` view (13th view; `dist/csv/dem_slip_bin_stats.csv`,
     555 rows) reproduces the notebook to 1e-9 (`tests/test_dem_slip_bin_stats.py`).
     **Shipped 2026-09-13** (rev 1.2): the `Mean ± σ vs slip` sheet joins
     the pooled panel on an 800×1400 dashboard, both retitled to name what
     they summarise. Two departures, both flagged for the author team: the notebook trims
     each class to a hand-picked starting `s`, and reads
     `Convert_Scarp_Dip` from an older table vintage
     (`4_05_24_homogeneous_heterogeneous.csv`) that `DEM_dataset.csv`
     lacks — we use `Scarp_Dip`. Remaining: Michael rebuilds the sheet
     as mean-vs-slip with ±σ envelopes (`internal/PLAN.md`), then the
     site caveat changes from "reconstruction" to "per the original
     code". The earlier text below is kept for the record. She wrote:
     the two parts "make the required dataframes, process the averages and stdev
     per increment of slip, and then group the data into additional
     subgroups", with Figure 8 itself in the final subsection of part 2.
     Her phrase *per increment of slip* pointed at the all-stages
     population (candidate A, the shipped default) rather than final-state
     per trial, but that was an inference from the description and the code
     decided it. Read it, match the population and binning, then either
     drop or sharpen the "this is a reconstruction" caveat on the
     Distributions page. Figure 8 itself (and Fig. 15, whose Kern needles
     D5 follows) sit in the local `legacy/` folder as the visual check.
6. ~~**Static-image embedding**~~ — **done 2026-08-26**: the six
   illustrations went on `figures.md` with the Sage-form citation and a
   figures-specific reuse notice, linked from the crosswalk on `paper.md`;
   the site's open-access framing was narrowed to the typeset article.
   **Amended 2026-10-12**: Figures 1–2 embed third-party photographs and
   are withheld while the author team confirms the terms — the page
   describes them and keeps their anchors; Figs. 3–5, 7 stay up. State
   and restore recipe under "Decisions made". Andreas's light-adaptation
   idea stays deferred. The plan as it stood on 2026-08-20 is kept below.
   (Was lowest priority while rights were unknown.)
   - **Rights: granted, with conditions.** Kristen established from Sage's
     Green Open Access policy that figures from the **Accepted Manuscript**
     may be posted on any website; Andreas confirmed the reading. She sent
     all fifteen pre-typeset figures. The conditions — Accepted Manuscript
     only (never the typeset PDF), free access, non-commercial /
     no-derivatives terms for site users, and a full citation with every
     figure in Sage's stated form — are written out in
     `subprojects/mkdocs/DEPLOY.md` → Figure reuse. Read that before
     building anything here.
   - **Scope: the six non-chart illustrations — Figs. 1, 2, 3, 4, 5, 7.**
     The rule is the clean one `chart-families.md` already implies: every
     *data chart* in the paper is a dashboard, every *illustration* belongs
     on the paper page. The nine data charts stay unpublished — the five
     dashboards are their replacement, and reproducing them would both make
     the site a copy of the paper and pull against the citation notice
     asking readers to cite the paper rather than the site.
     Note this **adds Figs. 3 and 4**, which the crosswalk already lists as
     context illustrations but which never got a placeholder — an
     inconsistency this pass fixes.
   - **Value order** (if the work is split): Fig. 5 (defines the measured
     quantities every dashboard plots — the glossary does this in prose
     today) → Fig. 2 (the six scarp classes are the colour encoding
     site-wide) → Fig. 3 (what a DEM experiment physically is) → Fig. 7
     (illustrates the `Set` control D2 and D5 expose) → Fig. 1
     (motivation: why surface rupture matters) → Fig. 4 (weakest; closest
     to what the dashboards already do).
   - **The work**:
     1. Get the files off Kristen's Drive onto the laptop. All six are
        `.eps` vector; `gs` and `convert` are already installed there.
        Fig. 1 is photographs, so it carries embedded raster and needs
        sensible downsampling; Fig. 5 is a 9 MB source.
     2. Decide the committed format and where it lives — the old plan of
        PNGs in `dashboards/tableau/images/` is **dropped**; these are site
        assets, so `subprojects/mkdocs/docs/` is the home. Watch page
        weight: the site already carries five Tableau embeds.
     3. Replace the four `!!! warning "*Image pending rights
        confirmation*"` blocks in `docs/paper.md`, and add blocks for
        Figs. 3 and 4.
     4. **Attribution and licence plumbing** — the part that is easy to
        under-do. Every figure needs the Sage-form citation beside it, and
        the site needs a figures-specific licence notice: the `copyright`
        line in `mkdocs.yml` currently reads "Dashboards and pipeline
        released under Apache-2.0; the underlying paper is not open
        access", which will be both incomplete and misleading once figures
        appear under NC/ND terms.
     5. Revisit the site's "not open access" framing. It is still true of
        the *typeset* article and must stay accurate, but the blanket
        "reproduces no figures and no extended text" on `index.md` and
        `paper.md` becomes wrong. The distinction to carry: accepted
        manuscript shareable, final published version not.
   - **Deferred**: Andreas's suggestion to lightly adapt the figures for
     site context. Weigh against the fact that an adapted figure is no
     longer the Accepted Manuscript figure whose reuse the policy covers.

Rough estimate: 1–2 sessions per dashboard; the regression dashboard
(#4) carries the data-side lift.

## Data-side work

Additions to `subprojects/python/src/eps_ground_rupture/views.py`,
re-ordered to match the build order:

1. *(for #3)* ~~**`magnitude` in `unified_observations`**~~ — **done**
   (2026-07-31): FDHI per-measurement Mw (−999 sentinel nulled), Kern
   pinned to 7.36, SURE looked up from `config.SURE_EVENT_MAGNITUDES`
   (NBSP-normalized names), DEM NULL. Dashboard 3 gets event labels;
   Dashboard 1 can now gain a magnitude filter.
2. *(for #4)* ~~**`dem_regression` view**~~ — **done** (2026-08-02…04),
   and grew into three views: `dem_regression` (per-dip
   `regr_slope/intercept/r2`; slopes land on sin dip),
   `dem_regression_lines` (two endpoints per dip, for drawable fit
   lines) and `kern_inferred_slip` (the 16 Kern verticals
   back-projected through every dip's fit). SQL-only as planned; Athena
   twins alongside; coefficients pinned by
   `tests/test_regression_views.py`. The optional `Scarp_Height ~ DZW`
   fit was never needed.
3. *(for #5)* ~~**`historic_events` view**~~ — **done** (2026-08-15),
   with a grain revision against nb2 ground truth: **one row per field
   measurement**, not per event (`for x in df_KernNew["DZW"]:
   axvline(x)` — the notebook draws every measurement). Three arms
   (fdhi_measurements / sure / kern_combined), per-column sentinel
   filters, row kept when either measure survives; 2,616 rows pinned by
   `tests/test_historic_events.py`. Optional-table semantics (needs the
   raw-flatfile lane), Athena twin alongside.
4. ~~*(optional)* **`dem_with_bands` view**~~ — skipped (2026-08-15):
   the `fault_dip_band` column (`20–30`, `30–40`, …) is the `Fault_Dip
   Band` calculated field in `dem-distributions-public.twb` instead
   (defined, not yet on a shelf); no view needed.

## Tableau-side scaffolding

- **Calculated fields**:
  - `Source / Event` and `Event` — exist; **consolidate to one** (they
    currently carry conflicting color/shape palettes; see workbook review).
  - `Fault_Dip Band` — exists (Dashboard 5, unused so far); buckets the
    integer dip into ranges for facets.
  - `Scarp_Class Family` — exists (Dashboard 5, unused so far); strips
    the ` Collapse` suffix to collapse `Monoclinal` / `Monoclinal
    Collapse` into one group when desired — not yet offered in `Hue By`
    (see design-review 2026-08-16).
- **Parameters**:
  - `Color By` — exists; make its CASE exhaustive and consider adding
    `Cohesion` / `DEM Set` members.
  - `Row By` / `Col By` — exist (drive the Combinations matrix); reuse
    the same pattern for Dashboard 2's response-curve grid.
  - ~~New for Dashboard 2: an `X Driver` parameter~~ — built as the
    `Driver` parameter (+ the `Driver Value` calc) in
    `dem-response-curve.twb`.
- **Color palettes**: align to the legacy figure where readable:
  - Monoclinal: `#009ffa`; Pressure Ridge: `#f47820`; Simple: `#ed2024`;
    each `_Collapse` variant a darker shade of its parent.
  - Event overlays: distinct from any DEM hue (black/white fills, star
    shapes).

## Publication, citation and hosting (opened 2026-08-20)

Not dashboard work, but it now gates how this project is referenced, so it
belongs in the same plan.

- ~~**Citation notice**~~ — **done** (2026-08-18/20). Every site page
  carries a "How to cite" button opening a modal: "Please cite as:" with
  the *Earthquake Spectra* reference, a pointer to the DesignSafe deposits
  and the field compilations, and an explicit line that a DOI for the site
  or its code identifies the *software* and does not replace those
  citations. Wording single-sourced in
  `subprojects/mkdocs/docs/includes/cite.md`; markup pattern in
  `subprojects/mkdocs/EMBEDS.md`. This is what turned the DOI question from
  a "no" into a "yes" — Kristen's hesitation was precisely that people would cite the
  dashboards instead of the papers.
- ~~**Add the SRL paper to the citation list**~~ — **done 2026-09-10**:
  Chiama, Plesch & Shaw (2025), *SRL* 96(6), 3473–3489, DOI
  10.1785/0220250173 (verified against the PDF and Crossref), in
  `cite.md`, the Data page and README, marked as related work — not a
  source for anything currently on the site. Kristen, 2026-08-20: "maybe
  also list the SRL paper as additional information for now until we decide
  whether or not to post the 3D Case 1–3 models."
- **DOI for the code and site — approved in principle; route decided
  2026-10-12: Zenodo, fed by a GitHub release (see "Decisions made").**
  Kristen: "I think it would be valuable to add a doi to cite this code so
  users have full access for reproducibility and to set up their own
  interpretations." The two routes that were on the table:
  - **Zenodo** — Andreas's stated preference ("if RC can manage the
    setup"), and Michael's; mints a DOI from a GitHub release, which suits
    a repo that already builds the site and the data. Gives a concept DOI
    that always resolves to the latest version plus per-version DOIs.
  - **DesignSafe** — keeps everything beside the raw modelling data, but
    Kristen flags it is "really slow to push an update or new version now
    due to the large volumes of data we posted previously". She offered to
    follow up on either route.
  Practical prerequisites: tags v0.2.0–v0.2.2 exist, but **there is no
  GitHub release yet**, so the first release is the trigger — decide its
  contents and version before cutting it. `CITATION.cff` and `.zenodo.json`
  are at the repo root since the software-citation decision of 2026-10-12
  (GitHub renders the first, Zenodo reads both).
- **Hosting the processed tables — decided in substance 2026-08-20 (see
  "Decisions made", Release data: the plotting CSVs ship in the GitHub
  release).** Andreas's answer stands: he agrees "the plotting data should
  be hosted in a more addressable space in addition to Tableau", all
  options acceptable, **Zenodo preferred**. Raw modelling data stays on
  DesignSafe. What remains open is the deposit step that gets the released
  CSVs into Zenodo itself (the GitHub integration archives only the source
  archive) — the preferred answer is a Zenodo dataset record, decided with
  the first release. The standing `TODO.md` item about automating raw-input
  fetching ("mirror the inputs on Zenodo, or script the UCLA Dataverse
  download") stays open and separate; raw data staying on DesignSafe pulls
  toward the scripted-download option.

## Ground Rupture Explorer — owner actions (opened 2026-10-30)

The owner's to-do list for the Ground Rupture Explorer, the scenario
explorer that `docs/app/` specifies (updated 2026-11-01). The work
runs in the two phases of
[ADR-0017](../docs/adr/0017-unadvertised-prototype-before-public-release.md):
**Phase 1** builds the application and deploys it, with
its first data vintage, as an unlisted prototype at the site's final
address for the research group to try, under the current licensing
stated as an assumption; **Phase 2** records the research group's
answers, pins the vintage under the confirmed terms, and cuts the
v0.4 release; the scenario page's activation moved past v0.4.0, and
your deploys continue until the release merge (PDD D-54; ADR-0017,
amendment of 2026-11-12). By your decisions of 2026-11-01, `dev-v.0.3.x`
carries the design only and, after your commit accepting the DDD and
the IP, merges into `main` as the design state, tagged `v0.3.0` with
no GitHub release (OA-18); the implementation then runs on
`dev-v.0.4.x`, created from `main` (OA-19): every task pull request,
and your commits for the actions below, land there, and `main`
receives the implementation once, with the release merge (T-65).
Pull requests and pushes to `dev-v.0.4.x` build and check without
deploying; you deploy it by manual runs of the Companion site
workflow while the `github-pages` environment admits it, from OA-20
— the first run is T-54's — until you remove the branch after the
release merge (OA-21 retired 2026-11-12; T-65, step (8)), so from
T-54's run until the release the live site serves its build while
`main` stays at the design state. After the release,
`dev-v.0.5.x`, created from `main`, takes every later change.
Each bullet gives the action's ID, phase, what it is, the task it must
precede, and its status. The record each action leaves and the check
the tasks run on it are in
[IP §4 — Owner and research-group actions](../docs/app/ip.md#4-owner-and-research-group-actions).
Task statuses follow the IP's Task format: the owner's commit
accepting the DDD and the IP sets `Accepted (YYYY-MM-DD)` on each body
it accepts, and a task's `Done (YYYY-MM-DD)` rides in its last pull
request — in the next one merged when its Done-when ends after that
merge — recorded by the owner's merge into `dev-v.0.4.x`, or for T-65
into `dev-v.0.5.x` (OA-9), with no separate commit.
The step-by-step walkthroughs are the owner's dated notes, local and
not committed: `notes/2026-10-30/aws-terraform-walkthrough.md` for
the AWS and Terraform steps and
`notes/2026-10-30/owner-actions-walkthrough.md` for the owner
actions. OA-15, a private scratch repository for the publication
drills, is retired: the drills run against a stub `gh` instead.

- ~~**OA-11 — Release immutability**~~ (Phase 1; before T-18, the
  first data publication) — **done 2026-10-30**:
  `gh api repos/HarvardRC/eps-ground-rupture/immutable-releases`
  returns `{"enabled":true,"enforced_by_owner":false}`.
- ~~**OA-17 — Accept ADR-0017**~~ (Phase 1; before T-18 and T-54, the
  prototype deployment) — **approved 2026-10-31**, recorded by your
  commit `78e2d35` of the ADR's status and its index row on
  `dev-v.0.3.x`, which reaches `main` with the design-state merge
  (OA-18) and `dev-v.0.4.x` with its creation (OA-19). The sweep of
  its other Proposed mentions, its "(Proposed)" labels included, is
  made in the HLDD, `docs/adr/README.md`, the DDD, the IP,
  `docs/app/ddd-review.md`, and this file.
- ~~**OA-18 — Design state on `main`**~~ (Phase 1; once your commit
  accepting the DDD and the IP is on `dev-v.0.3.x`, before OA-19 and
  every task) — **done 2026-11-02**: `v0.3.0` tags the merge commit
  `5dcadfb`, dated 2026-11-02 and an ancestor of `main`. The original
  action follows. Merge `dev-v.0.3.x`, which carries the design
  only, into `main` by a merge commit, as `dev-v.0.2.x` was merged,
  and tag that commit `v0.3.0` — a plain git tag, no GitHub release.
  No page, site configuration, or docs-toolchain pin changes, so the
  push run it starts republishes the same site; `CITATION.cff` and
  `.zenodo.json` keep 0.2.0 until v0.4.0. `main` then takes no other
  merge until the release.
- ~~**OA-19 — Create `dev-v.0.4.x`**~~ (Phase 1; after OA-18, before
  every task) — **done 2026-11-02**: the branch exists with `v0.3.0`
  as an ancestor (OA-19's check exits 0), and its first own commit,
  `622203b`, is dated 2026-11-02. The original action follows. Create
  `dev-v.0.4.x` from `main` and push it; every task branch starts
  there, and every task pull request targets it.
- ~~**OA-1 — Data-terms record**~~ (Phase 1, then Phase 2; before
  T-18, then T-63) — **recorded**: Phase 1 with T-18's first vintage
  (2026-11-03); Phase 2 on 2026-11-08, the line
  `Confirmed: 2026-11-08` in `data/REDISTRIBUTION.md`, landed with
  OA-13's texts. The Phase-1 instructions follow for the record.
  Phase 1: commit, on `dev-v.0.4.x`,
  `data/REDISTRIBUTION.md` stating that the licensing decision is
  deferred to Phase 2 (ADR-0017; OA-13)
  and, as an assumption, the current terms — code Apache-2.0, prose
  CC BY 4.0, derived data exports CC BY 4.0 with per-source
  attribution — with this one line, exactly, as `docs/app/ddd.md` §4.2
  step 1 spells it out:
  `Assumed YYYY-MM-DD: code Apache-2.0, prose CC BY 4.0, derived data exports CC BY 4.0 with per-source attribution — pending research-group confirmation`;
  and add lines naming the file to `README.md` and `LICENSE-docs`.
  The file also holds one terms line per source — DEM, FDHI, SURE,
  Kern County — in the form of `docs/app/ddd.md` §4.4 (Vintage
  terms), recording only what is known: the license or written
  permission found, with the `https://` URL of the page that states
  it, or `not established (checked YYYY-MM-DD)` with the source's DOI
  URL. As found on 2026-10-31: SURE 2.0 is CC BY 4.0
  ([10.5281/zenodo.7020265](https://doi.org/10.5281/zenodo.7020265));
  the DEM experiments are under the Open Data Commons Attribution
  License (ODC-By), which DesignSafe states for both publications
  ([10.17603/ds2-xpq0-gw80](https://doi.org/10.17603/ds2-xpq0-gw80),
  [10.17603/ds2-gfsj-pp60](https://doi.org/10.17603/ds2-gfsj-pp60));
  Kern County has the compiler's written permission of 2026-09-18,
  which [`docs/datasets.md`](../docs/datasets.md) records; and the
  FDHI flatfile
  ([10.25346/S6/Y4F9LJ](https://doi.org/10.25346/S6/Y4F9LJ)) is under
  CC0 1.0, as its UCLA Dataverse dataset page states. No source is
  excluded: a missing line stops T-18's upload, a `not established`
  line does not. Phase 2: once the
  research group confirms, replace the `Assumed` record line by
  `Confirmed: YYYY-MM-DD` (with OA-13).
- ~~**OA-10 — Ruleset on `dev-v.0.4.x` and `main`**~~ (Phase 1; after
  T-23 has run once, before T-54) — **done (verified 2026-11-12)**:
  the active ruleset "Required checks" targets `main` (the default
  branch) and `dev-v.0.4.x`, requiring the checks `pytest`,
  `webapp-test`, `webapp-bundle`, `build` and `links`, not strict,
  with the admin bypass Always allow and no linear-history rule. The
  original action follows. One ruleset targeting
  exactly `dev-v.0.4.x` and `main`, never a `dev-v.*` pattern:
  required checks `pytest`, `webapp-test`, `webapp-bundle`, `build`
  and `links`; not strict; admins may bypass, in the bypass mode
  Always allow, so your record commits may land directly on
  `dev-v.0.4.x`; no linear-history rule, since the pointer merges into
  `dev-v.0.4.x` and the release merge into `main` are merge commits.
  After the release, `dev-v.0.5.x` joins its targets.
- ~~**OA-20 — Let `dev-v.0.4.x` deploy**~~ (Phase 1; before T-54) —
  **done (verified 2026-11-12)**: the deployment-branch policies of
  the `github-pages` environment print `["dev-v.0.4.x","main"]`. The
  original action follows. Add `dev-v.0.4.x` to the deployment
  branches of the `github-pages` environment, which admitted `main`
  alone on 2026-11-01. Pull requests and pushes still never deploy
  from it; a manual run of Companion site on `dev-v.0.4.x` does, the
  first being T-54's.
- **OA-9 — Owner-run tasks** (both phases) — open. Phase 1: run T-18,
  merge T-54 and deploy it with a manual run of Companion site on
  `dev-v.0.4.x`, then share the page's address with the research
  group. Phase 2: run T-63 (release vintage), T-64 (rollback
  rehearsal) and T-65 (the release, which ends by creating
  `dev-v.0.5.x`). In both, merge every task's pull request into
  `dev-v.0.4.x`, whose push runs build and check without deploying;
  the merge that carries a task's Done cell records it. Only T-65's
  release merge goes into `main`.
- **OA-8 — Photograph permissions** (either phase; before any
  third-party photograph enters a deploy or the release archive) —
  open; the MVP ships none (the media index is P2).
- ~~**OA-21 — Stop deploying `dev-v.0.4.x`**~~ (Phase 2; after T-64,
  just before OA-3's commit) — **retired 2026-11-12, unexecuted**: you
  dropped the pre-release deploy stop (PDD D-54; ADR-0017, amendment
  of 2026-11-12). Your manual runs keep deploying `dev-v.0.4.x` until
  the release merge; after the merge you remove the branch from the
  `github-pages` environment (T-65, step (8)).
- ~~**OA-3 — Liability text**~~ (Phase 2; after OA-21, before T-52 and
  T-55) — **done 2026-11-09** (commit `ee80547`; the D-10 text stands
  in PDD §5.1 and both disclaimer blocks). The original action
  follows. Author or source the text of
  [D-10](../docs/app/pdd.md#1-decision-register) (Liability-limitation
  text referenced by CR-4) and land it in one dated commit on
  `dev-v.0.4.x`, the first of the release-branch order, replacing the
  PDD §5.1 placeholder in the PDD and in `scenario.md`.
- **OA-2 — Kern County decision** (Phase 2; research group; before
  T-48, the Kern preset; until 2026-11-06 also before T-63, the
  release vintage) — open:
  [D-6](../docs/app/pdd.md#1-decision-register) (Kern County
  field-data group and principal-width rule), recorded in a dated PDD
  commit that sets the D-6 row to `Decided (YYYY-MM-DD)`. Until
  2026-11-06 the release waited for it: your release-scope
  amendment of that date (PDD D-49) — the record IP §3 prescribed,
  taken as product owner, with D-6 as reason, not authority — is
  cited by the IP's §3 Record of 2026-11-06, so T-48 left the
  dependencies of T-65, the release, and OA-2 left T-63's. D-6,
  still open, gates only the example's post-MVP return (ADR-0017
  amendment of the same date); its record and check stay in
  [IP §3 — Gates and release sequence](../docs/app/ip.md#3-gates-and-release-sequence).
- **OA-14 — Field-overlay default set** (Phase 2; with the research
  group; before T-55 and T-63) — open. Record per field source the
  members of [D-18](../docs/app/pdd.md#1-decision-register)
  (Field-overlay default set and per-source analogue map) as Decided
  in a dated PDD commit. Off the v0.4 release path since 2026-11-09:
  you moved FR-O5 to P2 (PDD D-53), so this waits for the overlay's
  return after the MVP.
- ~~**OA-13 — Final licensing texts**~~ (Phase 2; with the research
  group; before T-63) — **recorded 2026-11-08**: ODC-By 1.0 for the
  DEM-derived data exports, as the DEM licence's section 4.2(a)
  requires, and CC BY 4.0 for the field-data export, charts, and
  reports (ADR-0017's amendments of 2026-11-06 and 2026-11-08), in
  `data/REDISTRIBUTION.md` and `README.md`; the release vintage,
  T-63, carries it. The original action follows. The licensing decision
  that ADR-0017 defers:
  the terms under which the project offers the derived data exports,
  and whether each source's terms permit redistributing data derived
  from it, one named input being §4.2(a) of ODC-By 1.0, the DEM
  experiments' license, which asks that a publicly conveyed derivative
  database be conveyed only under the terms of that license, against
  the assumed CC BY 4.0 of the derived data exports. It lands as the
  final per-source terms and attributions for DEM, FDHI, SURE and Kern
  County in `data/REDISTRIBUTION.md`, and the final `README.md` and
  `LICENSE-docs` wording, replacing the Phase-1 texts.
- ~~**OA-12 — Accept ADR-0016**~~ (Phase 2; before T-59, the reference
  measurement environment) — **approved 2026-10-31**: the on-demand AWS
  VM of
  [ADR-0016](../docs/adr/0016-performance-reference-environment.md);
  your commit `78e2d35` of the ADR's status and its index row on
  `dev-v.0.3.x` is the record, which reaches `main` with OA-18. Its
  sweep is made in the same files as OA-17's.
- ~~**OA-16 — Reference image ID**~~ (Phase 2; before T-59 completes)
  — **done 2026-10-31**: `ami-0d6dd9e8265d48906`, Canonical's
  `ubuntu-noble-24.04-amd64-server-20261023`, read with the `egr-perf`
  profile; T-59 writes it as the `ami_id` default.
- **OA-4 — Text approval** (Phase 2; research group; after T-52's
  glossary commit (T-55 left the order: PDD D-54) and once
  `dev-v.0.4.x` carries every task T-65 needs, before T-65's release
  merge) — open. Commit
  the dated record `docs/app/approvals/sc7-YYYY-MM-DD.md` of
  [SC-7](../docs/app/pdd.md#101-success-criteria) (scientific
  sign-off), naming the approved texts, the `data_tag`, and the
  `app.js` and `app.css` SHA-256s; a later change to any of them needs
  a new record.
  [Kristen’s December reply](research-group-questions.md) says that
  the geometric relationship was what was originally intended and is
  the easiest to use in field investigations. It also answers on dip
  terminology, the SURE comparison label and the availability of the
  two case studies. It allows keeping the negative-height note but
  does not say whether the note covers the larger negative heights, or
  what causes them. She still needs to check the language. Include
  these edits and that open question in the next wording review. Open
  since 2026-12-31, for the same review: which particle size to quote.
  See
  [briefing question 6](research-group-questions.md#6-what-should-a-reader-understand-from-a-negative-scarp-height)
  (What should a reader understand from a negative scarp height?).
  The owner chose to include the unlisted course for review in
  0.4.1 with a notice and disclaimer. Also check the
  [course review inventory](../docs/app/morphology-review.md) and
  record the [release scope and approvals](../docs/app/release-checklist.md#course-review).
- **OA-5 — Release-time checks** (Phase 2; T-61's budget evidence and
  T-65) — open. Run the browser lane, the reference measurement on the
  AWS VM, the manual engine and mobile pass, and the walkthroughs with
  human reviewers, a product-naive engineer among them. Their scripts,
  T-62, wait for your product decision under
  [D-21](../docs/app/pdd.md#1-decision-register) (Success criteria and
  acceptance walkthroughs), recorded in
  [PDD §10.3 — Acceptance walkthroughs](../docs/app/pdd.md#103-acceptance-walkthroughs):
  the scenario each walkthrough of
  [US-2](../docs/app/prd.md#us-2-pipeline-crossing) (Pipeline crossing)
  and [US-3](../docs/app/prd.md#us-3-design-review) (Design review)
  drives, and the consultant's reported scarp height for US-3. The
  measurement needs the AWS setup that exists since 2026-10-31, made
  by Claude at your request in the account of the parked Athena work:
  the `egr-perf` identity with the policy `egr-perf-reference`, its
  local profile, `egr.perf.awsProfile` in
  `~/.gradle/gradle.properties`, and the reference network of
  `docs/app/ddd.md` §7.6, every resource tagged
  `Purpose=perf-reference`, `School=EPS`,
  `Project=eps-ground-rupture`, and `Stakeholder=John Shaw` (inventory:
  Part A of `notes/2026-10-30/aws-terraform-walkthrough.md`); a run
  that completes destroys its VM, pass or miss, and a failed run keeps
  it until `webappMeasureDestroy`. Claude runs the reference
  measurements and their cleanup when you ask, with your `egr-perf`
  profile; the records and checks stay as IP §4 defines them. A run
  that misses a budget, its VM destroyed all the same, is recorded as
  a failure of release-checklist item 5 and reported to you at once;
  an obvious improvement that sacrifices no functionality is made by
  default, before any other remedy and also when every budget is met,
  and one that would change specified behavior or a DDD decision comes
  to you as a proposal.
- **OA-6 — Zenodo** (Phase 2; before T-65) — open. Two decisions,
  each its own line in `docs/app/approvals/zenodo-YYYY-MM-DD.md`,
  which T-65 checks before it cuts the release: software archiving —
  enable the Zenodo GitHub app (needs HarvardRC org-admin) or defer
  it, with a reason — and the data deposit — a Zenodo dataset record,
  or defer it, with a reason (see "Publication, citation and
  hosting").
- **OA-7 — First release** (Phase 2; before T-65) — open. Its version
  is now 0.4.1, superseding the original 0.4.0 target. Record its contents
  on `dev-v.0.4.x` as `docs/app/approvals/release-YYYY-MM-DD.md`, with
  the line `Version: 0.4.1`, before T-65 begins: its step (1) checks
  the record. If GitHub refuses to reuse the software tag after a
  deleted draft release, a new record names the next patch version.
  Tags v0.2.0–v0.2.2 exist, and OA-18 adds the plain tag `v0.3.0`; no
  GitHub release yet.
- **December change — approval** (Phase 2) — open. Review and approve
  the product decision of the change that applies the research group’s
  December reply,
  [PDD D-57](../docs/app/pdd.md#1-decision-register) (Offset
  conversion and field interpretation following Kristen’s December
  reply), and
  [ADR-0023: Estimate slip from fault geometry](../docs/adr/0023-geometric-offset.md).
  The record lists five open points to answer, among them whether
  the displayed version changes before the change is deployed.
- **December change — republish three workbooks** (Phase 2; no later
  than the site deploy that carries the change) — open. Republish the
  three edited Tableau Public workbooks: Distributions, Model vs
  reality and Per-event boxplots. Until then the pages’ new SURE
  warnings sit above charts with no source on hover; the Model vs
  reality chart still shows the old axis title; the Distributions
  dashboard still shows the old control name, not the “DZW field
  range” its page now names; and the per-event dashboard’s axis still
  reads “Fault-Normal Component (m)”. Its workbook file now has
  “Fault-Normal Horizontal Component (m)”. When republishing, check
  the following. The new SURE explanation must be visible: in the
  Model vs reality workbook it was written into a worksheet caption
  that the dashboards do not display. Hovering over a SURE mark and
  over a width observation must show its source and quantity. On Model
  vs reality the field marks must have a different shape for each
  earthquake, and the `Source` filter must be on the dashboard, as its
  page now says; those statements rest on the workbook file and the
  previews saved inside it, not on a look at the published dashboard.
  Its `Event` shape legend, which the workbook file gives little room,
  must be readable. The longer per-event axis title must not be cut
  off.

## Ground Rupture Explorer — P2 display preferences (decided 2026-11-03)

- **Display preferences** — scope decided; detailed behavior and
  implementation pending. A standalone reader setting controls what
  is shown and the display size and layout it should fit. It serves
  small laptop windows as well as later tablet and phone views in
  the existing application. It is independent of scenario selection
  and does not change scientific precision or chart-image export
  resolution. There is no decision limiting it to two fixed views
  or requiring automatic device selection. The product requirement
  is [PRD FR-G6](../docs/app/prd.md#fr-g6-display-preferences-p2);
  [PDD §4.9](../docs/app/pdd.md#49-display-preferences-fr-g6-p2)
  records the agreed behavior and remaining choices. P2 is the
  priority after the MVP, distinct from its Phase-2 public release.
  The design and execution prerequisites are recorded in
  [DDD §9](../docs/app/ddd.md#9-deferred-and-out-of-scope) and
  [IP §5](../docs/app/ip.md#5-parked-capabilities-p2p3).
- **Temporary measurement window** — retain 1280 × 1080 CSS px so
  the current first-result measurement includes both chart and
  statistics table, as
  [PDD §9.1](../docs/app/pdd.md#91-performance-budgets-d-9-proposed)
  and [DDD §7.6](../docs/app/ddd.md#76-performance-and-compatibility-measurements)
  specify. This does not raise the supported minimum window size or
  demonstrate that the current view fits a small laptop. The P2
  views must be accepted at their own declared target sizes.

## Decisions made

- **DOI route (2026-10-12, author team)**: **Zenodo, fed by a GitHub
  release** — not DesignSafe. Enabling the Zenodo GitHub app needs
  org-admin on HarvardRC.
- **Software citation (2026-10-12, author team; order amended
  2026-10-13)**: all four named as **authors** — Chiama, Plesch,
  **Bouzinier, Shaw** — with **Bouzinier also the maintainer**. Shaw takes
  the final position; Bouzinier's affiliation is **University Research
  Computing, Harvard University**, matching the departmental form used for
  the other three. Recorded in `subprojects/python/pyproject.toml`,
  `CITATION.cff` and `.zenodo.json`. The paper's own author list is
  different and unchanged; the software record is not the paper.
- **Paper figures (2026-10-12)**: Figures 1 and 2 embed third-party
  photographs (Fu 2011, Chen 2001, Lee 2001, Li 2010, Nicol 2018, Armenia
  IGS). **Withheld from the site** while the author team confirms the terms
  — described in full on `figures.md`, with the `#fig-1` / `#fig-2` anchors
  kept alive so cross-links still resolve, but not reproduced. Figures 3,
  4, 5 and 7 are the authors' own schematics, carry no outside credits and
  are unaffected.

  The release and the Zenodo deposit were never at risk: `.gitattributes`
  marks `subprojects/mkdocs/docs/images/fig-*` `export-ignore`, so no
  figure reaches a `git archive` tarball (verified 2026-10-12 — zero
  `fig-*` entries). The removal is about what the *site* publishes.

  **Restoring them**, once permissions are cleared — both markers point at
  `750af9e`, the last commit carrying them:

      git checkout figures-pre-removal-v0.2.0 -- \
        subprojects/mkdocs/docs/images/fig-01-chi-chi.jpg \
        subprojects/mkdocs/docs/images/fig-02-scarp-classification.jpg

  then revert the prose in `figures.md` (two withheld notes, the intro
  count, the licence note), `paper.md` (two crosswalk rows), the three
  dashboard pages (the `.figure-pop` modal attributes) and the
  `figure-modal.js` doc comment. The branch
  `archive/figures-2026-10-12` is the same point; prefer the **tag**, since
  that branch is an ancestor of `dev-v.0.2.x` and so `git branch -d` would
  delete it without complaint.
- **3D lane (2026-10-12)**: **on hold.** Another topic takes priority once
  the release lane is closed. See "Open questions".
- **Engine (2026-06, historical)**: DuckDB via JDBC for the first pass.
  Superseded in practice — see "Engines in practice" below; DuckDB's
  live role is pipeline-side (views → CSV exports; ADR-0003, ADR-0006).
- **Layout source**: `unified_observations` view for cross-source plots;
  per-source views (`dem`, `fdhi_cleaned`, `sure`, `kern_combined`) for
  single-source plots.
- **Reference figure**: `legacy/FDHI-SURE-DEM-2D-3D-Scatter_ONLY.pdf`
  is the canonical visual target for Dashboard 1; paper Figs. 6, 8,
  13–15 anchor Dashboards 2–5.
- **Priorities (2026-06-10)**: after the response-curve dashboard (#2),
  build per-event boxplots (#3) and regression/inference (#4) ahead of
  the distribution/summary dashboards (#5). Static images last.
- **Tableau Public delivery (2026-07)**: Public can't connect to DuckDB
  or Athena, so each workbook has a `-public` twin fed from CSV exports
  of the views (`egr-csv`); the Google Sheets push (`egr-push-sheets`)
  also exists for `unified_observations` (the full `dem` view exceeds
  the Sheets cell cap). See `dashboards/sheets/README.md`.
- **Engines in practice (2026-07)**: the desktop workbooks connect to
  Athena (AwsDataCatalog, URC Dev; Terraform-provisioned)
  with local `.hyper` extracts; DuckDB remains the local fallback.
  Further AWS/Terraform work is parked, low priority — status and
  revisit triggers in `TODO.md` → Deployment.
- **Author-team review round two (2026-08-20)**: Kristen and Andreas
  answered the open questions from the 08-06 review. Settled: the byline
  is Kristen Chiama, Andreas Plesch, John H. Shaw; figure reuse from the
  Accepted Manuscript is granted under Sage's Green OA terms (see #6 and
  `DEPLOY.md`); Dashboard 3's width axis moves to the paper's 50 m
  criterion with a toggle (see #3); a DOI for the code is wanted, route
  still open; the 40.76 vs 45.8 m DZW discrepancy is left unresolved
  ("might have been cleaned from the dataset… could also just be a typo,
  let's leave it for now"). Still pending: the 3D decision (with John, by
  ~08-28) and a Zoom pass over the plots (she is free next week).
- **Release data (2026-08-20, author review; recorded 2026-10-27)**: the
  dashboards' plotting data — the exported CSVs — ships in the GitHub
  release that Zenodo archives, giving the data an addressable, citable
  home beside Tableau (Andreas's ask, supported by Kristen for
  reproducibility). The raw modelling inputs (FDHI, DEM, SURE) stay on
  DesignSafe and are cited by DOI. A release therefore carries the code,
  the plotting CSVs and `CITATION.cff`, and Zenodo mints the DOI from it;
  no release has been cut yet. The 3D tables are excluded for now: Cases
  1–3 are held pending Kristen and John's decision, and Case 4 is
  excluded as unpublished. One mechanic is open: the Zenodo GitHub
  integration archives only the tag's source archive — release assets
  are not picked up (zenodo/zenodo#1235) — and the plotting CSVs are not
  in the repository (`dist/csv/` is gitignored, ADR-0006), so CSVs
  attached as release assets reach GitHub but not the Zenodo record.
  Meeting the intent needs a deposit step of its own, most naturally the
  Zenodo **dataset record** already preferred under "Hosting the
  processed tables" — decide with the first release. The webapp's
  application exports live in release assets themselves, pinned from
  the repository by a committed manifest (ADR-0014, reworked
  2026-10-28; ADR-0012; `docs/app/hldd.md` §5.4, §10), and each
  software release attaches the current exports as its data asset
  beside the plotting CSVs.
- **Companion site (2026-08)**: MkDocs Material on GitHub Pages
  (ADR-0008, ADR-0009) embeds the published dashboards, so each
  workbook carries (or simply is) a vertically-laid ~800 px-wide
  dashboard for the embed — a `…web` variant where a landscape original
  exists (ADR-0007). Site source: `subprojects/mkdocs/`.

## Open questions

- [x] **Workbook structure**: resolved in practice (2026-06; amended
  2026-08) — one workbook per dashboard family. The June families keep
  desktop + `-public` twins (`dem-model-vs-reality`,
  `dem-response-curve`); the August families are **public-only**
  workbooks authored against the CSV exports directly
  (`per-event-box-plots-public`, `dem-slip-regression-public`,
  `dem-distributions-public`).
  Cross-dashboard filter actions would need tabs merged back into one
  workbook; revisit only if that need materializes.
- [ ] **3D DEM data**: `combinedCases123_v2.csv` (in `data/raw/` since
  2026-08-05, not yet ingested) and `combinedCase4_v2.csv` (still
  missing), both referenced by the prior owner's script. Until they're
  ingested, Dashboard 1 covers the 2D-DEM slice only. Tracked in
  `TODO.md`.
  **2026-08-20 — keep it out for now, but build for a later switch-on.**
  Kristen: "I think this is the right call for now, maybe make it easily
  accessible to turn on if needed later but let me discuss with John
  first. I'll let you know by the end of next week." So: no ingestion
  work yet, and avoid choices that would make adding the 3D arm expensive
  later. Her answer is expected ~2026-08-28 and also governs whether the
  SRL paper becomes a source rather than related work.
  **2026-10-27 — still held.** Per the author review (recorded under
  "Decisions made", Release data): Cases 1–3 stay held pending Kristen
  and John's decision, and Case 4 is excluded as unpublished; the 3D
  lane itself is on hold (2026-10-12, "Decisions made").
- [x] **Magnitude in `unified_observations`**: done (2026-07-31) — the
  view carries event `magnitude` (FDHI per measurement, Kern pinned,
  SURE via `config.SURE_EVENT_MAGNITUDES`), enabling magnitude filters
  on Dashboard 1 and labels on Dashboard 3.

## Related

- `notes/chart-families.md` — canonical chart-type inventory (this
  roadmap's build order references its family numbers).
- `dashboards/tableau/dem-model-vs-reality.twb` — Dashboard 1 + Viable
  Combinations (public twin: `dem-model-vs-reality-public.twb`).
- `dashboards/tableau/dem-response-curve.twb` — Dashboard 2 (public
  twin: `dem-response-curve-public.twb`).
- `dashboards/tableau/per-event-box-plots-public.twb` — Dashboard 3
  (public-only; spec: `dashboard-3-build-spec.md`).
- `dashboards/tableau/dem-slip-regression-public.twb` — Dashboard 4
  (public-only; spec: `dashboard-4-build-spec.md`).
- `dashboards/tableau/dem-distributions-public.twb` — Dashboard 5
  (public-only; spec: `dashboard-5-build-spec.md`).
- `subprojects/mkdocs/` — the companion site the dashboards embed into.
- `dashboards/duckdb/eps.duckdb` — DuckDB views file (pipeline-side;
  desktop Tableau can still connect to it directly).
- `subprojects/python/src/eps_ground_rupture/views.py` — view definitions.
- `TODO.md` — point-in-time chores (raw-FDHI cleaning, 3D DEM data).
- `docs/adr/` — locked architectural decisions backing this work.
