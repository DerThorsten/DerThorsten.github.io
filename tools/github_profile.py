"""The GitHub profile README (the DerThorsten/DerThorsten repository).

    python -I tools/github_profile.py --fetch   refresh tools/github_stats.json from GitHub
    python -I tools/github_profile.py           write github-profile/ from that snapshot

    github-profile/README.md                         intro, chips, cards
    github-profile/assets/banner-{light,dark}.svg    name, headline, and a pyramid of tiles
                                                     that drops in, stands, explodes, repeats
    github-profile/assets/band-{light,dark}.svg      tile dividers; the tiles turn now and then
    github-profile/assets/tech-{light,dark}.svg      technology chips
    github-profile/assets/link-N-{light,dark}.svg    link buttons (LinkedIn, Scholar, ...)
    github-profile/assets/pin-N-{light,dark}.svg     pinned-repository cards
    github-profile/assets/career-{light,dark}.svg    career overview: jobs and degrees on a time line
    github-profile/assets/stats-{light,dark}.svg     numbers and most used languages
    github-profile/assets/calendar-{light,dark}.svg  contribution calendar drawn with tile motifs
    github-profile/assets/years-{light,dark}.svg     contributions per year as stacks of tiles

Everything written is finished output: the README only references the SVGs next to
it, the SVGs carry their fonts (a subset of Jost) and animate with SMIL, so the GitHub
repository needs no script, Action or outside service. Each image exists for GitHub's
light and dark theme. What is shown is written down below (NAME ... EDUCATION); the
numbers come from the snapshot. Templates: tools/templates/github/.

--fetch uses only public data, without a token: the REST API (profile, repositories, the
pinned repositories; about 15 of the 60 requests per hour allowed without a token) and the
public contribution calendar pages.
"""
import argparse
import base64
import datetime
import io
import json
import math
import os
import re
import string
import sys
import urllib.request
from collections import Counter
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TEMPLATES = Path(__file__).resolve().parent / "templates" / "github"
STATS_FILE = Path(__file__).resolve().parent / "github_stats.json"

# --- What the profile shows ---------------------------------------------------------------------

USER = "DerThorsten"
NAME = "Dr. Thorsten Beier"
HEADLINE = "Technical Director · Software Architect"
ABOUT = ("Technical director and senior software architect with a background in physics and a PhD in "
         "computer science. I solve problems.")

# Pinned-repository cards, two per row.
PINS = ["emscripten-forge/recipes", "emscripten-forge/pyjs", "jupyterlite/xeus",
        "jupyterlite/jupyterlite", "jupyter-xeus/xeus-python", "jupyter-xeus/xeus"]

# Chips under the intro: label and colour.
TECH = [("C++", "red"), ("Python", "blue"), ("WebAssembly", "ink"), ("Emscripten", "yellow"),
        ("conda / pixi", "blue"), ("Jupyter", "red"), ("CMake", "ink"), ("PyTorch", "yellow")]

# Link buttons under the intro. `icon`: linkedin | scholar | github | tile.
LINKS = [
    {"text": "Website & CV", "url": "https://derthorsten.github.io", "icon": "tile", "color": "red"},
    {"text": "LinkedIn", "url": "https://www.linkedin.com/in/thorsten-beier-95b121189/", "icon": "linkedin", "color": "blue"},
    {"text": "Google Scholar", "url": "https://scholar.google.com/citations?user=zoHhaQ4AAAAJ", "icon": "scholar", "color": "yellow"},
    {"text": "emscripten-forge", "url": "https://emscripten-forge.org", "icon": "tile", "color": "red"},
]

# The career card, newest first: (title, organisation, start, end); end None = ongoing.
WORK = [
    ("Technical Director", "QuantStack", 2026, None),
    ("Senior Scientific Programmer", "QuantStack", 2021, 2026),
    ("Back-End Architect & Lead Developer", "Quality Match GmbH", 2020, 2021),
    ("Bioinformatician", "European Molecular Biology Laboratory (EMBL)", 2019, 2020),
    ("Digital Image Processing Specialist", "Heidelberg Engineering", 2018, 2019),
    ("Research Associate", "Heidelberg University", 2014, 2018),
    ("Student Research Assistant", "Heidelberg University", 2009, 2014),
]
EDUCATION = [
    ("PhD in Computer Science", "Heidelberg University", 2014, 2018),
    ("M.Sc. in Computer Science", "Heidelberg University", 2011, 2014),
    ("B.Sc. in Physics", "Heidelberg University", 2007, 2011),
]

# --- Colours ------------------------------------------------------------------------------------
# The website's primary colours, but no backgrounds of our own (GitHub's shows through, so
# the images fit every GitHub theme), GitHub's text colours, and translucent tints.
# `bg` stays opaque: it is only drawn on top of tiles.
COLORS = {
    "light": {"red": "#d7381f", "blue": "#1c4f9c", "yellow": "#f1b51c", "accent": "#d7381f",
              "paper": "none", "bg": "#ffffff", "ink": "#1f2328", "text": "#1f2328", "muted": "#59636e",
              "faint": "#818b98", "paper2": "rgba(31,35,40,0.07)", "surface2": "rgba(31,35,40,0.07)",
              "paper3": "rgba(31,35,40,0.16)", "paper4": "rgba(31,35,40,0.32)"},
    "dark": {"red": "#e2553e", "blue": "#5a88d6", "yellow": "#f1b51c", "accent": "#e2553e",
             "paper": "none", "bg": "#0d1117", "ink": "#f0f6fc", "text": "#f0f6fc", "muted": "#9198a1",
             "faint": "#656c76", "paper2": "rgba(240,246,252,0.08)", "surface2": "rgba(240,246,252,0.08)",
             "paper3": "rgba(240,246,252,0.18)", "paper4": "rgba(240,246,252,0.34)"},
}
WIDTH = 840  # width of the full-width cards (GitHub scales them to the README's width)


# --- Fetching the statistics --------------------------------------------------------------------

def get(url):
    headers = {"User-Agent": "profile-stats-fetch", "Accept": "application/vnd.github+json"}
    # In CI the runner's token lifts the API's rate limit of 60 anonymous requests per hour.
    if os.environ.get("GITHUB_TOKEN") and url.startswith("https://api.github.com/"):
        headers["Authorization"] = f"Bearer {os.environ['GITHUB_TOKEN']}"
    return urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30).read().decode()


def api(path):
    return json.loads(get(f"https://api.github.com{path}"))


def contributions(query=""):
    """Contributions per day and the total of one calendar page."""
    page = get(f"https://github.com/users/{USER}/contributions{query}")
    total = int(re.search(r'id="js-contribution-activity-description"[^>]*>\s*([\d,]+)', page)[1].replace(",", ""))
    ids = dict(re.findall(r'data-date="(\d{4}-\d\d-\d\d)" id="(contribution-day-component-[\d-]+)"', page))
    counts = {cid: int(n) for cid, n in re.findall(r'for="(contribution-day-component-[\d-]+)"[^>]*>(\d+) contribution', page)}
    return total, {date: counts.get(cid, 0) for date, cid in sorted(ids.items())}


def fetch():
    user = api(f"/users/{USER}")
    repos, page = [], 1
    while True:
        batch = api(f"/users/{USER}/repos?per_page=100&type=owner&page={page}")
        repos += batch
        if len(batch) < 100:
            break
        page += 1
    own = [r for r in repos if not r["fork"]]
    pins = []
    for repo in PINS:
        r = api(f"/repos/{repo}")
        pins.append({"repo": repo, "description": r["description"] or "", "stars": r["stargazers_count"],
                     "forks": r["forks_count"], "language": r["language"] or ""})
    last_year, days = contributions()
    years = {}
    for year in range(int(user["created_at"][:4]), datetime.date.today().year + 1):
        years[year], _ = contributions(f"?from={year}-01-01&to={year}-12-31")
    stats = {
        "fetched": datetime.date.today().isoformat(),
        "own_repos": len(own),
        "languages": dict(Counter(r["language"] for r in own if r["language"]).most_common(8)),
        "pins": pins,
        "contributions_last_year": last_year,
        "years": years,
        "days": days,
    }
    STATS_FILE.write_text(json.dumps(stats, indent=1, ensure_ascii=False) + "\n")
    print(f"wrote {STATS_FILE.relative_to(REPO)}: {last_year} contributions in the last year, {len(days)} days")


# --- Tiles (the same as the website's tile bands, site/src/ui/tiles.js) ----------------------------

BACKGROUNDS = ["bg", "bg", "bg", "surface2", "surface2", "text", "red", "blue", "yellow"]
FOREGROUNDS = ["red", "blue", "yellow", "text", "bg"]
MOTIFS = [
    ("M0,0L1,0A1,1 0 0 1 0,1Z", 3),  # quarter circle in a corner
    ("M0,0A.5,.5 0 0 0 1,0Z", 2),  # half circle on an edge
    ("M0,.5a.5,.5 0 1 0 1,0a.5,.5 0 1 0 -1,0Z", 2),  # circle
    ("M.2,.5a.3,.3 0 1 0 .6,0a.3,.3 0 1 0 -.6,0Z", 1),  # small circle
    ("M0,.5a.5,.5 0 1 0 1,0a.5,.5 0 1 0 -1,0ZM.28,.5a.22,.22 0 1 0 .44,0a.22,.22 0 1 0 -.44,0Z", 1),  # ring
    ("M0,0L1,0L0,1Z", 2),  # triangle
    ("M0,0L.5,0A.5,.5 0 0 1 0,.5ZM1,1L.5,1A.5,.5 0 0 1 1,.5Z", 1),  # two quarter circles
    ("", 1),  # plain
]
TOTAL = sum(w for _, w in MOTIFS)


def imul(a, b):
    """JavaScript's Math.imul: 32-bit signed multiplication."""
    r = (a * b) & 0xFFFFFFFF
    return r - (1 << 32) if r & 0x80000000 else r


def random(a, b):
    """The same number in [0, 1) as random(a, b) in tiles.js."""
    h = imul(a, 374761393) ^ imul(b, 668265263)
    h = imul(h ^ ((h & 0xFFFFFFFF) >> 13), 1274126177)
    return ((h ^ ((h & 0xFFFFFFFF) >> 16)) & 0xFFFFFFFF) / 4294967296


def tile(col, seed):
    """Background, foreground, motif path and rotation of tile `col`, as in tiles.js."""
    def pick(items, n):
        return items[int(random(col, seed * 16 + n) * len(items))]

    bg = pick(BACKGROUNDS, 0)
    fg = pick([c for c in FOREGROUNDS if c != bg and not (bg == "surface2" and c == "bg")], 1)
    r = random(col, seed * 16 + 2) * TOTAL
    for motif, weight in MOTIFS:
        r -= weight
        if r < 0:
            break
    return {"bg": bg, "fg": fg, "path": motif, "turn": int(random(col, seed * 16 + 3) * 4) * 90}


def tile_row(cols, seed):
    """A row of tiles; tiles on the page colour are left transparent (`paper`)."""
    tiles = [tile(col, seed) for col in range(cols)]
    return [{**t, "bg": "paper" if t["bg"] == "bg" else t["bg"]} for t in tiles]


# The pyramid's blocks (as blockLook in site/src/bubbles/blocks.js): always a coloured
# background, a motif and a hairline black border.
BLOCK_BACKGROUNDS = ["text", "red", "blue", "yellow", "surface2"]
BLOCK_MOTIFS = [m for m, _ in MOTIFS[:4]] + [MOTIFS[5][0], MOTIFS[6][0]]


def block_look(i):
    def rand(n):
        return random(i + 1, n + 7)

    bg = BLOCK_BACKGROUNDS[int(rand(0) * len(BLOCK_BACKGROUNDS))]
    fgs = [c for c in FOREGROUNDS if c != bg and not (bg == "surface2" and c == "bg")]
    return {"bg": bg, "fg": fgs[int(rand(1) * len(fgs))],
            "path": BLOCK_MOTIFS[int(rand(2) * len(BLOCK_MOTIFS))], "turn": int(rand(3) * 4) * 90}


def pyramid(rows, size, right, bottom):
    """Blocks of a pyramid standing on (right, bottom): top-left corners and looks."""
    out = []
    for row in range(rows):
        n = rows - row
        left = right - n * size - row * size / 2
        for i in range(n):
            out.append({"x": left + i * size, "y": bottom - (row + 1) * size, **block_look(len(out))})
    return out


# --- Fonts: embedded subsets, and text widths for the layout --------------------------------------

FONT_FILES = {400: "Jost-400-Book.otf", 600: "Jost-600-Semi.otf", 700: "Jost-700-Bold.otf"}
CHARACTERS = string.printable + "·–—’“”…äöüÄÖÜßé"


class Font:
    def __init__(self, weight):
        from fontTools import subset
        from fontTools.ttLib import TTFont
        # No new timestamp on save: the same input gives the same bytes (stable diffs).
        font = TTFont(REPO / "cv" / "fonts" / FONT_FILES[weight], recalcTimestamp=False)
        self.upm = font["head"].unitsPerEm
        self.advance = {code: font["hmtx"][glyph][0] for code, glyph in font.getBestCmap().items()}
        options = subset.Options()
        options.layout_features = ["kern", "liga"]
        sub = subset.Subsetter(options)
        sub.populate(text=CHARACTERS)
        sub.subset(font)
        buf = io.BytesIO()
        font.save(buf)
        self.data_uri = "data:font/otf;base64," + base64.b64encode(buf.getvalue()).decode()

    def width(self, text, size, spacing=0.0):
        """Advance width in px (no kerning; close enough for layout)."""
        units = sum(self.advance.get(ord(ch), self.upm // 2) for ch in text)
        return units * size / self.upm + spacing * len(text)


def wrap(font, text, size, width, lines=2):
    """Greedy line breaking by measured width; the last line ends in … when cut."""
    out, words = [], text.split()
    while words and len(out) < lines:
        line = words.pop(0)
        while words and font.width(f"{line} {words[0]}", size) <= width:
            line += " " + words.pop(0)
        out.append(line)
    if words:
        out[-1] = out[-1].rstrip(".,;") + "…"
    return out


# --- Animations (SMIL keyframes) ----------------------------------------------------------------------

LINEAR, FALL, RISE, OUT = "0 0 1 1", "0.55 0 1 0.45", "0 0.55 0.45 1", "0.2 0.7 0.3 1"


def keyframes(frames):
    """[(time, value, spline to the next frame)] -> SMIL attributes for calcMode="spline"
    (`vals`, not `values`: Jinja would find the dict method first)."""
    return {"keyTimes": ";".join(f"{t:.4f}" for t, _, _ in frames),
            "vals": ";".join(v for _, v, _ in frames),
            "keySplines": ";".join(s for _, _, s in frames[:-1])}


def animated_blocks(width, height, tile, rows, pad):
    """The banner pyramid with its animation: the blocks fall in one by one (bottom row
    first), bounce, stand, are blown away from a point under the pyramid, and repeat."""
    floor = height - tile - 3
    blocks = pyramid(rows, tile, width - pad, floor)
    blast_x = sum(b["x"] for b in blocks) / len(blocks) + tile / 2
    for i, b in enumerate(blocks):
        land = 0.05 + i * 0.03
        top = -(b["y"] + tile + 8)
        dx, dy = b["x"] + tile / 2 - blast_x, b["y"] + tile / 2 - (floor + tile)
        n = math.hypot(dx, dy) or 1
        dist = 420 + 260 * random(i, 91)
        ex, ey = dx / n * dist, dy / n * dist - 120
        spin = (1 if dx >= 0 else -1) * (120 + 300 * random(i, 92))
        boom, gone, h = 0.84, 0.9, tile / 2
        b["move"] = keyframes([
            (0, f"0 {top:.1f}", LINEAR), (land - 0.04, f"0 {top:.1f}", FALL), (land, "0 0", RISE),
            (land + 0.012, "0 -6", FALL), (land + 0.024, "0 0", LINEAR), (boom, "0 0", OUT),
            (gone, f"{ex:.1f} {ey:.1f}", LINEAR), (1, f"{ex:.1f} {ey:.1f}", LINEAR)])
        b["spin"] = keyframes([
            (0, f"0 {h} {h}", LINEAR), (boom, f"0 {h} {h}", OUT),
            (gone, f"{spin:.0f} {h} {h}", LINEAR), (1, f"{spin:.0f} {h} {h}", LINEAR)])
    return blocks


def turning_band(cols, seed):
    """A tile row where each patterned tile turns a quarter now and then (own period, offset)."""
    tiles = tile_row(cols, seed)
    for i, t in enumerate(tiles):
        period = 7 + 9 * random(i, seed * 16 + 5)
        at = random(i, seed * 16 + 6) * 0.9
        t["dur"] = f"{period:.1f}s"
        t["turns"] = keyframes([(0, "0 .5 .5", LINEAR), (at, "0 .5 .5", "0.5 0 0.3 1"),
                                (at + 0.08, "90 .5 .5", LINEAR), (1, "90 .5 .5", LINEAR)])
    return tiles


# --- Cards ---------------------------------------------------------------------------------------------

def link_buttons(fonts):
    out = []
    for link in LINKS:
        label = link["text"].upper()
        out.append({**link, "label": label, "w": round(44 + 14 + fonts[600].width(label, 14, 1.6) + 12 + 14 + 14, 1)})
    return out


def tech_chips(fonts):
    """Chips in rows (a coloured square and the label), with their positions."""
    chips, x, y = [], 0.0, 0
    for label, color in TECH:
        label = label.upper()
        w = 14 + 12 + 10 + fonts[600].width(label, 14, 1.4) + 12
        if x + w > WIDTH:
            x, y = 0.0, y + 44
        chips.append({"label": label, "color": color, "x": round(x, 1), "y": y, "w": round(w, 1)})
        x += w + 10
    return chips, y + 36


def pins(stats, fonts):
    out, fetched = [], {p["repo"]: p for p in stats["pins"]}
    for repo in PINS:
        if repo not in fetched:
            sys.exit(f"{repo} is not in {STATS_FILE.name}; run with --fetch")
        s = fetched[repo]
        owner, name = repo.split("/")
        out.append({"owner": owner + "/", "name": name, "repo": repo, "url": f"https://github.com/{repo}",
                    "owner_w": round(fonts[600].width(owner + "/", 15), 1),
                    "lines": wrap(fonts[400], s["description"], 15, 350),
                    "language": s["language"], "stars": f"{s['stars']:,}", "forks": f"{s['forks']:,}",
                    "lang_w": round(fonts[600].width(s["language"], 13, 0.5), 1),
                    "stars_w": round(fonts[600].width(f"{s['stars']:,}", 13, 0.5), 1)})
    return out


def numbers(stats):
    return [
        {"value": f"{sum(stats['years'].values()):,}", "label": "contributions", "shape": "circle", "color": "red"},
        {"value": f"{stats['contributions_last_year']:,}", "label": "in the last year", "shape": "square", "color": "blue"},
        {"value": f"{sum(1 for n in stats['days'].values() if n)}", "label": "active days", "shape": "triangle", "color": "yellow"},
        {"value": f"{stats['own_repos']}", "label": "own repositories", "shape": "quarter", "color": "ink"},
    ]


LANGUAGE_COLORS = ["red", "blue", "yellow", "ink", "paper4", "muted", "faint", "paper3"]


def languages(stats, fonts):
    """The bar's segments and the legend's positions (wrapping)."""
    total = sum(stats["languages"].values())
    out, x, lx, ly = [], 0.0, 0.0, 0
    for i, (name, count) in enumerate(stats["languages"].items()):
        w = (WIDTH - 48) * count / total
        label = f"{name} {round(100 * count / total)}%"
        lw = 18 + fonts[600].width(label, 13, 0.3) + 22
        if lx + lw > WIDTH - 48:
            lx, ly = 0.0, ly + 24
        out.append({"label": label, "x": round(x, 2), "w": round(w, 2), "lx": round(lx, 1), "ly": ly,
                    "color": LANGUAGE_COLORS[i % len(LANGUAGE_COLORS)]})
        x += w
        lx += lw
    return out, ly


def calendar(stats):
    """Cells (week column, weekday row), level 0..4 from the quartiles of the active days."""
    days = stats["days"]
    dates = [datetime.date.fromisoformat(d) for d in days]
    start = dates[0] - datetime.timedelta(days=(dates[0].weekday() + 1) % 7)  # back to Sunday
    active = sorted(n for n in days.values() if n)
    q = [active[int(len(active) * f)] for f in (0.25, 0.5, 0.75)] if active else [1, 2, 3]
    cells, months, last_month = [], [], None
    for date, n in zip(dates, days.values()):
        col, row = (date - start).days // 7, (date.weekday() + 1) % 7
        level = 0 if not n else 1 + sum(n > t for t in q)
        cells.append({"col": col, "row": row, "level": level, "turn": int(random(col, row) * 4) * 90})
        if row == 0 and date.month != last_month:
            months.append({"col": col, "name": date.strftime("%b")})
            last_month = date.month
    if len(months) > 1 and months[1]["col"] - months[0]["col"] < 3:
        months.pop(0)  # a partial first month would collide with the next label
    return cells, months, cells[-1]["col"] + 1


YEAR_COLORS = ["red", "blue", "yellow", "ink"]
PER_TILE = 100


def year_stacks(stats):
    """Per year: tiles of 100 contributions, two per row, the remainder as a smaller motif.
    Starts with the first year that has at least 50 contributions."""
    first = min(y for y, n in stats["years"].items() if n >= 50)
    out, order = [], 0
    for i, (year, n) in enumerate((y, n) for y, n in stats["years"].items() if y >= first):
        full, rest = divmod(n, PER_TILE)
        tiles = []
        for k in range(full + (1 if rest else 0)):
            motif = "full" if k < full else ("small" if rest < PER_TILE / 2 else "quarter")
            tiles.append({"k": k, "motif": motif, "order": order, "turn": int(random(year, k) * 4) * 90})
            order += 1
        out.append({"year": year, "n": f"{n:,}", "tiles": tiles, "color": YEAR_COLORS[i % len(YEAR_COLORS)],
                    "rows": math.ceil(len(tiles) / 2)})
    return out


CAREER_X, CAREER_ROW = 400, 46  # where the timeline starts; height of one entry


def career(stats, fonts):
    """Jobs and degrees as rows: text on the left, a bar on a year axis."""
    # Ongoing entries end at the snapshot date, so the output changes only with new stats.
    today = datetime.date.fromisoformat(stats["fetched"])
    now = today.year + (today.timetuple().tm_yday - 1) / 365
    groups = [{"name": name, "color": color, "rows": [
        {"title": title,
         "sub": wrap(fonts[400], f"{org} · {start}–{end or 'today'}", 13, CAREER_X - 50, 1)[0],
         "start": start, "end": end or now, "ongoing": end is None} for title, org, start, end in entries]}
        for name, color, entries in (("WORK", "red", WORK), ("EDUCATION", "blue", EDUCATION))]
    first = min(r["start"] for g in groups for r in g["rows"])
    span = (WIDTH - 24 - CAREER_X, first, now)
    ticks = list(range(first + (-first % 4), int(now) + 1, 4))
    return groups, span, ticks


# --- Main ------------------------------------------------------------------------------------------------

def generate(out):
    from jinja2 import Environment, FileSystemLoader, StrictUndefined
    env = Environment(loader=FileSystemLoader(TEMPLATES), undefined=StrictUndefined,
                      trim_blocks=True, lstrip_blocks=True, keep_trailing_newline=True)
    stats = json.loads(STATS_FILE.read_text())
    stats["years"] = {int(year): n for year, n in stats["years"].items()}
    fonts = {weight: Font(weight) for weight in FONT_FILES}

    # Only assets/ and README.md belong to the generator; the rest of the folder (e.g. its
    # .git when it is the profile repository itself) is left alone.
    (out / "assets").mkdir(parents=True, exist_ok=True)
    for old in (out / "assets").glob("*.svg"):
        old.unlink()

    def write(path, template, **values):
        (out / path).write_text(env.get_template(template).render(**values))
        print(f"wrote {path}")

    banner = {"width": 1280, "height": 320, "tile": 40, "pad": 64, "rows": 5}
    cols = math.ceil(banner["width"] / banner["tile"])
    chips, chips_h = tech_chips(fonts)
    pin_cards = pins(stats, fonts)
    langs, langs_h = languages(stats, fonts)
    cells, months, weeks = calendar(stats)
    groups, span, ticks = career(stats, fonts)
    buttons = link_buttons(fonts)
    for theme, c in COLORS.items():
        common = {"c": c, "fonts": {weight: font.data_uri for weight, font in fonts.items()}, "width": WIDTH}
        write(f"assets/banner-{theme}.svg", "banner.svg.j2", **common, b=banner, name=NAME.upper(),
              headline=HEADLINE.upper(), top=tile_row(cols, 1), bottom=tile_row(cols, 0),
              blocks=animated_blocks(banner["width"], banner["height"], banner["tile"], banner["rows"], banner["pad"]))
        write(f"assets/band-{theme}.svg", "band.svg.j2", **common, tile=24, tiles=turning_band(60, 3))
        write(f"assets/tech-{theme}.svg", "tech.svg.j2", **common, chips=chips, height=chips_h)
        for i, button in enumerate(buttons):
            write(f"assets/link-{i}-{theme}.svg", "link.svg.j2", **common, l=button)
        for i, pin in enumerate(pin_cards):
            write(f"assets/pin-{i}-{theme}.svg", "pin.svg.j2", **common, pin=pin, accent=c["red"])
        write(f"assets/career-{theme}.svg", "career.svg.j2", **common, groups=groups, span=span, ticks=ticks,
              x0=CAREER_X, row_h=CAREER_ROW)
        write(f"assets/stats-{theme}.svg", "stats.svg.j2", **common, numbers=numbers(stats), langs=langs,
              langs_h=langs_h, fetched=stats["fetched"])
        write(f"assets/calendar-{theme}.svg", "calendar.svg.j2", **common, cells=cells, months=months, weeks=weeks,
              total=f"{stats['contributions_last_year']:,}")
        write(f"assets/years-{theme}.svg", "years.svg.j2", **common, stacks=year_stacks(stats), per_tile=PER_TILE)

    write("README.md", "README.md.j2", name=NAME, headline=HEADLINE, about=ABOUT, buttons=buttons,
          pins=pin_cards, fetched=stats["fetched"])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--fetch", action="store_true", help="refresh the statistics snapshot instead of generating")
    ap.add_argument("--out", type=Path, default=REPO / "github-profile")
    args = ap.parse_args()
    if args.fetch:
        fetch()
    else:
        generate(args.out)


if __name__ == "__main__":
    main()
