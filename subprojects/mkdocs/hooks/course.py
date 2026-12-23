"""Package the standalone course from the checkout for both MkDocs builds."""

import re
from pathlib import Path

from mkdocs.config.defaults import MkDocsConfig
from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File, Files
from mkdocs.structure.pages import Page

SOURCE = Path(__file__).resolve().parents[3] / "docs/app/prototypes"
# Only git archive substitutes the commit ID. A checkout must have all 110 assets.
ARCHIVE = bool(re.fullmatch(r"[0-9a-f]{40,64}", "$Format:%H$"))
PAGES = ("course.html", "scarp-shapes.html", "designsafe.html",
         *(f"lesson-{n}.html" for n in range(3, 9)))
SHARED = ("course.css", "course.js", "course-data.js", "course-glossary.js", "course-layers.js")
MEDIA = (
    "designsafe.mp4", "image18.gif",
    *(f"media{n}{suffix}" for n in range(1, 4) for suffix in (".mp4", ".png", "-start.png")),
    *(f"frame-{n}.png" for n in range(99)),
)
FILES = (*PAGES, *SHARED, *(f"scarp-shapes-media/{name}" for name in MEDIA))


def on_page_markdown(markdown: str, *, page: Page, **kwargs) -> str:
    """Offer the published figures when a Git archive omits the licensed images."""
    if not ARCHIVE or page.file.src_uri != "figures.md":
        return markdown
    markdown = markdown.replace(
        "**Four of the six are shown.**",
        "**This source archive links to the four figures on the public site.**",
    )
    return re.sub(
        r"!\[[^\]]+\]\(images/fig-0(\d)-[^)]+\)\{[^}]+\}",
        r"[View Figure \1 on the companion site](https://harvardrc.github.io/eps-ground-rupture/figures/#fig-\1)",
        markdown,
    )


def on_files(files: Files, *, config: MkDocsConfig) -> Files:
    """Use an explicit inventory so private or temporary files cannot be copied."""
    if ARCHIVE:
        return files
    for name in FILES:
        path = SOURCE / name
        if path.resolve() != path or not path.is_file() or not path.stat().st_size:
            raise PluginError(f"Missing, empty or symlinked course file: {path}")
        target = "course/index.html" if name == "course.html" else f"course/{name}"
        if files.get_file_from_path(target):
            raise PluginError(f"Duplicate course destination: {target}")
        if name in PAGES or name == "course.js":
            # Keep the local preview's flat URLs and repository-relative figure
            # in the source. Pages serves the same Figure 5 alongside the course.
            text = path.read_text(encoding="utf-8").replace("course.html", "index.html")
            if name == "scarp-shapes.html":
                text = re.sub(r'<details id="movie">.*?</details>', "", text, flags=re.DOTALL)
                if 'type="file"' in text:
                    raise PluginError("The local review movie picker cannot be published")
            if name in PAGES:
                text = text.replace("../../../subprojects/mkdocs/docs/images/", "../images/")
                text = text.replace(
                    '<meta charset="utf-8">',
                    '<meta charset="utf-8">\n<meta name="robots" content="noindex">',
                    1,
                )
                # The shared script normally supplies the notice and links.
                text = text.replace(
                    '<main class="wrap">',
                    '<main class="wrap">\n<noscript><div class="course-review">'
                    '<strong>Prototype under review</strong> '
                    '<a href="../explore/#gre-explore-disclaimer">Full disclaimer</a> '
                    '<a href="https://doi.org/10.1177/87552930251346434">'
                    'Study by Chiama et al. (2025)</a></div></noscript>',
                    1,
                )
                text = text.replace(
                    "</body>",
                    '<script src="../javascripts/tableau-loader.js"></script>\n</body>',
                    1,
                )
            files.append(File.generated(config, target, content=text))
        else:
            files.append(File.generated(config, target, abs_src_path=str(path)))
    return files
