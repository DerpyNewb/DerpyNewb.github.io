import functools
import http.server
import pathlib


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # a cached index.html hid the fixes during flicker testing
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


handler = functools.partial(NoCache, directory=str(pathlib.Path(__file__).parent.parent / "dist"))
http.server.ThreadingHTTPServer(("127.0.0.1", 8793), handler).serve_forever()
