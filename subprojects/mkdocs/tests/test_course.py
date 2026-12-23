"""Check the course inventory and its links under the Pages project path."""

import importlib.util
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

    def test_only_lessons_and_their_assets_are_published(self):
        files = course.on_files(Files([]), config=self.config)
        published = {file.src_uri: file for file in files}
        self.assertEqual(len(published), 9 + 5 + 110)
        for name in ("index", "scarp-shapes", "designsafe", *(f"lesson-{n}" for n in range(3, 9))):
            page = published[f"course/{name}.html"].content_string
            self.assertIn('../javascripts/tableau-loader.js', page)
            self.assertNotIn("course.html", page)
        self.assertNotIn("course.html", published["course/course.js"].content_string)
        self.assertIn('../images/fig-05-ml-model-measurements.jpg',
                      published["course/scarp-shapes.html"].content_string)
        for n in range(99):
            self.assertIn(f"course/scarp-shapes-media/frame-{n}.png", published)
        for name in ("designsafe.mp4", "media1.mp4", "media2.mp4", "media3.mp4", "image18.gif"):
            self.assertIn(f"course/scarp-shapes-media/{name}", published)
        self.assertFalse(any(name.endswith((".py", ".swift", ".sh")) for name in published))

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
