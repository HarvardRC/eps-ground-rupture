"""Serve only the local course, including byte ranges for the movies."""
import argparse
import mimetypes
import re
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE = HERE.parents[2]
PAGES = ('course.html', 'scarp-shapes.html', 'designsafe.html',
         *(f'lesson-{n}.html' for n in range(3, 9)))
STATIC = ('course.js', 'course.css', 'course-data.js', 'course-glossary.js', 'course-layers.js')
FIGURE = 'subprojects/mkdocs/docs/images/fig-05-ml-model-measurements.jpg'
MEDIA = re.compile(r'scarp-shapes-media/(?:designsafe\.mp4|image18\.gif|media[1-3](?:\.mp4|(?:-start)?\.png)|frame-\d{1,2}\.png)')


def asset(url):
    name = url.partition('?')[0].lstrip('/')
    if name == FIGURE:
        return BASE / FIGURE
    name = name.removeprefix('docs/app/prototypes/') or 'course.html'
    if name in PAGES or name in STATIC or MEDIA.fullmatch(name):
        return HERE / name
    return None


class Review(BaseHTTPRequestHandler):
    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        path = asset(self.path)
        if not path or path.is_symlink() or not path.is_file() or BASE not in path.resolve().parents:
            return self.send_error(404)
        size = path.stat().st_size
        start, end = 0, size
        part = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range', ''))
        if part:
            first, last = part.groups()
            if first:
                start = int(first)
                if last:
                    end = min(size, int(last)+1)
            else:
                start = max(0, size-int(last or '0'))
            if start >= end:
                self.send_response(416)
                self.send_header('Content-Range', f'bytes */{size}')
                self.end_headers()
                return
        self.send_response(206 if part else 200)
        self.send_header('Content-Type', mimetypes.guess_type(path.name)[0] or 'application/octet-stream')
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Length', str(end-start))
        if part:
            self.send_header('Content-Range', f'bytes {start}-{end-1}/{size}')
        self.end_headers()
        if self.command == 'HEAD':
            return
        try:
            with path.open('rb') as source:
                source.seek(start)
                remaining = end-start
                while remaining:
                    data = source.read(min(remaining, 131072))
                    if not data:
                        break
                    self.wfile.write(data)
                    remaining -= len(data)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def log_message(self, fmt, *args):
        pass


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=8382)
    args = parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1', args.port), Review) as server:
        print(f'Course overview at http://127.0.0.1:{server.server_port}/', flush=True)
        server.serve_forever()
