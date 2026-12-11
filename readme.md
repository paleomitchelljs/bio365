# BIO 365 lectures

Lecture decks for BIO 365: the five tetrapod decks, one per outline in
`comparative/lectures/outlines/`, and the fish decks, built backwards from the 2026 lectures
(the 2026 BIOL 440 PowerPoints, the 365 transcripts, and figures from the paper bank, clipped into
`outlines/images/F*_…/`). Static pages, no build step: open `index.html`, which lists
the lectures and links to the phylogeny practice site (jonsmitchell.com/phylo).

| Folder | Lecture |
|---|---|
| [`cyclostomata/`](cyclostomata/) | Hagfish and lampreys, with their anatomy (the 2026 PowerPoint, slide for slide) |
| [`chondrichthyes/`](chondrichthyes/) | Chimaeras, sharks and rays, with the organ-system slides (the 2026 PowerPoint, slide for slide) |
| [`actinopterygii/`](actinopterygii/) | Ray-finned fish (the 2026 PowerPoint, slide for slide) |
| [`actinistia/`](actinistia/) | Sarcopterygii and coelacanths (first part of one class with Dipnoi) |
| [`dipnoi/`](dipnoi/) | Lungfish (second part of that class) |
| [`caudata/`](caudata/) | 1. Salamanders |
| [`diapsida/`](diapsida/) (was `reptiles/`, which now redirects) | 2. Diapsida: Testudines, Crocodylia, *Sphenodon* (birds and squamates have their own) |
| [`squamata/`](squamata/) | 3. Lizards and snakes |
| [`aves/`](aves/) | 4. Birds |
| [`mammalia/`](mammalia/) | 5. Mammals |
| [`highlights/`](highlights/) | Birds and Mammals in 24 slides: characteristics, convergent features, major groups |
| [`tree/`](tree/) | The whole course on one zoomable tree, every node named (a reference for jonsmitchell.com/phylo) |

## What is on a slide, and what is not

Slides carry clade names, anatomical terms, the odd number, and pictures. The
explanation is said aloud. Press **S** for a second window with each slide's notes:
the outline's points, its ⚠ corrections, and the "verify" flags. Keys typed in the
notes window drive the deck, so it can sit on the laptop screen while the deck projects.

Other keys: → / space next, ← back, `[` `]` previous/next slide, **L** level
(1 condensed, 2 adds the outlines' optional and ⏩ blocks), **T** whiteboard/chalkboard,
**B** blank, **C** clock, **F** full screen (also the corner-arrows button in the bar;
Esc leaves). The clock's plan is scaled to each outline's own timing
(`minutes` in `content.js`).

## Voice

Words on slides and in the notes come from the comparative course itself: the 365 and 440
lecture transcripts and the 440 PowerPoints. Nothing from other courses' style guides.

- **Slides read like the old 440 slides:** capitalized fragments ("Ribs used to breathe", "Scapula
  sits deep to ribs", "Keratin in skin (+ claws)"), "!" on the diagnostic feature ("Foramen of
  Panizza!", "Osteoderms!", "Hard palate!"), and titles as "Clade: Subclade (~N sp)" or a plain
  phrase ("Breathing in a box", "Amniotes: Temporal Opening").
- **Speaker notes are outline bullets of facts**: terms, numbers, who has what, sources, and
  corrections stated as facts. No advice, no stage directions, no scripted speech. A nested array in
  `notes` is shown as sub-bullets of the bullet before it.
- **Terms:** always the anatomical term, with the plain gloss alongside, never in place of it, the way
  the lectures do it ("bend side to side… with lateral flexion", "it moves dorsoventrally";
  "osteoderms, bones in the skin"; "thecodont, socket teeth"). The root goes in passing ("osteo is
  bone, derm is skin"; "acro, like acrobat").
- **No paper citations in slide headers**; figure captions keep their credits. No subtitles.
- **No test framing.** Nothing says "on a test", "exam", or "not tested"; say what the fact is useful for
  (telling a skull, a fossil or a roadkill apart; comparing how two animals solve the same problem).
  The clue slides are "Key traits for identification"; what is shown only for context says so.

## How it is built

- `shared/`: the deck engine from the fs110 decks (`deck.js`, `parts/plate.js`,
  `parts/fig.js`, `parts/intro.js`, `parts/util.js`), plus:
  - `parts/tree.js`: trees from text in the phylo course-tree format. A "where we are"
    slide is the course tree cut down to one line, with each side branch folded into a tip
    named for its crown. Group trees light clades a build at a time and tick
    synapomorphies on stems. Plates can carry a small wordless tree in the header.
  - `coursetree.js`: the course tree, copied from `phylo/docs/js/course.js`. Re-copy
    with `python3 tools/sync_course_tree.py` when that changes.
  - `parts/extra.js`: cover, "Key traits for identification" clue tables, term grids.
  - `kit.js`: the builders each `content.js` uses.
- `<deck>/js/content.js`: every word on the slides and in the notes. Edit here.
- `<deck>/img/`, `<deck>/js/dims.js`: written by `python3 tools/assets.py`, which copies
  each picture `content.js` names from the outlines folder (figures to JPEG; the GIFs with
  their drawn-in title and caption cropped off). `--prune` removes unused files.
- Photos of the animals are CC-licensed iNaturalist or Wikimedia Commons pictures where a
  clear one exists, credited in the caption (photographer · source · licence), and
  otherwise pictures from the old BIOL 440 PowerPoints. `tools/photos.tsv` lists each one
  and where it came from (the iNaturalist observation, or the deck and slide), and
  `python3 tools/photos.py` fetches them into `img/` (`ph_*.jpg`, `fig_*.jpg`). Run it
  before `assets.py`.
- 3D models (`K.sf(uid, caption, {short})` in `content.js`) show on their slide as an animated
  WebP of the model turning slowly: a full turn in yaw, then pitch, then roll (`img/3d_<uid>.webp`).
  Before recording, the model is turned through a few poses and the camera moved so everything it
  sweeps fills the frame; the file is then cropped to what the model covered, so the slide shows the
  skull rather than a box of background, and it sits on the slide without a frame. So
  nobody has to stand at the computer to turn them, and nothing waits on the network. Each
  deck's **3D models** slide, near the end, gathers them all for students: click a tile and the
  live Sketchfab viewer loads there, to drag and zoom. Make them with
  `python3 tools/sf_gifs.py` (needs Playwright, ffmpeg, img2webp and the network; see its header)
  before `assets.py`; it skips files that already exist (`--force` to remake, `--only <uid>` for one).
- Muscle chips are filed by block, in colour: a chip or picture label with `m: 'epax' | 'hypax' |
  'limb' | 'a1' | 'a2' | 'a3' | 'hb'` gets a coloured tag (epaxial, hypaxial, limb, arch 1 · V,
  arch 2 · VII, arch 3+ · IX–XI, hypobranchial). The chip then says only what is new
  ("interhyoideus → quadratopectoralis", "transversus squeezes"); individual names that students
  need not learn go to the notes. Colours are `--m-*` in `deck.css`, tag words `D.MBLOCK` in
  `plate.js`.
- Each deck ends: clues, practice tree, its answer, 3D models. No closing "Practice tips" slide.
- Section cards and titles do not use the word "kit" ("Snakes", "Mammal Characteristics").
- Plates lay their pictures out themselves: one row, two rows, or a 3D model full height
  with photos stacked beside it, whichever shows the most. Figures come before words: a plate's
  chips go under the pictures (sitting right under them, the two centred together) or in a column
  at the left, whichever shows the pictures bigger. Tables (grids, identification clues) set
  their type as large as the slide allows. `rows: 1` forces one row;
  `rows: [2, 2]` forces that split (two rows of two).
  A panel with `swap: [{src, at}]` changes picture at those builds (the turtle breathing
  stills, drawn by `python3 tools/draw_turtle_breathing.py`; the Squamata fang, chameleon-tongue and
  posture stills, drawn by `python3 tools/draw_squamata.py`).

## Check before class

- **Figures are copyrighted** paper figures, published here with a citation on each, as
  in fs110. The 3D renders carry their Sketchfab licence or MorphoSource specimen line.
- **Photo credits.** Pictures kept from the old slides (no clean CC replacement: cirri,
  courtship, tongue projection, garter snake eating a newt, the olm, the aquatic adult
  newt, regeneration) were found by web image search and their sources were never
  recorded. Each slide's notes list these as "source not recorded".
  `tools/photos.tsv` says where each came from.
- **3D models in class are animations** (WebP), so they work offline. Only the 3D models slide at
  the end needs the network. Animations of models without a CC licence (Blackburn Lab, Florida Museum, and
  others whose caption names no licence) are screen captures of the public embed, credited
  in the caption; check that is acceptable before posting publicly. The _Dibamus_ skull (`squamata/img/dm_Dibamus-skull.webp`) is the same kind of capture: DigiMorph's
  roll movie, tinted and keyed onto the slide colour (how, in `tools/photos.tsv`).
- **The model animations are recorded 900 px wide** and cropped to the model (about 600 px a side
  for a skull); slides enlarge them at most 2×, and any other picture at most 1.6×.
- **Trees are fully resolved.** Where students need not know the order inside a clade
  (Salamandroidea, Neoaves, Afroaves, Afrotheria) it is still drawn, from a current
  phylogenomic tree named in the notes (Hime et al. 2021 for salamanders, Stiller et al.
  2024 for birds), and the notes say it is shown for context. L3's practice answer puts the racer
  with the cobra and coral snake (elapids sister to colubrids), as the outline's own note
  says, not with the vipers as its sketch does.
- Not used: the course-root files that were still syncing (`turtleMuscles.png`,
  `alligator_xsec.png`, `salvator_skull.png`, `stellarseacow.jpg`, `anklebones.jpg`,
  `mammal_female_reproductiveTract.pdf`), Uno et al. 2025, and the _Amphisbaena_ mesh
  whose ID is doubtful.

## The vertebrate tree

`tree/js/data.js` holds the groups, their features and example animals; `tree/js/core.js` the parsing
and layout; `tree/js/app.js` the page. It follows `coursetree.js` (living groups only; birds and mammals
cut to four tips each), and `tests/tree.test.js` checks the two agree. Names in italics were not used in
lecture. Tip photos: `python3 tools/tree_photos.py`.

## Tests

```
node tests/decks.test.js
node tests/tree.test.js
```

Every picture named exists and is sized, every clade a tree lights or ticks is in that
tree, every path finds both ends in the course tree, and the minutes per level.

## Publishing

Push to `main`, then **Settings → Pages → Deploy from a branch**, `main`, `/ (root)`.
`.nojekyll` stays at the top so Pages serves the folders as they are.
