# Recess Arcade

A simple browser games site: a packed wall of game tiles with search, categories, favorites, "recently played", and a player with fullscreen.

## Files
- `index.html`, `style.css`, `app.js`: the site itself (you rarely need to touch these)
- `games.js`: **your game list**. Add one line per game here.
- `games/`: games hosted on your own site (two small demo games are included)

## Adding licensed games (lots of games, legally)
1. Make a free publisher account on **GameDistribution** (gamedistribution.com) or **GameMonetize** (gamemonetize.com).
2. Browse their catalog and open a game you like.
3. Copy its **embed URL** (the link inside their iframe code) and its thumbnail image URL.
4. Add a line to `games.js`:
   ```js
   { id: 'my-game', title: 'My Game', category: 'Sports', src: 'PASTE-EMBED-URL', thumb: 'PASTE-IMAGE-URL' },
   ```
5. Save and refresh. The game shows up on the wall and under its category.
6. Optional: add `size: 'big'` (2x2 tile) or `size: 'huge'` (3x3 tile) to make a game stand out. Use these on a few games only; the wall packs the small tiles around them.

Follow each catalog's rules. For example, keep their ads in the game and don't remove their branding.

## Adding open-source games
Find a game whose license allows hosting it (MIT, GPL, CC-BY and so on, on GitHub or itch.io). Put its files in `games/<name>/` and set `src: 'games/<name>/index.html'`. Credit the author in `desc`.

Don't copy games that don't give permission (for example, Retro Bowl's files). Those get taken down.

## Trying it on your computer
Double-clicking `index.html` works for the built-in games. Some embedded games only load from a real web address, so also test after you put the site online.

## Putting it online free (GitHub Pages)
1. Make a GitHub account and a new **public** repository.
2. Click **Add file → Upload files**, and drag in everything in this folder (keep the `games` folder).
3. Go to **Settings → Pages**, set Source to "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
4. After a minute your site is at `https://<your-username>.github.io/<repo-name>/`.

Netlify Drop (app.netlify.com/drop) is another option: drag the folder onto the page and you get a link.
