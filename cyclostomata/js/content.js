/* Cyclostomata (hagfish and lampreys). Taught in lec09–lec12 (2026), with the organ-system material that
 * used them as the first examples; condensed here to one ~45-min class at level 1.
 * From the 2026 BIOL 440 PowerPoint (Lec05_Agnatha), the 365 lectures 9–12 (2026), the 440 lectures 17–18
 * and their notes, and the paper bank (Miyashita 2020; Pombal & Megías 2019).
 * Level 1: where cyclostomes sit, fossils, the hagfish body, slime, feeding, the lamprey disc, the lamprey
 * life cycle and the ammocoete, hagfish vs. lamprey anatomy, breathing, hearts. Level 2: brains and nerves,
 * gut, skeleton.
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;

  const CYC = `
Vertebrata
  Cyclostomata | circle mouths
    Myxini | hagfish · ~80 sp
    Petromyzontida | lampreys · ~40 sp
  Gnathostomata | jaw mouths`;
  const cyc = (hi) => ({ src: CYC, hi });

  const PRACTICE = `
Chordata
  amphioxus
  .
    tunicate
    Vertebrata
      Cyclostomata
        hagfish
        Petromyzontida
          sea lamprey
          brook lamprey
      Gnathostomata
        shark
        Osteichthyes
          perch
          human`;

  const segments = [
    K.cover('Cyclostomata', {
      pic: 'img/ph_hagfish.jpg', cap: 'Hagfish',
      notes: [
        "Sections: hagfish · lampreys · hagfish vs. lamprey",
        "Level 1 ≈ 45 min",
        "Picture: 2026 BIOL 440 slides (Lec05, slide 2); source not recorded"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Chordata', to: 'Cyclostomata',
      steps: [{}, { hi: ['Vertebrata'] }, { hi: ['Cyclostomata'] }],
      notes: [
        "Vertebrata: Cyclostomata + Gnathostomata (living)",
        "Gnathostomata = jaw mouth; Cyclostomata = circle mouth",
        "\"Agnatha\": jawless grade (cyclostomes + fossil ostracoderms); not a clade"
      ]
    }),

    K.tree('tree', 'Cyclostomata (~120 sp)', {
      min: 2, src: CYC, subs: true,
      steps: [{}, { hi: ['Cyclostomata'] }, { hi: ['Myxini'] }, { hi: ['Petromyzontida'] }],
      marks: [
        { on: 'Cyclostomata', text: 'Keratin teeth, pouched gills', at: 1 },
        { on: 'Myxini', text: 'Slime! No eye muscles', at: 2 },
        { on: 'Petromyzontida', text: 'Oral disc, ammocoete larva', at: 3 }
      ],
      notes: [
        "Cyclostome monophyly: molecular data (genes, microRNAs); older morphological trees put lampreys closer to gnathostomes",
        [
          "Hagfish are not the \"primitive\" vertebrate; many hagfish traits are losses"
        ],
        "Shared: no jaws; keratinous teeth on a protrusible lingual apparatus; pouch-shaped gills; single median nostril (nasohypophyseal); no paired fins",
        "Myxini ~80 species (_Myxine_, _Eptatretus_); Petromyzontiformes ~40 species",
        "Seven pharyngeal arches ancestral; hagfish up to 16 gill pouches (derived)"
      ]
    }),

    K.plate('two', 'Two circle mouths', {
      min: 2, mini: cyc('Cyclostomata'),
      head: { name: 'Hagfish and lampreys' },
      panels: [
        I('fig_hagfish-vs-lamprey.jpg', 'Hagfish (a) and lamprey (b)'),
        I('ph_lamprey.jpg', 'Lamprey', { at: 1 })
      ],
      foot: [
        { text: 'Hagfish: tentacles, slime glands, many gill pouches' },
        { text: 'Lamprey: oral disc, 7 gill openings, dorsal fins', at: 1 },
        { text: 'No jaws, no paired fins, no scales', at: 2 }
      ],
      notes: [
        "Eel-shaped; no paired fins; no scales; no bone",
        "Hagfish: barbels (\"tentacles\"), row of slime-gland pores, gill openings far back",
        "Lamprey: oral disc, eyes, 7 round gill openings behind the head, two dorsal fins",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 2, 8)"
      ]
    }),

    K.plate('fossils', 'Fossil cyclostomes', {
      min: 2, mini: cyc('Cyclostomata'),
      head: { name: 'Fossil cyclostomes', facts: 'soft bodies, rare fossils' },
      panels: [
        I('fig_cyclostome-fossils.jpg', '_Myxinikela_ and _Mayomyzon_, Mazon Creek'),
        I('fig_hagfish-tree.jpg', 'Miyashita et al. 2019', { label: '_Tethymyxine_, a Cretaceous hagfish', at: 1 })
      ],
      foot: [
        { text: '~307 Ma hagfish + lamprey' },
        { text: 'Rare to fossilize, not rare animals', at: 1 }
      ],
      notes: [
        "Mazon Creek, Illinois: ~307 Ma (Pennsylvanian), not 280 Ma",
        [
          "_Myxinikela siroka_: stem hagfish (Miyashita 2020)",
          "_Mayomyzon pieckoensis_: lamprey"
        ],
        "_Tethymyxine tapirostrum_: Cretaceous (~100 Ma), Lebanon; keratinous teeth and slime-gland traces (Miyashita et al. 2019, _PNAS_)",
        "Fossil record spotty because preservation conditions are rare, not because the animals were",
        "Lampreys: body form little changed since the Devonian; Devonian–Carboniferous lamprey larvae differ from ammocoetes"
      ]
    }),

    /* ============================================================ hagfish */
    K.part('p-hag', 'Myxini'),

    K.plate('hagfish', 'Hagfish body', {
      min: 2.5, mini: cyc('Myxini'),
      head: { name: 'Myxini: Hagfish (~80 sp)' },
      panels: [
        I('fig_hagfish-labelled.jpg', 'Hagfish, external and sagittal')
      ],
      foot: [
        { text: 'No vertebrae' },
        { text: 'Eyes under the skin, no eye muscles', at: 1 },
        { text: 'Barbels · one nostril', at: 1 },
        { text: 'Gills open by one pore', at: 2 }
      ],
      side: true,
      notes: [
        "Notochord for life; no neural arches (lampreys: arcualia); rudimentary vertebral elements in the tail of _Eptatretus_ embryos (Ota et al. 2011)",
        "Eyes: no lens, covered by skin; extraocular muscles and CN III, IV, VI lost",
        [
          "Organs that stop being used shrink until drift, not selection, controls them; costly muscles are lost entirely"
        ],
        "Barbels around the mouth and nostril: touch and chemosensing",
        "Single nostril opens into the pharynx; water drawn in by the velum",
        "Gills: 5–16 pairs of pouches",
        [
          "_Myxine_: all pouches drain to one external opening per side",
          "_Eptatretus_: separate openings"
        ],
        "Body fluids isosmotic with seawater (the only vertebrates that are)",
        "Direct development: large yolky eggs, no larva"
      ]
    }),

    K.plate('hagfish-feed', 'Hagfish feeding', {
      min: 2, mini: cyc('Myxini'),
      head: { name: 'Myxini: Cyclostome "jaws"' },
      panels: [
        I('ph_hagfish-teeth.jpg', '_Eptatretus cirrhatus_ · Zintzen et al.', { label: 'tooth plates everted' }),
        I('fig_hagfish-toothplate.jpg', 'Tooth plate retracted, protracted', { at: 1 }),
        I('ph_hagfish-carcass.jpg', 'Hagfish in a carcass', { at: 2 }),
        I('hagfish-knot.gif', 'Hagfish knotting', { at: 2 })
      ],
      foot: [
        { text: 'Mouth opens sideways' },
        { text: 'Keratin tooth plates pull in and out', at: 1 },
        { text: 'Tie a knot for leverage', at: 2 }
      ],
      notes: [
        "Tooth plates (keratin) on a cartilaginous lingual apparatus; protractor and retractor muscles slide it; the plates fold open and grasp",
        "Scavenge carcasses (whale falls); also hunt polychaetes and fish in burrows",
        "Knotting: a knot slid down the body braces against the carcass to tear flesh; also strips off slime",
        "Absorb dissolved organic nutrients across the skin and gills (Glover et al. 2011)",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 14, 59)"
      ]
    }),

    K.plate('slime', 'Slime', {
      min: 2.5, mini: cyc('Myxini'),
      head: { name: 'Slime Time' },
      panels: [
        I('ph_slime-hands.jpg', 'Hagfish slime'),
        I('ph_slime-road.jpg', 'Oregon, July 2017', { label: 'hagfish truck crash', at: 1 }),
        I('ph_slime-car.jpg', 'Oregon, July 2017', { at: 1 })
      ],
      foot: [
        { text: 'Clogs a predator\'s gills' },
        { text: 'Gallons in minutes', at: 1 },
        { text: 'Protein goo: hose it off', at: 1 }
      ],
      notes: [
        "Released when attacked: fills the predator's mouth and gills; predator spits the hagfish out (Zintzen et al. 2011, video)",
        "Also used against prey in burrows",
        "~150 slime glands in rows along each side",
        "US-101, Oregon, July 2017: truck of ~3,400 kg of hagfish overturned; fire hoses needed",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 19–21); sources not recorded"
      ]
    }),

    K.plate('threads', 'Thread cells', {
      min: 2, mini: cyc('Myxini'),
      head: { name: 'Slime: Thread cells' },
      panels: [
        I('fig_slime-gland.jpg', 'Slime gland'),
        I('fig_thread-skein.jpg', 'Coiled thread skein', { at: 1 })
      ],
      foot: [
        { text: 'Gland thread cells + mucous cells' },
        { text: 'Thread coiled in loops, cone in cone', at: 1 },
        { text: 'Unravels to ~15 cm in a split second', at: 2 }
      ],
      notes: [
        "Two cell types: gland thread cells (GTC) and gland mucous cells (GMC)",
        "Each GTC holds one thread: 1–3 µm wide, ~150 mm long, coiled as a skein of nested conical loops",
        "Skein unravels in a fraction of a second after ejection without tangling",
        "Threads bind the mucus; seawater becomes slime (dilute ~10,000-fold)",
        "Thread protein: intermediate filament (keratin-like)",
        "Figures: 2026 BIOL 440 slides (Lec05, slides 24, 28)"
      ]
    }),

    K.plate('hearts', 'Hagfish hearts', {
      min: 1.5, mini: cyc('Myxini'),
      head: { name: 'Myxini: Circulation', facts: 'more than one heart' },
      panels: [I('fig_hagfish-hearts.jpg', 'Hagfish circulation')],
      foot: [
        { text: 'Branchial heart: no nerve' },
        { text: '+ portal, cardinal, caudal hearts', at: 1 },
        { text: 'Open sinuses, low pressure', at: 2 }
      ],
      side: true,
      notes: [
        "Branchial (systemic) heart: sinus venosus → atrium → ventricle; to the gills",
        [
          "No cardiac innervation (as in amphioxus); gnathostomes: vagal cardiac branch"
        ],
        "Accessory hearts: portal heart (gut blood to the liver), cardinal hearts (head), caudal hearts (tail)",
        "Large blood sinuses; lowest blood pressure of any vertebrate",
        "Figure: 2026 BIOL 440 slides (Lec05, slide 51)"
      ]
    }),

    /* ============================================================ lampreys */
    K.part('p-lamp', 'Petromyzontida'),

    K.plate('disc', 'Oral disc', {
      min: 2.5, mini: cyc('Petromyzontida'),
      head: { name: 'Lamprey: Petromyzontiformes (~40 sp)', facts: '"stone sucker"' },
      panels: [
        I('ph_lamprey-discs.jpg', 'Lamprey oral discs'),
        I('fig_lamprey-disc-teeth.jpg', '_Ichthyomyzon bdellium_', { label: 'tooth fields', at: 1 }),
        M('76322ffdd14a419a8781f7062866ac2b', SF('Pacific lamprey', 'Idaho Virtualization Laboratory'), { label: 'Pacific lamprey', short: 'Pacific lamprey', at: 2, aspect: 2.4 })
      ],
      foot: [
        { text: 'Oral disc: suction' },
        { text: '"Teeth" are keratin', at: 1 },
        { text: 'Tongue piston rasps flesh', at: 2 }
      ],
      rows: [2, 1],
      notes: [
        "Oral disc with rows of keratinous teeth: circumoral, marginal, laterals (fields used to tell species apart)",
        "Piston cartilage drives the toothed tongue (lingual laminae) to rasp a hole",
        "Anticoagulant in buccal glands",
        "Petromyzon = \"stone sucker\": hold stones with the disc to build nests, and hold position in current",
        "Single dorsal nostril (nasohypophyseal opening) ends blind; pineal eye behind it",
        "Seven gill openings per side",
        "Model: Idaho Virtualization Laboratory (Sketchfab)"
      ]
    }),

    K.plate('parasite', 'Parasitic lampreys', {
      min: 1.5, mini: cyc('Petromyzontida'),
      head: { name: 'Petromyzontiformes: Parasites', facts: 'like a leech, but meaner' },
      panels: [
        I('ph_sea-lamprey.jpg', 'Les Emery · U.S. Fish and Wildlife Service'),
        I('ph_lamprey-wounds.jpg', 'Lamprey wounds', { at: 1 })
      ],
      foot: [
        { text: 'Eat blood + flesh' },
        { text: 'Great Lakes invader', at: 1 }
      ],
      notes: [
        "Adult sea lampreys (_Petromyzon marinus_) attach to fish and feed on blood, fluids and tissue",
        "Great Lakes: entered via the Welland Canal; in all upper lakes by the late 1930s–40s; collapsed lake trout fisheries",
        [
          "Controlled with the larvicide TFM and barriers"
        ],
        "Lake Champlain and Finger Lakes populations may be native"
      ]
    }),

    K.plate('lifecycle', 'Lamprey life cycle', {
      min: 2.5, mini: cyc('Petromyzontida'),
      head: { name: 'Petromyzontiformes: Life cycle' },
      panels: [
        I('fig_lamprey-lifecycle.jpg', 'Sea lamprey life cycle'),
        I('fig_ammocoete.jpg', 'Ammocoete larva', { at: 1 }),
        I('ph_lamprey-nest.jpg', 'Nest stones', { at: 3 })
      ],
      foot: [
        { text: 'Ammocoete: buried filter feeder, years', at: 1 },
        { text: 'Endostyle → thyroid at metamorphosis', at: 2 },
        { text: 'Spawn once, then die', at: 3 }
      ],
      notes: [
        "Ammocoete: 3–7+ years (to ~17) buried in stream sediment; filter feeds with mucus and the endostyle",
        [
          "Looks like the ancestral chordate: tunicate larva, amphioxus"
        ],
        "Metamorphosis: eyes, oral disc, teeth develop; endostyle becomes the thyroid",
        "Parasitic phase: 12–20 months (sea lamprey); downstream to lake or sea",
        "Upstream migration; nest of stones moved with the disc; spawn and die",
        "Figures: 2026 BIOL 440 slides (Lec05, slides 31–33)"
      ]
    }),

    K.plate('brook', 'Non-parasitic lampreys', {
      min: 1.5, mini: cyc('Petromyzontida'),
      head: { name: 'Petromyzontiformes: Skipping the parasite' },
      panels: [
        I('fig_brook-lamprey-disc.jpg', '_Lampetra aepyptera_', { label: 'least brook lamprey: teeth degenerate' })
      ],
      foot: [
        { text: 'Larva → adult → spawn, no feeding' },
        { text: 'Teeth + gut degenerate', at: 1 },
        { text: 'Evolved many times', at: 2 }
      ],
      side: true,
      notes: [
        "Brook lampreys: metamorphose, do not feed as adults, spawn within months and die",
        "Paired species: a parasitic species and a non-parasitic derivative (e.g. _Lampetra fluviatilis_ / _L. planeri_)",
        "Non-parasitic lifestyles evolved repeatedly",
        "Southern hemisphere lampreys: Geotriidae, Mordaciidae"
      ]
    }),

    /* ============================================================ compare */
    K.part('p-comp', 'Hagfish vs. lamprey'),

    K.grid('compare', 'Hagfish vs. lamprey', {
      min: 3, reveal: 'row', px: 28,
      head: ['', 'Hagfish', 'Lamprey'],
      rows: [
        ['Gills', '5–16 pouches, few openings', '7 pouches, 7 openings'],
        ['Eyes', 'Under skin, no eye muscles', 'Good eyes, eye muscles'],
        ['Vertebrae', 'None', 'Arcualia'],
        ['Nostril', 'Opens into pharynx', 'Blind sac'],
        ['Fins', 'Tail fin fold', 'Dorsal fins'],
        ['Body fluids', 'Salty as seawater', 'Osmoregulate'],
        ['Young', 'Direct development', 'Ammocoete larva']
      ],
      notes: [
        "Arcualia: small cartilaginous neural arches",
        "Hagfish: one semicircular canal (torus); lamprey: two; gnathostomes: three",
        "Lampreys: anadromous or freshwater; hagfish: strictly marine",
        "Table: after 2026 BIOL 440 slides (Lec05, slide 48)"
      ]
    }),

    K.plate('heads', 'Inside the head', {
      min: 2.5,
      head: { name: 'Cyclostome heads', facts: 'hagfish · lamprey' },
      panels: [I('Miyashita2020_Fig5_cyclostome-chondrocrania.jpg', 'Miyashita 2020')],
      foot: [
        { text: 'Hagfish: velum pumps water', at: 0 },
        { text: 'Lamprey adult: separate water tube', at: 1 },
        { text: 'Branchial basket (lamprey)', at: 2 }
      ],
      side: true,
      notes: [
        "Miyashita 2020, Fig. 5: _Myxine_ (A, B), _Eptatretus_, _Lampetra_ (D, E) chondrocrania and sagittal sections; cartilage in red",
        "Hagfish: nostril → nasopharyngeal duct → pharynx; velum scrolls to pump water to the gills",
        "Lamprey adult: oesophagus and respiratory tube separate; while attached, water pumped in and out through the gill openings (tidal)",
        "Branchial basket: fused cartilage lattice outside the gill pouches (lamprey)",
        "Head cartilages: many plates of unclear homology with gnathostome skulls"
      ]
    }),

    K.plate('gill', 'Gill pouches', {
      tier: 2, min: 1,
      head: { name: 'Gill pouch', facts: 'counter-current' },
      panels: [I('fig_hagfish-gill.jpg', 'Hagfish gill pouch')],
      side: true,
      notes: [
        "Water and blood flow in opposite directions across the lamellae (counter-current)",
        "Pouches open internally to the pharynx and externally by ducts"
      ]
    }),

    K.plate('lamprey-heart', 'Lamprey heart', {
      tier: 2, min: 1,
      head: { name: 'Lamprey: Heart and gut' },
      panels: [I('fig_lamprey-heart.jpg', '_Petromyzon_ heart, after Jollie'), I('fig_lamprey-gut.jpg', 'Lamprey gut', { at: 1 })],
      notes: [
        "Sinus venosus → atrium → ventricle → conus; vagal innervation present",
        "No stomach; intestine with a typhlosole (spiral fold)",
        "Figures: 2026 BIOL 440 slides (Lec05, slides 49–50)"
      ]
    }),

    K.plate('nerves', 'Lamprey cranial nerves', {
      tier: 2, min: 1.5,
      head: { name: 'Lamprey: Brain + cranial nerves' },
      panels: [I('Pombal2019_Fig1_lamprey-cranial-nerves.jpg', 'Pombal & Megías 2019'), I('fig_lamprey-brain.jpg', 'Lamprey brain', { at: 1 })],
      notes: [
        "Pombal & Megías 2019, Fig. 1: sensory (A) and motor (B) components, colour-coded",
        "Lampreys: all gnathostome cranial nerves plus anterior and posterior lateral-line nerves",
        "Hagfish: III, IV, VI absent; reduced II",
        "Brain: olfactory bulb (OB), telencephalon, diencephalon, optic tectum, small cerebellum"
      ]
    }),

    /* ============================================================ review */
    K.clues('pairs', 'Smallest clade?', {
      min: 1.5,
      rows: [
        { c: ['hagfish + lamprey'], a: 'Cyclostomata' },
        { c: ['lamprey + shark'], a: 'Vertebrata' },
        { c: ['hagfish + human'], a: 'Vertebrata' },
        { c: ['lamprey + tunicate'], a: 'tunicates + vertebrates' }
      ],
      notes: ["Lampreys are not closer to gnathostomes than hagfish are", "Tunicates sister to vertebrates; amphioxus outside both"]
    }),

    K.clues('giveaway', 'Key traits for identification', {
      min: 2,
      rows: [
        { c: ['No jaws', 'Keratin teeth', 'Pouched gills', 'One nostril'], a: 'Cyclostomata' },
        { c: ['Slime', 'Barbels', 'Eyes under skin'], a: 'Myxini' },
        { c: ['Oral disc', '7 gill openings', 'Ammocoete larva'], a: 'Petromyzontida' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '8 tips · 7 nodes' },
      panels: [],
      foot: ['human', 'brook lamprey', 'tunicate', 'shark', 'hagfish', 'perch', 'amphioxus', 'sea lamprey'].map((text) => ({ text })),
      notes: ["8 tips · 7 nodes", "Answer on the next slide"]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Vertebrata'] }, { hi: ['Cyclostomata'] }, { hi: ['Gnathostomata'] }],
      notes: [
        "amphioxus outside; tunicate sister to Vertebrata",
        "Cyclostomata: hagfish + (sea lamprey + brook lamprey)",
        "Gnathostomata: shark + (perch + human)"
      ]
    }),

    K.models('models', '3D models', { notes: ["All 3D models in the deck, live (Sketchfab; needs the network)"] })
  ];

  window.DECK = { title: 'Cyclostomata', session: 50, minutes: 45, segments };
})();
