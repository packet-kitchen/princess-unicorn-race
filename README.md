# Princess Unicorn Race

A simple kart-style racing game for young children. A princess rides a unicorn round a race track, and the only controls are left and right. It runs in any modern web browser, on a phone, tablet or computer.

![Start screen](pictures/start.png)

## Play

Download [`index.html`](index.html) and open it in a browser. Everything is in that one file: no installation, no internet needed.

- **Steer** with the two big arrow buttons, by touching the left or right side of the screen, or with the arrow keys.
- **Collect stars.** Every ten stars give a rainbow boost, and all stars can be spent in the shop after the race.

| Track | What happens there |
|---|---|
| Rainbow Meadow | A sunny race against three friends to the castle |
| Starlight Sky | A night flight along a rainbow road, through golden rings |
| Candy Kingdom | A biscuit road with jellies that bounce her up to floating stars |

![Candy Kingdom](pictures/candy-kingdom.png)
![Starlight Sky](pictures/starlight-sky.png)
![The shop](pictures/shop.png)

## What is in here

| Folder or file | What it is |
|---|---|
| `index.html` | The finished game. Made by `build.py`, so do not edit it by hand |
| `src/` | The game itself: `game.js` (rules, tracks, sound, screens), `art.js` and `extras.js` (all drawings), `style.css`, `body.html` |
| `build.py` | Puts `src/`, the font and the start picture together into `index.html` |
| `fonts/` | The Grandstander font and its licence |
| `mockups/` | The first design ideas: pictures, the screens for the design canvas, and the Python that draws them |
| `tests/` | Checks that play the game by themselves |

## Change the game

1. Edit the files in `src/`. Add 1 to `VERSION` in `src/game.js` with every update; it shows on the start screen.
2. Put the game together again (Python 3, nothing to install):

   ```bash
   python3 build.py
   ```

3. Run the checks (Node.js with Playwright and its Chromium):

   ```bash
   bash tests/run.sh
   ```

How easy it is to win is set near the top of `src/game.js`, under "Tuning". `tests/kids.js` shows how often clumsy riders come first.

The riders' names are in `RIDERS`, also in `src/game.js`.

## Saving

Stars, outfits and best scores are kept in the browser. Where the page runs as a claude.ai artifact with storage switched on, a second copy is kept in the player's own private storage there. Opened anywhere else, the game simply uses the browser.

## Credits

The font is Grandstander by The Grandstander Project Authors, under the [SIL Open Font License 1.1](fonts/OFL.txt). All pictures, music and sounds are made by the game's own code.
