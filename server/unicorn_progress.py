"""Keeps the progress of Princess Unicorn Race on the server that serves the game, so that all devices share it.

An add-on for a plain Python web server (http.server). Put this file beside the server's own program and add:

    import unicorn_progress
    unicorn = unicorn_progress.Progress('/a/folder/for/the/progress')

then, as the first lines of do_GET and of do_POST in its request handler:

    if unicorn.answer(self):
        return

It answers one address only, .../unicorn-race-progress, and leaves every other request alone. Needs Python 3.8 or newer
and nothing else. GET gives the progress that is stored; POST adds one device's progress to it and gives back the result.

Nothing is ever taken away by a save: stars and purchases from all devices are added together. The progress is in
progress.json in the folder, with a copy of each of the last 14 days it changed in backups/.
There is no login, so it is for a home network and not for the internet.
"""
import json
import os
import re
import sys
import threading
import time

ADDRESS = '/unicorn-race-progress'
MOST_BYTES = 200_000                     # a save is about 2 KB
KEY = re.compile(r'[a-z0-9]{1,20}')      # names of things, shelves and devices
BACKUPS = 14


def whole(value, most=99_999):
    return value if type(value) is int and 0 <= value <= most else 0


def names(value, most):
    return [v for v in value if isinstance(v, str) and KEY.fullmatch(v)][:most] if isinstance(value, list) else []


def clean(rider):
    """One rider as the game writes her, with anything unexpected left out."""
    if not isinstance(rider, dict):
        rider = {}
    got = rider.get('got') if isinstance(rider.get('got'), dict) else {}
    wear = rider.get('wear') if isinstance(rider.get('wear'), dict) else {}
    out = {k: whole(rider.get(k), 99) for k in ('mane', 'dress', 'hair')}
    out.update({k: whole(rider.get(k)) for k in ('best', 'sky', 'candy')})
    out['got'] = {k: whole(v) for k, v in list(got.items())[:2000] if KEY.fullmatch(k) and whole(v)}
    out['own'] = sorted(set(names(rider.get('own'), 500)))
    out['wear'] = {k: v for k, v in list(wear.items())[:50] if KEY.fullmatch(k) and isinstance(v, str) and KEY.fullmatch(v)}
    out['at'] = whole(rider.get('at'), 10 ** 14)
    return out


def blend(a, b):
    """Two copies of one rider become one. got counts the stars of each device apart, so the higher number is the newer."""
    out = dict(b if b['at'] > a['at'] else a)      # the newest outfit
    out.update({k: max(a[k], b[k]) for k in ('best', 'sky', 'candy')})
    out['got'] = {k: max(a['got'].get(k, 0), b['got'].get(k, 0)) for k in sorted({*a['got'], *b['got']})}
    out['own'] = sorted({*a['own'], *b['own']})
    return out


class Progress:
    def __init__(self, folder):
        self.folder, self.file, self.lock = folder, os.path.join(folder, 'progress.json'), threading.Lock()
        self.backups = os.path.join(folder, 'backups')
        try:
            os.makedirs(self.backups, exist_ok=True)
            self.riders = self.load()
        except OSError as e:             # say so, but let the server and its other games start; nothing is written over
            self.riders = None
            print(f'Princess Unicorn Race: progress cannot be kept in {folder}: {e.strerror}', file=sys.stderr, flush=True)

    def read(self, path):
        with open(path, encoding='utf-8') as f:
            return [clean(r) for r in json.load(f)['riders'][:8]]

    def load(self):
        if not os.path.exists(self.file):
            return []
        try:
            return self.read(self.file)
        except (ValueError, KeyError, TypeError) as e:       # damaged: keep it for a look, and go back to the newest good copy
            aside = f'{self.file}.damaged-{int(time.time())}'
            os.replace(self.file, aside)
            print(f'Princess Unicorn Race: progress.json could not be read ({e}). It is kept as {aside}', file=sys.stderr, flush=True)
        for name in sorted(os.listdir(self.backups), reverse=True):
            try:
                riders = self.read(os.path.join(self.backups, name))
            except (ValueError, KeyError, TypeError, OSError):
                continue
            print(f'Princess Unicorn Race: going on from the copy {name}', file=sys.stderr, flush=True)
            return riders
        return []

    def write(self, path, riders):
        with open(path + '.new', 'w', encoding='utf-8') as f:        # a power cut leaves the old file or the new one, never half
            json.dump({'riders': riders}, f, indent=1)
            f.flush()
            os.fsync(f.fileno())
        os.replace(path + '.new', path)

    def add(self, riders):
        riders = [clean(r) for r in riders[:8]]
        with self.lock:
            both = [blend(self.riders[i], riders[i]) if i < min(len(self.riders), len(riders)) else (self.riders + riders[len(self.riders):])[i]
                    for i in range(max(len(self.riders), len(riders)))]
            if both != self.riders:
                today = os.path.join(self.backups, time.strftime('progress-%Y-%m-%d.json'))
                if self.riders and not os.path.exists(today):         # how things stood before the first change of the day
                    self.write(today, self.riders)
                    for old in sorted(n for n in os.listdir(self.backups) if n.endswith('.json'))[:-BACKUPS]:
                        os.remove(os.path.join(self.backups, old))
                self.write(self.file, both)
                self.riders = both
            return both

    def answer(self, handler):
        """Answers the request if it is for this game's progress. Gives back whether it was."""
        if not handler.path.split('?')[0].endswith(ADDRESS):
            return False
        code, reply = self.reply(handler)
        body = json.dumps(reply).encode()
        handler.send_response(code)
        for name, value in (('Content-Type', 'application/json; charset=utf-8'), ('Content-Length', str(len(body))), ('Cache-Control', 'no-store')):
            handler.send_header(name, value)
        if code >= 400:                                   # what was sent may not have been read: do not go on with this line
            handler.send_header('Connection', 'close')
            handler.close_connection = True
        handler.end_headers()
        if handler.command != 'HEAD':
            handler.wfile.write(body)
        return True

    def reply(self, handler):
        if self.riders is None:
            return 500, {'error': 'the folder for the progress cannot be used'}
        if handler.command in ('GET', 'HEAD'):
            return 200, {'riders': self.riders}
        if handler.command != 'POST':
            return 405, {'error': 'GET or POST'}
        if handler.headers.get('Content-Type', '').split(';')[0].strip().lower() != 'application/json':
            return 415, {'error': 'send JSON'}            # also keeps other websites from posting here
        length = handler.headers.get('Content-Length', '')
        if not re.fullmatch(r'[0-9]{1,9}', length) or int(length) > MOST_BYTES:
            return 413, {'error': 'too long, or no length given'}
        try:
            riders = json.loads(handler.rfile.read(int(length)))['riders']
            if not isinstance(riders, list):
                raise TypeError
        except (ValueError, KeyError, TypeError, RecursionError):
            return 400, {'error': 'not a save of this game'}
        try:
            return 200, {'riders': self.add(riders)}
        except OSError as e:
            print(f'Princess Unicorn Race: could not save: {e}', file=sys.stderr, flush=True)
            return 500, {'error': 'could not save'}
