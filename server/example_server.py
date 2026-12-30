#!/usr/bin/env python3
"""The smallest web server with the add-on in it: serves a folder, and keeps the game's progress in another one.

    python3 server/example_server.py 8000 /folder/with/the/game /folder/for/the/progress
"""
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

import unicorn_progress

port, games, progress = int(sys.argv[1]), sys.argv[2], sys.argv[3]
unicorn = unicorn_progress.Progress(progress)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=games, **kwargs)

    def do_GET(self):
        if unicorn.answer(self):
            return
        super().do_GET()

    def do_POST(self):
        if unicorn.answer(self):
            return
        self.send_error(404)


ThreadingHTTPServer(('', port), Handler).serve_forever()
