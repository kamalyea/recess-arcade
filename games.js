// ===== YOUR GAME LIST =====
// Add one line per game. Fields:
//   id       short unique name, letters/numbers/dashes (used in the link: #play-<id>)
//   title    name shown on the card
//   category e.g. "Sports", "Puzzle", "Racing", "Action"
//   src      the game's embed link (from GameDistribution / GameMonetize) or a local folder
//   thumb    (optional) picture URL for the card; leave it out to get a coloured tile
//   color    (optional) tile colour when there's no thumb
//   size     (optional) 'big' = 2x2 tile, 'huge' = 3x3 tile. Leave it out for a normal tile.
//            Use big/huge for a few games you want to show off; the wall packs around them.
//   desc     (optional) one line shown under the player
//   site     (optional) for games we can't host: the name of the official site (e.g. 'Poki').
//            The tile then opens `src` on that site in a new tab instead of our player.
//            Only link to the game's official home, never to copied versions.
//
// Example of a licensed game from a catalog (copy the embed URL they give you):
// { id: 'some-football-game', title: 'Some Football Game', category: 'Sports', size: 'big',
//   src: 'https://html5.gamedistribution.com/PASTE-GAME-ID-HERE/', thumb: 'https://...jpg' },

window.GAMES = [
  // Retro Bowl belongs to New Star Games; its official web version is on Poki, so these tiles link there.
  { id: 'retro-bowl', title: 'Retro Bowl', category: 'Sports', size: 'huge', site: 'Poki',
    src: 'https://poki.com/en/g/retro-bowl', thumb: 'covers/retro-bowl.svg' },
  { id: 'retro-bowl-college', title: 'Retro Bowl College', category: 'Sports', size: 'big', site: 'Poki',
    src: 'https://poki.com/en/g/retro-bowl-college', thumb: 'covers/retro-bowl-college.svg' },
  { id: 'tile-merge', title: 'Tile Merge', category: 'Puzzle', size: 'big',
    src: 'games/tile-merge/index.html', thumb: 'games/tile-merge/cover.svg',
    desc: 'Slide the tiles with the arrow keys or by swiping. Matching numbers merge. Reach 2048.' },
  { id: 'pixel-snake', title: 'Pixel Snake', category: 'Arcade', size: 'big',
    src: 'games/pixel-snake/index.html', thumb: 'games/pixel-snake/cover.svg',
    desc: 'Eat the apples, grow longer, and don’t bite your own tail. Arrow keys, WASD or swipe.' },
];
