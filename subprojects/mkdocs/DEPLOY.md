# Deploying the companion site

**Live.** The site publishes at
`https://harvardrc.github.io/eps-ground-rupture/` via
`.github/workflows/mkdocs.yml` (GitHub Actions → Pages; Pages Source =
"GitHub Actions"; first successful deploy 2026-08-05).

The repository is public, so **GitHub Pages served from this repo** is the
chosen path (ADR-0009): no extra hosting, and the site rebuilds from the
same commit as the pipeline that produced its data.

## How to deploy

Until the first software release, the owner deploys the live site by
hand from the development branch. (A software release here means a
published GitHub release; a git tag alone is not one.)

- On GitHub: Actions → "Companion site" → Run workflow → set the branch
  box to `dev-v.0.4.x` → Run workflow.
- Or from a terminal in a checkout:
  `gh workflow run mkdocs.yml --ref dev-v.0.4.x`.

Choose `dev-v.0.4.x` every time. The branch box starts at `main`, and
the command without `--ref` also runs on `main`. A manual run on `main`
deploys too: until the release merge it would replace the live site
with `main`'s older design state, which has no Ground Rupture Explorer.

The run builds and checks the latest commit of `dev-v.0.4.x` that has
been pushed to GitHub. If every check passes, it replaces the live site
with that build, unlisted pages included. If a check fails, the live
site stays as it was. Afterwards, check under Actions that the run's
`deploy` job is green.

A run can also fail because a server refused a download, with nothing
wrong in the commit. The usual sign is a failed Gradle step (on
2026-12-23 it was Webapp checks) whose log contains "Received status
code 429 from server: Too Many Requests": Maven Central limits the
requests it takes from one network address, and GitHub's machines share
addresses. The live site stays as it was. Open the failed run, choose
Re-run jobs → Re-run failed jobs, and confirm; on a manual run, the new
attempt goes on to deploy if it passes. The workflow keeps Gradle's
downloads in a cache between runs, which avoids most of these failures.
A run that finds no saved copy it can use, for example after a change
to a Gradle build file or after a week in which no run used the copy,
has to download again and can still meet one
([DDD §6.3 — CI workflows](../../docs/app/ddd.md#63-ci-workflows),
Gradle download cache). If a Gradle step keeps failing when re-run and
nothing in the commit explains it, delete the saved copies — under
Actions → Caches, the entries whose names begin `setup-java-` — and run
again; that run downloads fresh ones.

Every such run publishes the eight-lesson course and its media. The
course plan asks for two checks before a run: the
[course review record](../../docs/app/morphology-review.md) and the
scope of redistribution
([Prepare and verify the eight-lesson morphology course](../../docs/app/morphology-ip.md),
step 19; see also [Eight-lesson course](#eight-lesson-course) below).

Do not merge into `main` just to deploy. That merge does deploy, but it
is the release merge, which comes after the release checks and
approvals
([ADR-0017 — An unadvertised prototype deployment precedes the public release](../../docs/adr/0017-unadvertised-prototype-before-public-release.md),
amendments of 2026-11-01 and 2026-11-12;
[IP T-65 — v0.4 release (owner)](../../docs/app/ip.md#t-65--v04-release-owner)).
From the release on, only `main` deploys, automatically on a push that
touches the paths the list below names: once the GitHub release is
published, the owner removes `dev-v.0.4.x` from the `github-pages`
environment (T-65, step (8)), which ends the manual runs on it.

## Publishing model

As [DDD §6.3 — CI workflows](../../docs/app/ddd.md#63-ci-workflows)
specifies:

- **Push or merge to `main`** touching a path in the workflow's `push`
  filter (the site, the docs-toolchain and Gradle build files, the
  webapp except `subprojects/webapp/perf/`, the pointer manifest,
  `CITATION.cff`, or the workflow itself) → webapp checks and bundle →
  staged scenario assets → strict builds → **deploy**.
- **Push to a `dev-v.*` branch** touching the same paths runs the same
  checks and strict builds as validation — **no deploy**.
- **Pull requests** — every one, with no path filter — run the same
  checks and strict builds as validation — **no deploy**.
- **Manual**: `workflow_dispatch` (Actions → "Companion site" → Run
  workflow) deploys from the branch it runs on, if the `github-pages`
  environment admits that branch: `main` always, and `dev-v.0.4.x` (the
  unlisted prototype) from owner action
  [OA-20 — `dev-v.0.4.x` admitted to deploy](../../docs/app/ip.md#4-owner-and-research-group-actions)
  until the owner removes it after the release merge (OA-21 retired
  2026-11-12, unexecuted; step (8) of
  [IP T-65 — v0.4 release (owner)](../../docs/app/ip.md#t-65--v04-release-owner)).
  A manual run on any other branch builds, then fails at the environment
  in `deploy` and deploys nothing.
- Pushes to other branches trigger nothing.

`deploy` runs only when `webapp-bundle` and `build` succeed in the same
run, on the same commit: a failed check, bundle build, data retrieval,
or site build fails the run, and the published site stays as it was. The
`--strict` builds are the gate: a broken internal link or a bad config
fails the run rather than publishing a damaged site. Only the runs whose
`deploy` job runs — a push to `main` and every manual run — share the
`pages` concurrency group, so a pull-request run or a push run on a
`dev-v.*` branch never cancels a pending deploy. The workflow grants `pages: write` / `id-token: write`
to the deploy job only.

## Eight-lesson course

The owner chose unlisted review for 0.4.1. The course is public at
`/eps-ground-rupture/course/` after deployment.
Share the link directly while the course is under review. The main
navigation does not list it. The Pages workflow also runs on changes
to the course sources and selected media under `docs/app/prototypes/`.
**A manual run on an admitted development branch deploys its course too.**
Check the [review record](../../docs/app/morphology-review.md) before
sharing the link or deploying a revision with new media.

Build from a Git checkout. Both strict builds use `hooks/course.py`
to package the overview, eight lessons, shared files and 110 media
files. No access to the original presentation or DesignSafe is
needed. A Git source archive omits the media and the paper figures.
The build hook skips the course and links to the published paper figures
in archives marked by Git. Checkouts
fail the build if any required file is missing. The site tests check
`tests/course.sha256` against all 110 files and `course-data.js`.
Refresh the affected hashes only after verifying regenerated files.
See the [media preparation notes](../../docs/app/morphology-ddd.md#media-preparation)
if the teaching clips need to be regenerated.

## Fallback: manual `gh-deploy`

MkDocs can push a built site straight to the `gh-pages` branch:

```bash
source /opt/python/venvs/eps-ground-rapture/bin/activate   # or your venv
cd subprojects/mkdocs
mkdocs gh-deploy --strict
```

This force-pushes the built site to `gh-pages` and requires
**Settings → Pages → Source** to be set to *Deploy from a branch →
`gh-pages`*, which is mutually exclusive with the Actions path above. Use it
for a one-off preview; prefer Actions for anything ongoing, because
`gh-deploy` publishes whatever is in your working tree with no review step
and no record of which commit produced it.

## Author-team decisions

Both questions that stood here were answered on 2026-08-20.

### The byline — settled

**Kristen Chiama, Andreas Plesch, John H. Shaw**, confirmed by Kristen:
"let's go with this author list as these are the primary contributors to the
data, resources, and figures." The earlier candidates — William Bednarz and
Robb Moss (the paper's other two authors) and Michael Bouzinier (pipeline
and dashboards) — were considered and not added. The names live in
`mkdocs.yml` (`copyright`) and `docs/index.md` ("Site authors"); keep the
two in step.

### Figure reuse — granted, with conditions

Figures from the **Accepted Manuscript** may be reproduced on this site.
Kristen established this from Sage's Green Open Access policy for authors
(*Earthquake Spectra*; Sage's terms are taken to still hold under Wiley,
which took over hosting in 2026), and Andreas independently confirmed the
reading. She supplied all fifteen pre-typeset figures.

What the policy permits: an author may share the Original Submission or
Accepted Manuscript "at any time after your paper is accepted and in any
format", explicitly including "posting a downloadable copy on any website".

The conditions it attaches, all of which this site must honour:

- **Accepted Manuscript only.** The Final Published PDF may not be posted on
  any unrestricted website without Sage's permission — so the typeset
  figures stay off the site. What we publish are Kristen's pre-typeset
  originals.
- **Free access.** No paywall, no registration. (Satisfied — GitHub Pages.)
- **Non-commercial, no derivatives** re-use terms bind *users of the site*.
  The figures therefore cannot ride on the site's Apache-2.0 licence, which
  covers the dashboards and pipeline only; they need their own notice.
- **Full citation with every figure**, in Sage's stated form: *Author(s),
  Contribution Title, Journal Title (Volume and Issue) pp. xx–xx. Copyright
  © [year] (Copyright Holder). DOI: [DOI].*

Scope decided 2026-08-20: **the six non-chart illustrations — Figures 1, 2,
3, 4, 5 and 7.** The other nine are data charts, and the five dashboards are
their replacement; reproducing them would make the site a copy of the paper
and pull against the citation notice that asks readers to cite the paper
rather than this site. Figures 8 and 15 are kept locally as reference
material for validating Dashboard 5 — checking our work against a figure is
not publishing it.

Andreas noted the figures could be lightly adapted to fit their site context
and put distance between the site and the sharing terms. Deferred, and worth
weighing against the fact that an adapted figure is no longer the Accepted
Manuscript figure whose reuse the policy covers.

### Third-party photographs inside Figures 1 and 2

All six figures went live on 2026-08-26. This point is recorded so it stays
visible rather than being rediscovered later.

**Figures 1 and 2 are not purely the authors' own work.** Figure 2 credits
its field photographs on the panels — Fu et al. (2011), Chen et al. (2001),
Lee et al. (2001), Li et al. (2010), Nicol et al. (2018), and the Institute
of Geological Sciences of Armenia — and Figure 1's two Chi-Chi photographs
date from 1999 and are very unlikely to be the authors' own. Figures 3, 4,
5 and 7 are entirely model output and schematics, with no third-party
content. The colour statistics corroborate the split: Figures 1 and 2 carry
218k and 68k distinct colours, the others between 489 and 36k.

Sage's Green Open Access policy, quoted above, governs an author sharing
*their* accepted manuscript. It says nothing about third-party material
embedded in that manuscript: photographs reproduced from other publications
are normally cleared by the publisher for the article alone, and reuse
elsewhere needs permission from whoever holds the original copyright.
Kristen's reading of the policy was sound; this is a different question that
the policy does not reach.

**Decision (Michael, 2026-08-26): publish all six.** Posting an accepted
manuscript complete with its figures is ordinary academic practice, the lead
author is content for the pre-typeset figures to be shown, and the risk sits
with the author team rather than with this project. The mitigation is
attribution: each photograph's source credit is legible in the figure
itself, the reuse notice on the page names the photographs as belonging to
their original authors, and the terms offered are non-commercial and
no-derivatives.

**Worth confirming with Kristen** at the next opportunity, since she checked
the policy for her own material rather than for the photographs inside it.
If a source objects, Figures 1 and 2 can be removed without touching
anything else — the other four carry the explanatory weight, and Figure 5 is
the one the site genuinely depends on.

**Superseded (2026-10-12): Figures 1 and 2 are withheld.** While the
research team confirms the terms for the third-party photographs, the
figures page (`docs/figures.md`) describes both figures but no longer
reproduces them; their `#fig-1` and `#fig-2` anchors stay live, so
cross-links still resolve. Figures 3, 4, 5 and 7 are unaffected. How to
restore the two figures is recorded in `notes/Roadmap.md` under
*Decisions made*.
