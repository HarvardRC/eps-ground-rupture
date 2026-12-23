"""Package the standalone course from the checkout for both MkDocs builds."""

from pathlib import Path

from mkdocs.config.defaults import MkDocsConfig
from mkdocs.exceptions import PluginError
from mkdocs.structure.files import File, Files

SOURCE = Path(__file__).resolve().parents[3] / "docs/app/prototypes"
PAGES = ("course.html", "scarp-shapes.html", "designsafe.html",
         *(f"lesson-{n}.html" for n in range(3, 9)))
SHARED = ("course.css", "course.js", "course-data.js", "course-glossary.js", "course-layers.js")
MEDIA = (
    "designsafe.mp4", "image18.gif",
    *(f"media{n}{suffix}" for n in range(1, 4) for suffix in (".mp4", ".png", "-start.png")),
    *(f"frame-{n}.png" for n in range(99)),
)
FILES = (*PAGES, *SHARED, *(f"scarp-shapes-media/{name}" for name in MEDIA))


def on_files(files: Files, *, config: MkDocsConfig) -> Files:
    """Use an explicit inventory so private or temporary files cannot be copied."""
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
            if name in PAGES:
                text = text.replace("../../../subprojects/mkdocs/docs/images/", "../images/")
                text = text.replace(
                    "</body>",
                    '<script src="../javascripts/tableau-loader.js"></script>\n</body>',
                    1,
                )
            files.append(File.generated(config, target, content=text))
        else:
            files.append(File.generated(config, target, abs_src_path=str(path)))
    return files
