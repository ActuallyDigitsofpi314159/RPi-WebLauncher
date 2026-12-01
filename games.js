const LOCAL_PREVIEW = Boolean(window.RPI_LOCAL_PREVIEW) || (typeof window !== 'undefined' && Boolean(window.location) && new URLSearchParams(window.location.search).has('local'));
const CDN_REVISION = window.RPI_CDN_REVISION || 'main';
const CDN_BASE = LOCAL_PREVIEW
  ? new URL('.', window.location.href).href
  : `https://cdn.jsdelivr.net/gh/ActuallyDigitsofpi314159/RPi-WebLauncher@${CDN_REVISION}/`;
const CACHE_BUST = CDN_REVISION.slice(0, 7);
const cdn = path => `${CDN_BASE}${path}${LOCAL_PREVIEW ? '' : `?v=${CACHE_BUST}`}`;
const program = path => `${CDN_BASE}${path}`;

const GAMES = [
  {
    title: "Super Mario 64",
    category: "Engaging",
    rating: 9.5,
    verdict: "Runs beautifully.",
    description: "A beloved 3D platforming classic in your browser.",
    image: cdn("assets/covers/mario64.webp"),
    file: program("games/mario64.html"),
    credit: "ArkShocer"
  },

  {
    title: "Eaglercraft",
    category: "Engaging",
    rating: 2,
    verdict: "Unstable and slow.",
    description: "Minecraft from 2017, running in your browser.",
    image: cdn("assets/covers/eaglercraft.webp"),
    file: program("games/eaglercraft.html"),
    credit: "PlanetDoge"
  },

  {
    title: "Minecraft 26.3-JM",
    category: "Engaging",
    rating: 3,
    verdict: "86 MB download; demanding on memory.",
    description: "A newer Minecraft browser build packaged as a standalone HTML file, loaded in five parts because the CDN refuses files over 20 MB.",
    image: cdn("assets/covers/minecraft-26-3.webp"),
    file: program("games/minecraft-26.3/"),
    parts: 5,
    credit: "26.3-JM"
  },

  {
    title: "GPT Luna",
    category: "Apps",
    rating: 10,
    verdict: "Requires an API key.",
    description: "Chat with GPT-6 Luna using an API key saved for this window session.",
    image: cdn("assets/covers/gpt-luna.webp"),
    file: program("games/gptLuna.html"),
    credit: "Digitsofpi314159 & Kineto"
  },

  {
    title: "GUST",
    category: "Apps",
    rating: 5,
    verdict: "Performance varies.",
    description: "A mostly functional browser inside a browser.",
    image: cdn("assets/covers/gust.webp"),
    file: program("games/GUST.html"),
    credit: "Nautilus Labs"
  },

  {
    title: "Granny",
    category: "Engaging",
    rating: 8,
    verdict: "Can get your computer hot.",
    description: "A tense browser horror classic.",
    image: cdn("assets/covers/granny-dat.webp"),
    file: program("games/granny.html"),
    credit: "bubbls"
  },

  {
    title: "Basketball Legends",
    category: "Engaging",
    rating: 10,
    verdict: "Runs flawlessly.",
    description: "A full-court browser game; may be demanding on some devices.",
    image: cdn("assets/covers/basketball-legends.webp"),
    file: program("games/basketballLegends.html"),
    credit: "faralong"
  },

  {
    title: "Generic Platformer",
    category: "Engaging",
    rating: 8,
    verdict: "Runs great!",
    description: "A simple but fun 3D platformer.",
    image: cdn("assets/covers/generic-platformer.webp"),
    file: program("games/genericPlatformer.html"),
    credit: "Digitsofpi314159 & Kineto"
  },

  {
    title: "Donkey Khan",
    category: "Engaging",
    rating: 6,
    verdict: "Runs alright.",
    description: "Donkey Kong, with a laser cannon.",
    image: cdn("assets/covers/donkey-khan.webp"),
    file: program("games/donkeyKhan.html"),
    credit: "Digitsofpi314159 & Kineto"
  },

  {
    title: "Path of Light",
    category: "Engaging",
    rating: 4,
    verdict: "Kinda slow.",
    description: "A charming 3D platformer with a hopeful theme.",
    image: cdn("assets/covers/path-of-light.webp"),
    file: program("games/pathOfLight.html"),
    credit: "Digitsofpi314159 & Kineto"
  },

  {
    title: "DASH Parkour",
    category: "Engaging",
    rating: 6,
    verdict: "Runs well.",
    description: "A little passion project of ours, now with its synthesized soundtrack.",
    image: cdn("assets/covers/dash-parkour.webp"),
    file: program("games/dash-parkour.html"),
    credit: "Digitsofpi314159 & Kineto"
  },

  {
    title: "Tetris DX",
    category: "Puzzle",
    rating: 10,
    verdict: "Runs beautifully.",
    description: "Tetris DX, running in an offline Game Boy Color emulator.",
    image: cdn("assets/covers/tetris-dx.webp"),
    file: program("games/tetrisDX.html"),
    credit: "Digitsofpi314159 & Kineto"
  },

  {
    title: "Karlson",
    category: "Engaging",
    rating: 8.5,
    verdict: "Tune settings if slow.",
    description: "A fast, chaotic, and hilarious FPS.",
    image: cdn("assets/covers/karlson.webp"),
    file: program("games/karlson.html"),
    credit: "Dat"
  },

  {
    title: "Bee Swarm Simulator",
    category: "Engaging",
    rating: 8.5,
    verdict: "Tune settings if slow.",
    description: "A fun and relaxing game about growing a swarm of bees.",
    image: cdn("assets/covers/bee-swarm-simulator.webp"),
    file: program("games/beeSwarmSimulator.html"),
    credit: "Dat"
  },

  {
    title: "Minesweeper",
    category: "Puzzle",
    rating: 10,
    verdict: "Runs beautifully",
    description: "The boring old game with decent UI.",
    image: cdn("assets/minesweeper.svg"),
    file: program("games/minesweeper.html"),
    credit: "Digitsofpi314159 & Kineto"
  }
];

// Title card for programs without cover art: the full title on a colored
// field, generated as SVG so it costs no download.
function webPortIcon(title) {
  const words = title.split(/\s+/).filter(Boolean);
  const lines = [];
  words.forEach(word => {
    const last = lines[lines.length - 1];
    if (last && (last + " " + word).length <= 12) lines[lines.length - 1] = last + " " + word;
    else lines.push(word);
  });
  const shown = lines.slice(0, 4);
  if (lines.length > 4) shown[3] = shown[3].replace(/.?$/, "\u2026");
  const longest = Math.max(...shown.map(line => line.length));
  const size = Math.max(28, Math.min(64, Math.floor(480 / Math.max(longest, 1)), Math.floor(230 / shown.length)));
  const escape = value => value.replace(/[&<>"']/g, character => `&#${character.charCodeAt(0)};`);
  const hue = Array.from(title).reduce((total, character) => total + character.charCodeAt(0), 0) % 360;
  const top = 160 - (shown.length - 1) * size * 0.55;
  const text = shown.map((line, index) => `<tspan x="160" y="${Math.round(top + index * size * 1.1)}">${escape(line)}</tspan>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 70% 46%)"/><stop offset="1" stop-color="hsl(${(hue + 50) % 360} 62% 18%)"/></linearGradient></defs><rect width="320" height="320" fill="url(#g)"/><path d="M-20 250 L340 170 L340 205 L-20 285 Z" fill="#fff" fill-opacity=".08"/><path d="M-20 60 L340 -20 L340 8 L-20 88 Z" fill="#000" fill-opacity=".14"/><text fill="#fff" font-family="system-ui,'Segoe UI',sans-serif" font-size="${size}" font-weight="800" text-anchor="middle" dominant-baseline="middle" letter-spacing="-.5">${text}</text><text x="160" y="296" fill="#fff" fill-opacity=".62" font-family="system-ui,sans-serif" font-size="15" font-weight="700" letter-spacing="3" text-anchor="middle">WEB-PORTS</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const WEB_PORTS = [
  { repo: "hollow-knight-silksong", title: "Hollow Knight: Silksong", rating: 2, download: "2.4 GB", memory: 8, description: "Explore a hand-drawn kingdom in this 2D action platformer." },
  { repo: "cuphead", title: "Cuphead", rating: 2, download: "2.2 GB", memory: 8, description: "A run-and-gun adventure with animated boss battles." },
  { repo: "hollow-knight", title: "Hollow Knight", rating: 4, download: "900 MB", memory: 4, description: "Explore a vast underground kingdom in this 2D action adventure." },
  { repo: "granny", title: "Granny (Web-Ports)", rating: 2, description: "Escape a house while avoiding its pursuer. Large download; demanding on memory." },
  { repo: "celeste", title: "Celeste", rating: 7, description: "Climb a mountain in a precision-focused 2D platformer." },
  { repo: "jsab", title: "Just Shapes and Beats", rating: 6, description: "Dodge rhythm-synced hazards in a music-driven arcade game." },
  { repo: "tabs", title: "Totally Accurate Battle Simulator", rating: 3, description: "Build wobbly armies and watch physics-driven battles unfold." },
  { repo: "geometry-dash", title: "Geometry Dash", rating: 3, description: "A rhythm platformer built around precise jumps and timing. About 270 MB to download and roughly 1 GB of memory while loading; use a Pi with 4 GB of RAM or more." },
  { repo: "ac-gamecube", title: "Animal Crossing (GameCube)", rating: 2, description: "Automatically loads the USA GAFE01 Rev 0 disc image; a local copy can be selected if the download fails. Renders at the GameCube's 640x480, but still runs well below full speed on a Raspberry Pi.", revealRomPicker: true },
  { repo: "20-minutes", title: "20 Minutes", rating: 7, description: "Survive waves of enemies in a fast-paced top-down roguelite." },
  { repo: "terraria", title: "Terraria", rating: 3, description: "Explore, build, and fight in a large 2D sandbox. Expect a substantial download." },
  { repo: "spaceflight-simulator", title: "Spaceflight Simulator", rating: 4, description: "Design spacecraft and explore a physics-based solar system." },
  { repo: "untitled-goose-game", title: "Untitled Goose Game", rating: 5, description: "Cause mischief as a goose in a small sandbox adventure." },
  { repo: "dumb-ways-to-die", title: "Dumb Ways to Die", rating: 8, description: "A collection of quick, reaction-based arcade minigames." },
  { repo: "flying-gorilla", title: "Flying Gorilla", rating: 5, description: "Fly through an obstacle course in this arcade game." },
  { repo: "bendy-and-the-ink-machine", title: "Bendy and the Ink Machine", rating: 3, description: "Explore an atmospheric first-person puzzle adventure." },
  { repo: "baldi-mods", path: "t3/index.html", title: "Baldi Mods: T3", rating: 4, description: "A Baldi-themed Unity browser game. High memory and graphics load.", creditLabel: "web-ports / baldi-mods" },
  { repo: "baldi-mods", path: "-3/index.html", title: "Baldi Mods: -3", rating: 3, description: "A Baldi-themed Unity browser game. High memory and graphics load.", creditLabel: "web-ports / baldi-mods" },
  { repo: "baldi-mods", path: "-b/index.html", title: "Baldi Mods: -B", rating: 4, description: "A Baldi-themed Unity browser game. High memory and graphics load.", creditLabel: "web-ports / baldi-mods" },
  { repo: "la-madriguera", title: "La Madriguera", rating: 7, description: "A compact browser game from the Web-Ports catalog." },
  { repo: "srb2", title: "Sonic Robo Blast 2", rating: 5, description: "A fast 3D platform game featuring Sonic and friends." },
  { repo: "pvz", title: "Plants vs. Zombies", rating: 7, description: "Defend your garden in this classic lane-based strategy game." },
  { repo: "granny-2", title: "Granny 2", rating: 2, description: "A tense escape game with a large Unity download and high memory use." },
  { repo: "slime-ranchers", title: "Slime Rancher", rating: 3, description: "Collect and care for slimes in a colorful 3D ranching adventure." },
  { repo: "in-stars-and-time", title: "In Stars and Time", rating: 6, description: "A time-looping role-playing adventure." },
  { repo: "adgac", title: "ADGAC", rating: 5, description: "A browser game from the Web-Ports catalog." },
  { repo: "raldi", title: "Raldi", rating: 5, description: "A fast-paced browser game from the Web-Ports catalog." },
  { repo: "fish", title: "Fish", rating: 7, description: "A small, lightweight browser game." },
  { repo: "garten-of-banban", title: "Garten of Banban", rating: 4, description: "Explore a colorful first-person adventure. 3D rendering may be demanding." },
  { repo: "fnac", path: "1/index.html", title: "Five Nights at Candy's 1", rating: 5, description: "A point-and-click survival game. Initial download can be large.", creditLabel: "web-ports / fnac" },
  { repo: "fnac", path: "2/index.html", title: "Five Nights at Candy's 2", rating: 5, description: "A point-and-click survival game. Initial download can be large.", creditLabel: "web-ports / fnac" },
  { repo: "fnac", path: "3/index.html", title: "Five Nights at Candy's 3", rating: 5, description: "A point-and-click survival game. Initial download can be large.", creditLabel: "web-ports / fnac" },
  { repo: "fnaf-world-refreshed", title: "FNaF World Refreshed", rating: 6, description: "A colorful role-playing adventure with turn-based battles." },
  { repo: "clover-pit", title: "CloverPit", rating: 5, description: "A luck-driven roguelite built around a strange slot machine." },
  { repo: "duck-8", title: "Duck 8", rating: 7, description: "A compact arcade game from the Web-Ports catalog." },
  { repo: "antonblast", title: "Antonblast", rating: 5, description: "A fast, explosive 2D action platformer." },
  { repo: "lethal-ape", title: "Lethal Ape", rating: 4, description: "A 3D browser port with a heavier graphics workload." },
  { repo: "peaks-of-yore", title: "Peaks of Yore", rating: 4, description: "Climb challenging mountain routes in a 3D adventure." },
  { repo: "jumbo-mario", title: "Jumbo Mario", rating: 5, description: "A browser platforming adventure featuring Mario." },
  { repo: "yomi-hustle", title: "Your Only Move Is HUSTLE", rating: 7, description: "A turn-based, physics-driven fighting game." },
  { repo: "gorilla-tag", title: "Gorilla Tag", rating: 2, description: "A 3D movement game. Large download; demanding on memory and graphics.", creditLabel: "web-ports / gorilla-tag" },
  { repo: "the-joy-of-creation-story-mode", title: "The Joy of Creation: Story Mode", rating: 2, description: "A demanding first-person 3D horror game with a large download." },
  { repo: "scoutdingo", title: "Scoutdingo", rating: 5, description: "A browser game from the Web-Ports catalog." },
  { repo: "sugary-spire-pizzano", title: "Sugary Spire: Pizzano's Awesome Night", rating: 5, description: "A colorful 2D platforming adventure." },
  { repo: "gash", title: "Gabriel's Awesome Schoolhouse", rating: 5, description: "A school-themed browser game from the Web-Ports catalog." },
  { repo: "mindwave", title: "Mindwave", rating: 6, description: "A browser game from the Web-Ports catalog." },
  { repo: "power-hover", title: "Power Hover", rating: 5, description: "Race through a colorful 3D hoverboard adventure." },
  { repo: "buster-jam", title: "Buster Jam", rating: 6, description: "A browser game from the Web-Ports catalog." },
  { repo: "fnaf-into-the-pit", title: "Five Nights at Freddy's: Into the Pit", rating: 5, description: "A 2D adventure with a detailed pixel-art world." },
  { repo: "pet-the-cat", title: "Pet the Cat", rating: 8, description: "A small, lightweight browser game." },
  { repo: "talking-hippo", title: "Talking Hippo", rating: 7, description: "A casual browser game." },
  { repo: "countryballsdictator", title: "Countryballs Dictator", rating: 6, description: "A strategy game from the Web-Ports catalog." },
  { repo: "daddygame", title: "Who's Your Daddy?", rating: 4, description: "A comedic asymmetric multiplayer game about a father keeping his baby safe." }
];

// Square WebP covers in assets/covers (store art or the port's own icon).
// Other ports get a generated title card.
const WEB_PORT_COVERS = new Set([
  "hollow-knight-silksong", "cuphead", "hollow-knight", "granny", "celeste", "jsab", "tabs", "geometry-dash",
  "ac-gamecube", "20-minutes", "terraria", "spaceflight-simulator", "untitled-goose-game", "bendy-and-the-ink-machine",
  "pvz", "granny-2", "slime-ranchers", "in-stars-and-time", "garten-of-banban", "clover-pit", "antonblast",
  "peaks-of-yore", "yomi-hustle", "gorilla-tag", "scoutdingo", "mindwave", "power-hover", "buster-jam",
  "fnaf-into-the-pit", "daddygame"
]);

WEB_PORTS.forEach(game => {
  const repoUrl = `https://github.com/web-ports/${game.repo}`;
  const file = game.path || "index.html";
  const fallbackIcon = webPortIcon(game.title);
  GAMES.push({
    title: game.title,
    category: "Engaging",
    rating: game.rating,
    verdict: game.rating <= 3 ? "Estimate: demanding" : game.rating <= 6 ? "Estimate: moderate" : "Estimate: light",
    description: game.download
      ? `${game.description} About ${game.download} to download; needs ${game.memory} GB of RAM or more.`
      : game.description,
    download: game.download,
    memory: game.memory,
    image: !game.path && WEB_PORT_COVERS.has(game.repo) ? cdn(`assets/covers/${game.repo}.webp`) : fallbackIcon,
    imageFallback: fallbackIcon,
    file: `https://cdn.jsdelivr.net/gh/web-ports/${game.repo}/${file}`,
    revealRomPicker: Boolean(game.revealRomPicker),
    credit: game.creditLabel || "web-ports",
    creditUrl: repoUrl
  });
});
