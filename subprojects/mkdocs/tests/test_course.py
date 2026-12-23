"""Check the course inventory and its links under the Pages project path."""

import hashlib
import importlib.util
import re
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest.mock import patch

from mkdocs.exceptions import PluginError
from mkdocs.structure.files import Files

HOOK = Path(__file__).resolve().parents[1] / "hooks" / "course.py"
SPEC = importlib.util.spec_from_file_location("course", HOOK)
assert SPEC is not None and SPEC.loader is not None
course = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(course)


class CourseTest(unittest.TestCase):
    config = SimpleNamespace(
        site_dir="site", use_directory_urls=True, plugins=SimpleNamespace(_current_plugin="course")
    )

    def test_source_archive_omits_course(self):
        files = Files([])
        with patch.object(course, "ARCHIVE", True):
            self.assertEqual(list(course.on_files(files, config=self.config)), [])

    def test_figure_links_only_in_archives(self):
        page = SimpleNamespace(file=SimpleNamespace(src_uri="figures.md"))
        source = (HOOK.parents[1] / "docs/figures.md").read_text(encoding="utf-8")
        with patch.object(course, "ARCHIVE", False):
            self.assertEqual(course.on_page_markdown(source, page=page), source)
        with patch.object(course, "ARCHIVE", True):
            result = course.on_page_markdown(source, page=page)
            self.assertNotIn("](images/fig-", result)
            for figure in (3, 4, 5, 7):
                self.assertIn(f"/figures/#fig-{figure})", result)

    def test_review_inventory_matches_glossary(self):
        script = (course.SOURCE / "course-glossary.js").read_text(encoding="utf-8")
        inventory = (course.SOURCE.parent / "morphology-review.md").read_text(encoding="utf-8")
        cards = re.findall(r"\['([^']+)', '([a-z0-9-]+)',\s*'([^']*)', '[^']*'\]", script)
        self.assertEqual(len(cards), 74)  # 73 terms and the extra conditions card
        for name, target, text in cards:
            self.assertIn(f"| [{name}](../../subprojects/mkdocs/docs/glossary.md#{target}) | {text} |", inventory)

    @unittest.skipIf(course.ARCHIVE, "Source archives omit research media")
    def test_reviewed_media_and_course_data(self):
        manifest = Path(__file__).with_name("course.sha256")
        inventory = {name: digest for digest, name in
                     (line.split() for line in manifest.read_text().splitlines())}
        media = {f"scarp-shapes-media/{name}" for name in course.MEDIA}
        self.assertEqual(set(inventory), media | {"course-data.js"})
        for name, expected in inventory.items():
            with self.subTest(name=name), (course.SOURCE / name).open("rb") as source:
                self.assertEqual(hashlib.file_digest(source, "sha256").hexdigest(), expected)

    @unittest.skipIf(course.ARCHIVE, "Source archives omit research media")
    def test_only_lessons_and_their_assets_are_published(self):
        files = course.on_files(Files([]), config=self.config)
        published = {file.src_uri: file for file in files}
        self.assertEqual(len(published), 9 + 5 + 110)
        for name in ("index", "scarp-shapes", "designsafe", *(f"lesson-{n}" for n in range(3, 9))):
            page = published[f"course/{name}.html"].content_string
            self.assertIn('../javascripts/tableau-loader.js', page)
            self.assertIn('src="course.js"', page)
            self.assertIn('name="robots" content="noindex"', page)
            self.assertIn('Prototype under review', page)
            self.assertIn('../explore/#gre-explore-disclaimer', page)
            self.assertNotIn("course.html", page)
            self.assertNotIn('type="file"', page)
        shared = published["course/course.js"].content_string
        self.assertNotIn("course.html", shared)
        self.assertIn("Prototype under review", shared)
        self.assertIn("explore/#gre-explore-disclaimer", shared)
        self.assertIn("https://doi.org/10.1177/87552930251346434", shared)
        self.assertIn('../images/fig-05-ml-model-measurements.jpg',
                      published["course/scarp-shapes.html"].content_string)
        for n in range(99):
            self.assertIn(f"course/scarp-shapes-media/frame-{n}.png", published)
        for name in ("designsafe.mp4", "media1.mp4", "media2.mp4", "media3.mp4", "image18.gif"):
            self.assertIn(f"course/scarp-shapes-media/{name}", published)
        self.assertFalse(any(name.endswith((".py", ".swift", ".sh")) for name in published))

    @unittest.skipIf(course.ARCHIVE, "Source archives omit research media")
    def test_missing_empty_or_linked_clip_fails_the_build(self):
        clip = "scarp-shapes-media/designsafe.mp4"
        with TemporaryDirectory() as directory, patch.object(course, "FILES", (clip,)):
            root = Path(directory).resolve()
            path = root / clip
            path.parent.mkdir()
            with patch.object(course, "SOURCE", root):
                with self.assertRaisesRegex(PluginError, clip):
                    course.on_files(Files([]), config=self.config)
                path.touch()
                with self.assertRaisesRegex(PluginError, clip):
                    course.on_files(Files([]), config=self.config)
                path.unlink()
                path.symlink_to(HOOK)
                with self.assertRaisesRegex(PluginError, clip):
                    course.on_files(Files([]), config=self.config)
