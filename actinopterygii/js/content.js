/* Actinopterygii (ray-finned fish). Taught over lec18–lec21 (30 Oct – 9 Nov 2026) plus the earlier class on
 * bichirs, sturgeons and the lateral line.
 * Follows the 2026 BIOL 440 PowerPoint (Lec07_Actinopterygii) slide for slide, in its order; runs of
 * slides that add one picture at a time are one slide with builds here. Also from Lec0X_Actinop, the 365
 * lectures 18–21 (2026), the 440 lectures 21–25 and their notes, and the paper bank (Lemberg et al. 2019;
 * Sukhum et al. 2018; Johnson 2019).
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;
  const act = (hi) => ({ src: 'course:Actinopterygii', hi });
  const L7 = (s) => `Picture${/[–,]/.test(String(s)) ? 's' : ''}: 2026 BIOL 440 slides (Lec07, slide${/[–,]/.test(String(s)) ? 's' : ''} ${s}); source not recorded`;

  const PRACTICE = `
Actinopterygii
  bichir
  .
    sturgeon
    Teleostei
      arowana
      .
        moray
        .
          .
            herring
            catfish
          .
            salmon
            perch`;

  const segments = [
    K.cover('Actinopterygii', {
      pic: 'img/fig_teleost-diversity.jpg', cap: 'Teleost diversity',
      notes: [
        "Sections: non-teleosts (bichirs, sturgeons, gars, bowfin) · Teleostei (bony-tongues, eels, herrings, ostariophysans, euteleosts) · Acanthomorpha",
        "In 2026 this material ran over four classes",
        L7(33)
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Actinopterygii',
      steps: [{}, { hi: ['Osteichthyes'] }, { hi: ['Actinopterygii'] }],
      notes: [
        "Osteichthyes: Actinopterygii + Sarcopterygii",
        "\"Fish\" to most people = Actinopterygii; sharks and rays are fish only in the sense that we are",
        ">30,000 species, probably >40,000: about half of all vertebrates"
      ]
    }),

    K.tree('tree', 'Actinopterygii (>30,000 sp)', {
      min: 2, src: 'course:Actinopterygii', subs: true,
      steps: [{}, { hi: ['Polypteriformes'] }, { hi: ['Chondrostei', 'gars', 'bowfin'] }, { hi: ['Teleostei'] }, { hi: ['Ostariophysi'] }, { hi: ['Acanthomorpha'] }],
      marks: [
        { on: 'Actinopterygii', text: 'Ray fins', at: 0 },
        { on: 'Teleostei', text: 'Acellular bone, protrusible jaw', at: 3 },
        { on: 'Ostariophysi', text: 'Weberian apparatus', at: 4 },
        { on: 'Acanthomorpha', text: 'Spines! Pelvic fins up front!', at: 5 }
      ],
      notes: [
        "Bichirs (Polypteriformes): sister to all other actinopterygians",
        "Sturgeons + paddlefish, gars, bowfin: closer to teleosts than bichirs are; their order among themselves is uncertain (drawn as a polytomy)",
        [
          "Most supported: gars + bowfin (Holostei) sister to teleosts, sturgeons + paddlefish outside them",
          "Old divergences, few living species, very uneven branch lengths: ancestral states hard to polarize"
        ],
        "Teleostei: ~96% of living fish species",
        [
          "Osteoglossomorpha (bony-tongues) → Elopomorpha (eels, tarpon) → Clupeomorpha (herrings) + Ostariophysi (catfish, minnows) → Euteleostei (protacanths, acanthomorphs)"
        ],
        "Ostariophysi: ~2/3 of freshwater fish species; Acanthomorpha: most marine fish",
        "Gnathostomes → actinopterygians → teleosts → acanthomorphs → percomorphs: the biggest group of the biggest group, five times"
      ]
    }),

    K.plate('counts', 'Who has the species', {
      min: 1,
      head: { name: 'Teleostei | Neoteleostei', facts: 'species per group' },
      panels: [I('fig_actinopt-tree-counts.jpg', 'Ray-finned fish groups and species counts')],
      side: true,
      notes: [
        "Polypteriformes ~14 · Acipenseriformes ~27 · gars 7 · bowfin 2 · Osteoglossomorpha ~250 · Elopomorpha ~1,000 · Clupeomorpha ~400 · Ostariophysi ~11,000 · Acanthomorpha >20,000",
        L7(2)
      ]
    }),

    K.plate('timetree', 'Fish through time', {
      min: 1,
      head: { name: 'Actinopterygian orders through time' },
      panels: [I('fig_actinopt-timetree.jpg', 'Time tree of actinopterygian orders')],
      side: true,
      notes: [
        "Time tree of ray-finned fish orders, with general diversity shown",
        "Most species-rich lineages: young radiations within Acanthomorpha",
        L7(3)
      ]
    }),

    K.plate('diversity', 'Where the fish are', {
      min: 1.5,
      head: { name: 'Fish diversity across the planet' },
      panels: [
        I('fig_fish-richness-maps.jpg', 'Species richness and speciation rate', { label: 'species · speciation rate' }),
        I('fig_fish-diversity-latitude.jpg', 'Richness and speciation by latitude', { at: 1 })
      ],
      foot: [
        { text: 'Most species: tropics (Southeast Asia, reefs)' },
        { text: 'Fastest new species: the poles', at: 1 }
      ],
      notes: [
        "Marine species richness peaks in the Indo-West Pacific: reefs off Southeast Asia and northern Australia; also the Caribbean, around Madagascar and India",
        "Species richness highest near the equator, lowest at the poles",
        "Speciation rate the reverse: highest at high latitudes (Rabosky et al. 2018, marine fishes)",
        "More species in the tropics; more new species forming toward the poles",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 4–5)"
      ]
    }),

    /* ============================================================ non-teleosts */
    K.part('p-non', 'Not teleosts'),

    K.plate('bichir', 'Bichir', {
      min: 2, mini: act('Polypteriformes'),
      head: { name: '_Polypterus_ (the bichir)', facts: 'poly = many · pterus = fin' },
      panels: [
        I('ph_Polypterus.jpg', '_Polypterus_'),
        I('fig_Polypterus-drawings.jpg', '_Polypterus_: body, fins, skeleton', { at: 1 }),
        M('c352d3a89fd642818ed300106c376c26', SF('Senegal Bichir, Polypteridae', 'Florida Museum'), { label: 'skeleton', short: '_Polypterus senegalus_', at: 2, aspect: 2.4 })
      ],
      foot: [
        { text: 'Lots of dorsal finlets' },
        { text: 'Lobe-like pectoral fins', at: 1 },
        { text: 'Spiracle · snorkel nostrils', at: 2 }
      ],
      notes: [
        "Polypteridae: ~13 _Polypterus_ + _Erpetoichthys_ (reedfish); freshwater, tropical Africa",
        "Dorsal fin as a row of 5–18 finlets, each a spine with rays",
        "Pectoral fins with a fleshy base and robust attachment: closer to a lobe fin than most ray-fins",
        [
          "Comparing bichir, actinopterygian and sarcopterygian fins: the ancestral bony-fish fin was more lobe-like"
        ],
        "Spiracles on top of the head; tubular nostrils",
        "_P. bichir_ described by Geoffroy Saint-Hilaire from the Nile; collected on Napoleon's Egyptian campaign (1798–1801)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 6–7); historical plate, source not recorded",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('bichir-regen', 'Growing a fin back', {
      min: 1.5, mini: act('Polypteriformes'),
      head: { name: '_Polypterus_: fin regeneration' },
      panels: [I('fig_Polypterus-fin-regen.jpg', 'Pectoral fin regrowing, A–I')],
      side: true,
      foot: [
        { text: 'Cut fin → blob → paddle → fin' },
        { text: 'Bone, cartilage base, rays: all back', at: 1 },
        { text: 'Regenerating is normal for bony fish', at: 2 }
      ],
      notes: [
        "Amputated pectoral fin: wound epidermis, then a blastema (the blob), a paddle with bone and vessels, then a full fin",
        "Regrows the endoskeletal base as well as the fin rays (Cuervo et al. 2012)",
        "Regeneration widespread in actinopterygians and amphibians; mostly lost in amniotes",
        L7(8)
      ]
    }),

    K.plate('bichir-lungs', 'Bichir lungs', {
      min: 1.5, mini: act('Polypteriformes'),
      head: { name: '_Polypterus_: lungs' },
      panels: [I('ph_Polypterus-lungs.jpg', '_Polypterus_, opened', { label: 'right + left lungs' })],
      side: true,
      foot: [
        { text: 'Two lungs, ventral off the gut' },
        { text: 'Lungs are primitive for bony fish', at: 1 },
        { text: 'Warm, shallow, stagnant water', at: 2 },
        { text: 'Ganoid scales: armor', at: 3 }
      ],
      notes: [
        "Paired lungs, ventral off the gut tube as in tetrapods; right lung longer",
        "Ancestral bony fish had lungs and gills; most actinopterygians turned the lung into a swim bladder",
        "Bichirs kept breathing air: warm, shallow, stagnant water (little dissolved O₂); head up to breathe",
        [
          "Colder and faster-moving water holds more oxygen"
        ],
        "Also gills; larvae with external gills",
        "Ganoid scales: thick, interlocking (peg-and-socket), enamel-like ganoine over bone",
        "Survive out of water for a time; common in the pet trade",
        L7(9)
      ]
    }),

    K.plate('bichir-land', 'Raised on land', {
      min: 1.5, mini: act('Polypteriformes'),
      head: { name: '_Polypterus_ raised on land' },
      panels: [
        I('ph_Polypterus-tanks.jpg', 'Tanks for land-raised fish'),
        I('ph_Polypterus-land.jpg', '_Polypterus senegalus_ walking'),
        I('fig_Polypterus-land-girdle.jpg', 'Standen et al. 2014', { label: 'pectoral girdle: control vs. land-raised', at: 1 })
      ],
      foot: [
        { text: 'Raised on land: walk better' },
        { text: 'Pectoral girdle changes shape', at: 1 },
        { text: 'Bones respond to use', at: 2 }
      ],
      notes: [
        "Standen, Du & Larsson 2014 (_Nature_ 513:54): _P. senegalus_ raised on land for 8 months",
        [
          "Faster, more effective steps; head held higher; fins planted closer to the body",
          "Clavicle and cleithrum reshaped; stronger girdle connections; more like stem tetrapods"
        ],
        "Developmental plasticity in one generation; suggests a route for early tetrapods",
        [
          "Phenotype can change first, then selection on genes (genetic assimilation)"
        ],
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 10–11)"
      ]
    }),

    K.plate('neuromast', 'The neuromast', {
      min: 2,
      head: { name: 'The Neuromast!' },
      panels: [
        I('fig_lateral-line-nerves.jpg', 'Lateral-line nerves of the head'),
        I('fig_neuromast.jpg', 'Neuromast and lateral-line canal', { at: 1 })
      ],
      foot: [
        { text: 'Cupula: blob of goo', at: 1 },
        { text: 'Hair cells: fire when projections sway', at: 2 },
        { text: 'Motion · sound · water motion · electricity (?!?)', at: 3 }
      ],
      notes: [
        "Neuromast: hair cells with stereocilia and a kinocilium embedded in a gelatinous cupula",
        [
          "Cupula moves → stereocilia bend → afferent neuron fires",
          "Moved by water flow, nearby motion, low-frequency sound"
        ],
        "Ampullary electroreceptors: modified lateral-line organs (sturgeons, paddlefish, bichirs, chondrichthyans, lungfish)",
        "Lateral-line nerves: separate cranial nerves (anterior and posterior lateral-line nerves)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 12, 14); neuromast figure after a micromachined hair-cell hydrophone paper (ResearchGate)"
      ]
    }),

    K.plate('balance', 'Balance', {
      min: 1.5,
      head: { name: 'Sensory systems: Balance' },
      panels: [
        I('fig_fish-otolith.jpg', 'Fish inner ear: otolith organs'),
        I('fig_inner-ear-primates.jpg', 'Primate inner ears', { at: 1 })
      ],
      foot: [
        { text: 'Same hair cells, inside the ear' },
        { text: 'Otolith on hair cells: which way is down' },
        { text: 'Semicircular canals: turning', at: 1 }
      ],
      notes: [
        "Inner ear: hair cells in the semicircular canals, utricle, saccule, lagena; vestibulocochlear nerve (CN VIII)",
        "Otolith organs: a mineral mass on a membrane over hair cells; gravity and linear acceleration",
        "Three semicircular canals at right angles: rotation in each plane (lampreys two, hagfish one)",
        "How you know if you're upside-down",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 15); fish figure from a ResearchGate paper on acoustic conditioning of fish"
      ]
    }),

    K.plate('ear-shape', 'Ear shape and ecology', {
      min: 1.5,
      head: { name: 'Vestibulocochlear (VIII) nerve', facts: 'shape tracks ecology' },
      panels: [
        I('fig_cat-labyrinth.jpg', 'Grohe et al. 2018', { label: 'cats: vestibule size over time' }),
        I('fig_croc-labyrinth.jpg', 'Crocodylomorph labyrinths', { label: 'land → semiaquatic → open ocean', at: 1 })
      ],
      foot: [
        { text: 'Size of labyrinth, shape of canals → sensitivity' },
        { text: 'Inner ear differs with ecology', at: 1 }
      ],
      notes: [
        "Relative size of the labyrinth and the shape of the canals influence sensitivity",
        "Grohe et al. 2018 (_Sci Rep_): cheetah vestibular system enlarged recently; tied to high-speed hunting",
        "Crocodylomorphs: labyrinth shape shifts with terrestrial, semiaquatic and pelagic ecology (thalattosuchians)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 16)"
      ]
    }),

    K.plate('sound', 'Sound', {
      min: 1.5,
      head: { name: 'Sensory systems: Sound' },
      panels: [
        I('fig_ear-evolution.jpg', 'Inner ear and arches across vertebrates'),
        I('fig_weber-bones.jpg', 'Weberian ossicles', { at: 1 }),
        I('weber-bones.gif', 'Swim bladder → Weber\'s bones → labyrinth', { at: 1 })
      ],
      foot: [
        { text: 'Water carries sound into the body' },
        { text: 'Swim bladder + bones: amplify', at: 1 }
      ],
      notes: [
        "Fish tissue has about the density of water: sound passes through the body; otoliths lag and stimulate hair cells",
        "Gas in the swim bladder vibrates with sound pressure: a link to the ear improves hearing",
        "Weberian apparatus (ostariophysans): bones from the anterior vertebrae link swim bladder to ear",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 17–18)"
      ]
    }),

    K.plate('lateral-line', 'Lateral line', {
      min: 1.5,
      head: { name: 'Sensory systems: Lateral Line' },
      panels: [
        I('fig_lateral-line-canal.jpg', 'Lateral-line canal system'),
        I('ph_salmon.jpg', 'Lateral line along the body'),
        I('fig_catfish-lateral-line.jpg', 'Channel catfish lateral-line nerves', { at: 1 }),
        I('fig_catfish-lateral-line-2.jpg', 'Channel catfish', { at: 1 })
      ],
      foot: [
        { text: 'Neuromasts in pits along body' },
        { text: 'Sense changes in water around the organism', at: 1 }
      ],
      notes: [
        "Superficial neuromasts on the skin; canal neuromasts in canals that open by pores",
        "Head canals (supraorbital, infraorbital, mandibular) and the trunk canal",
        "Schooling: neighbours tracked by the lateral line; no leader",
        "Channel catfish lateral-line organs and innervation: _J Comp Neurol_ 421:570–592",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 19–20)"
      ]
    }),

    K.plate('sturgeon', 'Sturgeons', {
      min: 1.5, mini: act('Chondrostei'),
      head: { name: 'Sturgeons (Acipenseriformes)' },
      panels: [
        I('ph_sturgeon.jpg', 'Sturgeon'),
        I('ph_sturgeon-side.jpg', 'Sturgeon'),
        I('ph_sturgeon-catch.jpg', 'White sturgeon', { at: 1 }),
        M('122153e706ae4f18a07ed4da6c0f9dab', SF('Shortnose Sturgeon Skull', 'Florida Museum'), { label: 'skull: mostly cartilage', short: 'Sturgeon skull', at: 2 })
      ],
      foot: [
        { text: 'Bony scutes, heterocercal tail' },
        { text: 'Big, bottom-feeding, barbels', at: 1 },
        { text: 'Bony fish that got rid of bone', at: 2 }
      ],
      rows: [2, 2],
      notes: [
        "Acipenseridae ~25 species; northern hemisphere; fresh water and inland seas (Caspian, Black); many anadromous",
        "Five rows of bony scutes; heterocercal tail; spiral valve",
        "Endoskeleton largely cartilage: reduced ossification, secondarily; not tessellated cartilage as in chondrichthyans; dermal skull bones present",
        "Ventral protrusible mouth; barbels; electroreceptors on the snout",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 21); sources not recorded",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('beluga', 'The beluga', {
      min: 1, mini: act('Chondrostei'),
      head: { name: '_Huso huso_', facts: 'the beluga (not the whale)' },
      panels: [I('ph_Huso.jpg', '_Huso huso_')],
      side: true,
      foot: [
        { text: 'Catastrophically big' },
        { text: 'Big ones are rare now', at: 1 }
      ],
      notes: [
        "_Huso huso_ (beluga): Caspian and Black Sea basins; historically to ~7 m; mature at 15–20 years",
        "Critically endangered (IUCN); overfished for roe",
        "Historical photo from Russia",
        L7(22)
      ]
    }),

    K.plate('caviar', 'Caviar', {
      min: 1.5, mini: act('Chondrostei'),
      head: { name: 'Sturgeons: caviar' },
      panels: [
        I('ph_Huso.jpg', '_Huso huso_'),
        I('ph_caviar-pointy-snout.jpg', '1 kg Pointy Snout Ossetra', { at: 1 })
      ],
      foot: [
        { text: 'Caviar = sturgeon eggs' },
        { text: '1 kg: $6,000 (+ shipping)', at: 1 }
      ],
      notes: [
        "Fished for roe, not meat: unfertilized eggs taken from a female",
        "Pointy Snout Ossetra (Russian sturgeon, _Acipenser gueldenstaedtii_), 1 kg tin",
        [
          "$5,500 (15 Oct 2018); $6,000 (19 Oct 2022), plus ~$60 shipping"
        ],
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 22–23)"
      ]
    }),

    K.plate('almas', 'Almas', {
      min: 1.5, mini: act('Chondrostei'),
      head: { name: 'The most expensive food' },
      panels: [
        I('ph_caviar-almas.jpg', 'Almas Iranian caviar'),
        I('fig_caviar-almas-price.jpg', 'Almas Ossetra price list', { at: 1 })
      ],
      foot: [
        { text: 'Almas: albino beluga, 60–100 years old' },
        { text: '1 kg = £20,000 ($34,500)', at: 1 },
        { text: '“the world’s most expensive food”', at: 1 }
      ],
      notes: [
        "Guinness Book of World Records: \"The most expensive of all caviar, and indeed the world's most expensive food is 'Almas', from the Iranian Beluga fish – 1 kg (2 lb 3 oz) of this 'black gold' is regularly sold for £20,000 (then $34,500)\"",
        "Almas: eggs of a rare albino sturgeon, 60–100 years old, southern Caspian Sea",
        "Almas Gold Caviar quoted near $25,000 per kilo",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 24–25)"
      ]
    }),

    K.plate('paddlefish', 'Paddlefish', {
      min: 1.5, mini: act('Chondrostei'),
      head: { name: 'Paddlefish (Acipenseriformes)' },
      panels: [
        I('ph_paddlefish.jpg', '_Polyodon spathula_'),
        I('ph_paddlefish-skeleton.jpg', 'Rostrum skeleton', { at: 1 }),
        I('fig_paddlefish-ampullae.jpg', 'Electroreceptor pores on the rostrum', { at: 1 })
      ],
      foot: [
        { text: 'Filter feeder in rivers' },
        { text: 'Rostrum loaded with electroreceptors', at: 1 },
        { text: 'Mississippi + Yangtze', at: 2 }
      ],
      notes: [
        "_Polyodon spathula_: Mississippi basin; ram filter feeder on zooplankton, like basking sharks and mantas",
        [
          "Threatened by locks and dams, runoff and turbidity, boat traffic"
        ],
        "Rostrum: thousands of ampullary electroreceptors; detects the electric fields of _Daphnia_",
        "Chinese paddlefish _Psephurus gladius_ (Yangtze): last seen alive 2003; declared extinct (IUCN 2022)",
        "Mississippi–Yangtze disjunction: also alligators, cryptobranchid salamanders",
        "Paddlefish congregate below dams; reluctant to pass metal gates until fully raised (Southall & Hubert 1984)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 26–27)"
      ]
    }),

    K.plate('gar', 'Gar', {
      min: 1.5, mini: act('gars'),
      head: { name: 'Gar (Lepisosteiformes)', facts: 'the bony scales' },
      panels: [
        I('ph_gar-fossil.jpg', 'Fossil gar'),
        I('ph_alligator-gar.jpg', '_Atractosteus spatula_', { label: 'alligator gar', at: 1 })
      ],
      foot: [
        { text: 'Every scale still in place' },
        { text: 'Apex predators of the river', at: 1 }
      ],
      notes: [
        "Lepisosteidae: _Lepisosteus_ (4) + _Atractosteus_ (3); fresh and brackish water, North and Central America, Cuba",
        "Fossil gars: scales still articulated after ~50 Myr; scales overlap and hold each other together",
        "Mississippi basin: longnose gar (_L. osseus_), alligator gar (_A. spatula_, to ~3 m), shortnose, spotted",
        "Hard to hook (bony jaws); taken by bow or gill net; hard to clean",
        "Vascularized swim bladder: air breathing; eggs toxic to mammals and birds",
        "Fisheries-induced evolution: large gars removed → earlier maturation at smaller size",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 28); sources not recorded"
      ]
    }),

    K.plate('scales', 'Scale types', {
      min: 1.5, mini: act('gars'),
      head: { name: 'Ganoid scales', facts: 'a flat tooth' },
      panels: [I('fig_scale-types.jpg', 'Scale types', { label: 'cycloid · ctenoid · ganoid · placoid' })],
      side: true,
      foot: [
        { text: 'Placoid: a tiny tooth' },
        { text: 'Ganoid: a flat tooth, a plate', at: 1 },
        { text: 'Basically an exoskeleton', at: 2 }
      ],
      notes: [
        "Placoid scale (chondrichthyans): a small tooth, dentine + enameloid",
        "Ganoid scale (bichirs, gars): flat plate of bone + dentine + layers of ganoine (enamel-like)",
        "Cycloid (smooth edge) and ctenoid (toothed edge) scales: teleosts; thin, bone only",
        "Ganoid armor: the dermal armor of placoderms, in function, on a living fish",
        L7(29)
      ]
    }),

    K.plate('gar-bite', 'How a gar bites', {
      min: 2, mini: act('gars'),
      head: { name: 'Gar: suction, then snap' },
      panels: [
        I('gar-strike.gif', 'Gar strike'),
        I('Lemberg2019_Fig2_gar-strike-sequence.jpg', 'Lemberg et al. 2019', { at: 1 })
      ],
      foot: [
        { text: 'Expand the throat: suck prey in' },
        { text: 'Then snap sideways', at: 1 },
        { text: 'Hyoid + gill arches do the sucking', m: 'hb', at: 2 }
      ],
      notes: [
        "Lemberg, Shubin & Westneat 2019: _Atractosteus spatula_",
        [
          "Fig. 2: one strike, −2.6 to 67.4 ms; peak gape ~17 ms",
          "Suction from hyoid depression and pectoral girdle retraction draws prey in as the jaws close",
          "Lateral snap of the long jaws"
        ],
        "Textbook view: gars are pure ram/snap biters; suction is part of every strike",
        "Snapping is a tetrapod-like bite; in water a closing jaw pushes water and prey away, so suction offsets it",
        "Sternohyoideus (hypobranchial) depresses the hyoid; opercular expansion continues the flow as the jaws close",
        "GIF: 2026 BIOL 440 slides (Lec07, slide 30); source not recorded"
      ]
    }),

    K.plate('gar-skull', 'Gar skull', {
      min: 1.5, mini: act('gars'),
      head: { name: 'Gar skull opening and closing' },
      panels: [I('gar-skull-ct.gif', 'CT of a gar skull · Justin Lemberg, Shubin lab')],
      side: true,
      foot: [
        { text: 'Front · side · top' },
        { text: 'Jaws drop, hyoid swings down', at: 1 },
        { text: 'Throat widens as the jaws close', at: 2 }
      ],
      notes: [
        "Animated CT reconstruction of an alligator gar skull, by Justin Lemberg (Shubin lab, University of Chicago)",
        "Views: anterior, lateral, dorsal, ventral",
        "Hyoid and branchial arches (blue) swing ventrally and laterally: buccal and pharyngeal expansion",
        "Long, toothed upper and lower jaws snap shut",
        "GIF: 2026 BIOL 440 slides (Lec07, slide 31); from the Shubin lab website"
      ]
    }),

    K.plate('bowfin', 'Bowfin', {
      min: 1.5, mini: act('bowfin'),
      head: { name: 'Bowfins (_Amia_)' },
      panels: [
        I('ph_bowfin.jpg', '_Amia calva_'),
        I('fig_bowfin-skull.jpg', 'Bowfin skull', { label: 'nearly every ancestral skull bone', at: 1 }),
        M('877508e132594bd99a6a3013faae883a', SF('Bowfin Skull', 'Florida Museum'), { short: 'Bowfin skull', at: 2 })
      ],
      foot: [
        { text: 'Closest to an unmodified actinopterygian skull', at: 1 },
        { text: 'Gular plate', at: 2 },
        { text: 'Cycloid scales · air-breathing swim bladder', at: 2 }
      ],
      notes: [
        "_Amia calva_ and _A. ocellicauda_ (split 2022); eastern North America: Mississippi basin, Great Lakes, Atlantic and Gulf coastal plain",
        "Skull: has lost few of the bones of the ancestral actinopterygian; standard reference skull (lab)",
        "Gular plate between the lower jaws; cycloid scales",
        "Long dorsal fin; males guard nest and young",
        "Gar, sturgeon, paddlefish and bowfin all in the Mississippi basin",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 32); sources not recorded",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    /* ============================================================ teleosts */
    K.part('p-tel', 'Teleostei'),

    K.plate('teleosts', 'Teleosts!', {
      min: 1, mini: act('Teleostei'),
      head: { name: 'Teleosts!', facts: '~96% of living fish' },
      panels: [I('fig_teleost-diversity.jpg', 'Teleost diversity')],
      side: true,
      notes: [
        "Teleostei: >30,000 species",
        "Traits: homocercal tail (uroneurals), mobile premaxilla, cycloid/ctenoid scales, acellular bone in derived groups",
        L7(33)
      ]
    }),

    K.plate('acellular', 'Acellular bone', {
      min: 1.5, mini: act('Teleostei'),
      head: { name: 'Teleosts!', facts: 'bone without bone cells' },
      panels: [I('fig_acellular-bone.jpg', 'Cellular vs. acellular bone')],
      foot: [
        { text: 'No osteocytes in the bone' },
        { text: 'Still remodels and repairs', at: 1 }
      ],
      notes: [
        "Acellular (anosteocytic) bone: osteoblasts retreat from the matrix; no osteocytes trapped inside",
        "Distribution: derived teleosts; nearly universal in acanthomorphs; cellular bone in non-teleosts and basal teleosts (with exceptions)",
        "Remodelling and repair still occur",
        L7(34)
      ]
    }),

    K.plate('osteoglosso', 'Bony-tongues', {
      min: 1.5, mini: act('Osteoglossomorpha'),
      head: { name: 'Teleosts: Osteoglossomorphs!', facts: 'bony-tongues' },
      panels: [
        I('ph_arowana.jpg', 'Arowana', { label: 'arowana' }),
        I('ph_arapaima.jpg', '_Arapaima_', { label: '_Arapaima_' }),
        I('ph_elephantfish.jpg', 'Mormyrid', { label: 'elephantfish' }),
        I('ph_mooneye.jpg', 'Mooneye', { label: 'mooneye' })
      ],
      foot: [{ text: 'Teeth on the tongue bite the roof of the mouth' }, { text: 'Gondwanan + mooneyes in North America', at: 1 }],
      notes: [
        "Bony tongue: toothed tongue bones (basihyal) bite against the parasphenoid",
        "Arowanas (South America, Asia, Australia); _Arapaima_ (Amazon, to ~3 m, obligate air-breather)",
        "Mooneyes (Hiodontidae): North America, common in lakes",
        "Elephantfish (Mormyridae): named for the trunk-like chin",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 35); sources not recorded"
      ]
    }),

    K.plate('gymnarchus', 'African knifefish', {
      min: 1, mini: act('Osteoglossomorpha'),
      head: { name: 'Osteoglossomorphs: African Knifefishes (Gymnarchidae)' },
      panels: [I('ph_Gymnarchus.jpg', '_Gymnarchus niloticus_')],
      side: true,
      foot: [{ text: 'Weakly electric' }, { text: 'Swims with the dorsal fin', at: 1 }],
      notes: [
        "_Gymnarchus niloticus_: one species; African fresh water; to ~1.5 m",
        "Famous for weak electrical ability: electrolocation",
        "Body held straight; undulates the long dorsal fin, forward or backward; no anal or pelvic fins",
        L7(36)
      ]
    }),

    K.plate('brains', 'Mormyrid brain', {
      min: 1.5, mini: act('Osteoglossomorpha'),
      head: { name: 'Osteoglossomorphs: mormyrid brains' },
      panels: [
        I('fig_brain-human.jpg', 'Human brain'),
        I('fig_brain-mormyrid.jpg', 'Mormyrid brain', { at: 1 }),
        I('ph_elephantfish.jpg', 'Mormyrid', { at: 1 })
      ],
      foot: [
        { text: 'Same parts in every vertebrate' },
        { text: 'Cerebellum covers everything!', at: 1 }
      ],
      notes: [
        "Mormyrid cerebellum (valvula) enlarged to cover the rest of the brain",
        "Brain ~3% of body mass, using ~60% of resting O₂ (Nilsson 1996)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 37); sources not recorded"
      ]
    }),

    K.plate('mormyrid', 'Mormyrids', {
      min: 2, mini: act('Osteoglossomorpha'),
      head: { name: 'Osteoglossomorphs: Mormyrid (elephantfish)' },
      panels: [
        I('fig_mormyrid-electrolocation.jpg', 'Active and passive electrolocation'),
        I('Sukhum2018_Fig1_mormyrid-brains.jpg', 'Sukhum et al. 2018', { label: 'cerebellum (red) blows up', at: 2 })
      ],
      foot: [
        { text: 'Weak electric organ in the tail' },
        { text: 'Active + passive electrolocation', at: 1 },
        { text: 'Huge cerebellum!', at: 2 },
        { text: 'Electric songs · play', at: 3 }
      ],
      notes: [
        "Mormyridae ~230 species, African fresh water",
        "Electric organ in the caudal peduncle: modified muscle; weak discharges (electric organ discharge, EOD)",
        "Active electrolocation: objects distort the fish's own field; sensed by mormyromasts on the skin",
        [
          "Like echolocation, but distortion of a field rather than reflected sound"
        ],
        "Passive electrolocation: ampullary receptors sense fields of other animals",
        "Sukhum et al. 2018, Fig. 1: cerebellum enlarged in mormyroids; brain regions coloured (CB red, OB blue, TEL magenta, OT yellow, HB green)",
        "Play behaviour reported (ball pushing, carrying objects); play builds circuitry for new situations",
        "Electric signals for courtship, territory and coordinating schools",
        L7(38)
      ]
    }),

    K.plate('knollenorgan', 'Knollenorgans', {
      min: 1, mini: act('Osteoglossomorpha'),
      head: { name: 'Mormyrids: listening to each other' },
      panels: [I('fig_knollenorgan.jpg', 'Knollenorgan pathway')],
      side: true,
      foot: [{ text: 'Knollenorgans: hear other fish' }, { text: 'Own discharge blocked out', at: 1 }],
      notes: [
        "Knollenorgans: electroreceptors tuned to other fishes' discharges: communication",
        "Corollary discharge from the electric organ command nucleus inhibits the knollenorgan pathway at the moment of the fish's own EOD",
        "Pathway: knollenorgans on head and body → ELL → nucleus exterolateralis (ELa, ELp) in the midbrain",
        L7(39)
      ]
    }),

    K.plate('elopo', 'Elopomorphs', {
      min: 1.5, mini: act('Elopomorpha'),
      head: { name: 'Teleosts: Elopomorphs!' },
      panels: [
        I('ph_gulper.jpg', 'Gulper eel', { label: 'gulper eel' }),
        I('ph_leptocephalus.jpg', 'Eel larva', { label: 'leptocephalus' }),
        I('ph_tarpon.jpg', 'Tarpon', { label: 'tarpon' }),
        I('ph_ladyfish.jpg', '_Elops_', { label: 'ladyfish' }),
        I('ph_saccopharynx.jpg', '_Saccopharynx_', { label: '_Saccopharynx_' })
      ],
      foot: [{ text: 'Leptocephalus larva!', at: 1 }, { text: 'Eels, morays, tarpon, ladyfish', at: 1 }],
      notes: [
        "Synapomorphy: leptocephalus larva: transparent, leaf-shaped, months in the plankton",
        "Tarpon (_Megalops_): a great gamefish; air-breathing swim bladder; _The Old Man and the Sea_",
        "_Elops_ (ladyfish): names the group",
        "Gulper eels (_Eurypharynx_, _Saccopharynx_): deep sea; huge mouth, tiny eyes",
        "~1,000 species",
        L7(40)
      ]
    }),

    K.plate('tarpon', 'Tarpon', {
      min: 1, mini: act('Elopomorpha'),
      head: { name: 'Elopomorphs: Tarpons' },
      panels: [I('ph_tarpon.jpg', '_Megalops_'), I('ph_tarpon-mouth.jpg', 'Tarpon mouth', { at: 1 })],
      foot: [{ text: 'Great gamefish' }, { text: 'Gulps air', at: 1 }],
      notes: [
        "_Megalops atlanticus_ (Atlantic) and _M. cyprinoides_ (Indo-Pacific); to ~2.5 m",
        "Vascularized swim bladder: gulps air at the surface; tolerates low-oxygen water",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 40–41)"
      ]
    }),

    K.plate('gulper', 'Gulper eel', {
      min: 1, mini: act('Elopomorpha'),
      head: { name: 'Eels (Anguilliforms): Gulper eel' },
      panels: [I('fig_gulper-anatomy.jpg', 'Gulper eel anatomy · Gabriel Cardinal'), I('ph_gulper-rebikoff.jpg', 'Rebikoff Foundation', { at: 1 })],
      foot: [{ text: 'Mouth like a pelican pouch' }, { text: 'Deep sea', at: 1 }],
      notes: [
        "_Eurypharynx pelecanoides_: loosely hinged jaws, huge expandable mouth; tiny eyes; long whip tail with a light organ",
        "Mouth inflates when feeding; mostly small crustaceans",
        "Bathypelagic, ~500–3,000 m",
        "Slide 42 video: Rebikoff Foundation, gulper eel inflating its mouth",
        L7(42)
      ]
    }),

    K.plate('moray', 'Moray jaws', {
      min: 2, mini: act('Elopomorpha'),
      head: { name: 'Eels (Anguilliforms): Moray eels', facts: 'a second set of jaws' },
      panels: [
        I('ph_moray.jpg', 'Moray'),
        I('fig_moray-jaw-sequence.jpg', 'Pharyngeal jaws moving forward'),
        I('fig_moray-pharyngeal.jpg', 'Moray pharyngeal jaws', { at: 1 }),
        I('fig_moray-jaw-stained.jpg', 'Upper + lower pharyngeal jaws', { at: 1 }),
        I('Johnson2019_Fig7_moray-pharyngeal-jaw.jpg', '_Muraena argus_ · Johnson 2019', { at: 2 })
      ],
      foot: [
        { text: 'Pharyngeal jaws: modified gill arches' },
        { text: 'Shoot forward, grab, drag prey back', at: 1 },
        { text: 'No suction needed', at: 2 }
      ],
      notes: [
        "Pharyngeal jaws: upper (pharyngobranchial) and lower (ceratobranchial 5) tooth plates on the last gill arches",
        "Morays: launched forward into the oral cavity, grip prey, retract it into the oesophagus (Mehta & Wainwright 2007)",
        "Johnson 2019, Fig. 7: _Muraena argus_ in situ; levator internus 1 (LI1) originates in the epaxialis; sternohyoideus (Sph) and pharyngocleithralis (Pcl)",
        [
          "Corrects muscle insertions in Mehta & Wainwright's drawing"
        ],
        "Narrow head, no suction expansion; pharyngeal jaws do the transport",
        "Slide 45 video: moray pharyngeal jaws in action",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 43–44); sources not recorded"
      ]
    }),

    K.plate('morays', 'More morays', {
      min: 1, mini: act('Elopomorpha'),
      head: { name: 'Eels (Anguilliforms): Moray eels' },
      panels: [
        I('ph_ribbon-eel.jpg', 'Ribbon eel'),
        I('ph_moray-blue.jpg', 'Moray'),
        I('ph_moray-diver.jpg', 'Moray and diver')
      ],
      notes: [
        "~200 species of Muraenidae; reefs and rocky coasts",
        "Ribbon eel (_Rhinomuraena_): changes from black to blue to yellow; protandrous",
        "Cleaner shrimp groom morays",
        L7(46)
      ]
    }),

    K.plate('eel-life', 'Eel life cycle', {
      min: 1.5, mini: act('Elopomorpha'),
      head: { name: 'Elopomorphs: True eels (_Anguilla_)' },
      panels: [
        I('fig_eel-lifecycle.jpg', '_Anguilla_ life cycle'),
        I('ph_leptocephalus-2.jpg', 'Leptocephalus', { at: 1 }),
        I('ph_leptocephalus-3.jpg', 'Leptocephalus', { at: 1 }),
        I('ph_glass-eels.jpg', 'Glass eels', { at: 1 }),
        I('ph_elvers.jpg', 'Elvers', { at: 1 })
      ],
      foot: [{ text: 'Born in the ocean, grow up in fresh water' }, { text: 'Leptocephalus → glass eel → elver', at: 1 }],
      notes: [
        "Catadromous: spawn in the ocean (Sargasso Sea for _A. anguilla_ and _A. rostrata_); leptocephalus drifts to the coast",
        "Glass eel → elver enters fresh water (yellow on the diagram) → yellow eel grows for years → silver eel returns to sea",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 47–48)"
      ]
    }),

    K.plate('conger', 'Conger eels', {
      min: 0.5, mini: act('Elopomorpha'),
      head: { name: 'Elopomorphs: Conger eels' },
      panels: [I('ph_conger.jpg', 'Conger eel')],
      side: true,
      notes: ["Congridae: big and muscly; European conger to ~3 m", L7(49)]
    }),

    K.plate('herring', 'Herrings', {
      min: 1, mini: act('Clupeomorpha'),
      head: { name: 'Teleosts: Clupeomorph!' },
      panels: [I('fig_herrings.jpg', 'Herrings, shads, anchovies')],
      side: true,
      foot: [{ text: 'Anchovies and herrings' }, { text: 'Small, schooling, economically huge', at: 1 }],
      notes: [
        "Clupeomorpha ~400 species: herrings, shads, sardines, anchovies",
        "Lateral line mostly lost on the trunk; head canals retained",
        "Small, schooling plankton feeders; among the largest fisheries in the world",
        L7(50)
      ]
    }),

    K.plate('neoteleosts', 'Neoteleosts', {
      min: 1,
      head: { name: 'Neoteleosts' },
      panels: [
        I('ph_neo-wrasse.jpg', 'Wrasse'),
        I('ph_neo-seahorse.jpg', 'Seahorse'),
        I('ph_neo-seadragon.jpg', 'Weedy seadragon'),
        I('ph_neo-clownfish.jpg', 'Clownfish'),
        I('ph_neo-puffer.jpg', 'Porcupinefish'),
        I('ph_neo-mola.jpg', '_Mola_'),
        I('ph_neo-blobfish.jpg', 'Blobfish')
      ],
      notes: [
        "Most of the fish people know: wrasses, seahorses, clownfish, pufferfish, sunfish",
        "Blobfish (_Psychrolutes_): looks like this only after decompression at the surface",
        L7(51)
      ]
    }),

    K.plate('ostario', 'Ostariophysi', {
      min: 1, mini: act('Ostariophysi'),
      head: { name: 'Ostariophysans (otophysans)', facts: 'hearing specialists' },
      panels: [I('fig_ostariophysi-poster.jpg', 'Ostariophysans: the fishes with the Weberian apparatus')],
      side: true,
      notes: [
        "Cypriniformes (minnows, carp, loaches), Characiformes (tetras, piranhas), Siluriformes (catfish), Gymnotiformes (American knifefish, electric eel); Gonorynchiformes (milkfish) without the Weberian apparatus",
        "~11,000 species; about 2/3 of freshwater fish species",
        L7(52)
      ]
    }),

    K.plate('weberian', 'Weberian apparatus', {
      min: 2, mini: act('Ostariophysi'),
      head: { name: 'Weberian Apparatus' },
      panels: [
        I('fig_weberian-carp.jpg', 'Carp · Günther, after Weber'),
        I('fig_weberian-ear.jpg', 'Ossicles to the inner ear', { at: 1 }),
        I('fig_weberian-3D.jpg', 'Weberian ossicles', { at: 1 }),
        M('d77753ac97c14e168f09c18a543f6ed8', SF('Weberian apparatus of sibling zebrafish', '3D Imaging Room in NIG'), { short: 'Zebrafish Weberian apparatus', at: 2 })
      ],
      foot: [
        { text: 'A modified rib connects ear to swim bladder' },
        { text: 'Amplifies sound to better hear', at: 1 }
      ],
      rows: [2, 2],
      notes: [
        "Weberian ossicles: tripus, intercalarium, scaphium, claustrum; from the first four vertebrae and their ribs",
        "Swim bladder vibrates with sound pressure → ossicles → perilymph → sacculus",
        "Hearing to higher frequencies than most fish",
        "Also: alarm substance (Schreckstoff) from skin club cells",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 53–54)",
        "Model: 3D Imaging Room, National Institute of Genetics (Sketchfab)"
      ]
    }),

    K.plate('cyprini', 'Minnows and carp', {
      min: 1, mini: act('Ostariophysi'),
      head: { name: 'Ostariophysi: Cypriniforms', facts: 'minnows, loaches, carp' },
      panels: [
        I('ph_minnow.jpg', 'Minnow'),
        I('ph_loach.jpg', 'Loach'),
        I('fig_carp-xray.jpg', 'X-ray: two-chambered swim bladder'),
        I('ph_koi.jpg', 'Koi')
      ],
      notes: [
        "Cypriniformes ~4,000+ species: largest freshwater order",
        "Toothless jaws; pharyngeal teeth on the fifth ceratobranchial",
        "Carp swim bladder: two chambers, front one linked to the Weberian apparatus",
        L7(55)
      ]
    }),

    K.plate('zebrafish', 'Zebrafish', {
      min: 1, mini: act('Ostariophysi'),
      head: { name: 'Ostariophysi: Cypriniforms', facts: 'the zebrafish _Danio_ is a cyprinid' },
      panels: [
        I('ph_zebrafish.jpg', '_Danio rerio_'),
        I('fig_zebrafish-rat-brain.jpg', 'Neuron populations: zebrafish vs. rat', { at: 1 }),
        I('zebrafish-brain.gif', 'Zebrafish brain imaging', { at: 1 })
      ],
      notes: [
        "_Danio rerio_: model organism; transparent embryos; fast development",
        "Dopaminergic (green), serotonergic (red) and cholinergic (blue) populations compared in zebrafish and rat brains",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 56); sources not recorded"
      ]
    }),

    K.plate('catfish', 'Catfish', {
      min: 1.5, mini: act('Ostariophysi'),
      head: { name: 'Ostariophysi: Catfish (siluriforms)' },
      panels: [
        I('ph_catfish.jpg', 'Catfish'),
        I('ph_corydoras.jpg', '_Corydoras_: three views')
      ],
      foot: [
        { text: 'Scales lost' },
        { text: 'Adipose fins common', at: 1 },
        { text: 'Sometimes barbels', at: 1 },
        { text: 'Sometimes bony plates', at: 1 }
      ],
      notes: [
        "~4,000 species; mostly fresh water, a few marine",
        "Scales lost (some with bony plates, e.g. _Corydoras_, plecos); adipose fin common; pectoral and dorsal spines",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 57–58)"
      ]
    }),

    K.plate('catfish-swim', 'Catfish in murky water', {
      min: 0.5, mini: act('Ostariophysi'),
      head: { name: 'Siluriformes (catfish)' },
      panels: [I('catfish-swim.gif', 'Catfish')],
      side: true,
      notes: ["Murky, low-light water: vision of little use", L7(59)]
    }),

    K.plate('catfish-chem', 'Catfish senses', {
      min: 1.5, mini: act('Ostariophysi'),
      head: { name: 'Siluriformes (catfish)', facts: 'heavily reliant on chemosensing' },
      panels: [
        I('fig_catfish-skull.jpg', 'Catfish skull'),
        I('fig_catfish-head-muscles.jpg', '_Trichomycterus_ head', { at: 1 })
      ],
      foot: [{ text: 'Taste buds all over the body' }, { text: 'Barbels: tasting whiskers', at: 1 }],
      notes: [
        "Chemosensing: external taste buds over the whole body (facial nerve, CN VII) → facial lobe",
        "Barbels supported by cartilage, moved by small muscles; maxillary barbel on a reduced maxilla",
        "_Trichomycterus brasiliensis_ head: lateral view of muscles, ligaments, barbel cartilages",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 60–61)"
      ]
    }),

    K.plate('catfish-brains', 'Brains', {
      min: 1.5, mini: act('Ostariophysi'),
      head: { name: 'Siluriformes (catfish)', facts: 'brains match the senses' },
      panels: [I('fig_teleost-brains.jpg', 'Ito et al. 2007', { label: 'moray · filefish · surgeonfish · catfish · croaker' })],
      side: true,
      foot: [{ text: 'Same parts, different proportions' }, { text: 'Catfish: big facial + vagal lobes', at: 1 }],
      notes: [
        "Ito et al. 2007: dorsal views; A moray eel, B filefish, C surgeonfish, D catfish, E croaker",
        "BO olfactory bulb · TE telencephalon · TO optic tectum · CC cerebellum · EG eminentia granularis · LL lateral line lobe · FL facial lobe · VL vagal lobe · SP spinal cord",
        "Catfish (D): facial and vagal lobes enlarged (taste); moray (A): large olfactory bulbs",
        "Picture: 2026 BIOL 440 slides (Lec07, slide 62)"
      ]
    }),

    K.plate('candiru', 'Candiru', {
      min: 1, mini: act('Ostariophysi'),
      head: { name: 'Siluriformes (catfish): Candirus' },
      panels: [I('ph_catfish-face.jpg', 'Catfish'), I('ph_candiru.jpg', 'Candiru, fed', { at: 1 })],
      notes: [
        "Candiru (_Vandellia_, Trichomycteridae): Amazon; parasitic on the gills of other fish, feeds on blood",
        "Entry into the human urethra: not documented reliably",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 63–64)"
      ]
    }),

    K.plate('tetras', 'Tetras', {
      min: 1.5, mini: act('Ostariophysi'),
      head: { name: 'Ostariophysi: Tetras (characiforms)' },
      panels: [
        I('ph_neon-tetra.jpg', 'Neon tetras'),
        I('ph_piranha.jpg', 'Piranha', { at: 1 }),
        I('ph_tigerfish.jpg', 'Tigerfish', { at: 1 })
      ],
      foot: [{ text: 'South America + Africa' }, { text: 'Piranhas mostly eat little fish', at: 1 }],
      notes: [
        "Characiformes ~2,300 species; South and Central America, Africa",
        "Piranhas: mostly small fish, fins, scales; swarm on carcasses",
        "Tigerfish (_Hydrocynus_): African characiform predator",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 65–66)"
      ]
    }),

    K.plate('cavefish', 'Cavefish', {
      min: 2, mini: act('Ostariophysi'),
      head: { name: 'Tetras (characiforms): _Astyanax_', facts: 'surface and cave forms' },
      panels: [
        I('ph_cavefish.jpg', '_Astyanax mexicanus_'),
        I('fig_cavefish-brains.jpg', 'Moran et al. 2015', { label: 'smaller optic tectum', at: 1 }),
        I('fig_cavefish-respirometry.jpg', 'Moran et al. 2015', { label: 'brain in a respirometer', at: 2 }),
        I('fig_cavefish-cost.jpg', 'Moran et al. 2015', { label: 'cost of vision', at: 3 })
      ],
      foot: [
        { text: 'Eye starts, then degrades' },
        { text: 'Cave forms evolved many times', at: 1 },
        { text: 'Eyes + tectum are expensive', at: 3 }
      ],
      notes: [
        "_Astyanax mexicanus_: surface form and ~30 cave populations in northeastern Mexico (Pachón, Micos)",
        "Several independent cave origins: independent samples for testing what drives eye loss",
        "Embryonic eye forms; lens apoptosis then eye degeneration",
        "Moran, Softley & Warrant 2015: brains removed and measured in a respirometer; vision (eye + optic tectum) costs ~5–15% of resting metabolism in small fish; cave forms save it",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 67–70)"
      ]
    }),

    K.plate('eeel', 'Electric eel', {
      min: 2, mini: act('Ostariophysi'),
      head: { name: 'American knifefish (Gymnotiforms)', facts: 'not an eel' },
      panels: [
        I('ph_electric-eel.jpg', '_Electrophorus_'),
        I('fig_electric-eel-organs.jpg', 'Electric organs', { label: 'three organs along the body', at: 1 }),
        I('fig_head-circulation.jpg', 'Head circulation', { at: 3 })
      ],
      foot: [
        { text: 'Electrolocation', at: 1 },
        { text: 'Weak charge · strong charge', at: 2 },
        { text: 'Breathes air through the mouth', at: 3 }
      ],
      notes: [
        "Gymnotiformes (American knifefish): ostariophysans, not eels; weakly electric except _Electrophorus_",
        "Three organs: main organ (strong), Hunter's organ, Sachs' organ (weak, electrolocation)",
        "Electrocytes: modified muscle cells; stacked in series like batteries; up to ~860 V (_E. voltai_)",
        "Electric organs seen so far: mormyrids (tail), torpedo rays (branchiomeric muscle), skates (tail), electric eel (three organs along the body)",
        "Electroreceptors: much more widespread (acipenseriforms, chimaeras, elasmobranchs, osteoglossomorphs)",
        "_Electrophorus_: obligate air breather; vascularized mouth lining takes up oxygen",
        "Undulates the long anal fin; body held straight",
        "Video (slide 72): youtube.com/watch?v=PHqdT0B2B68",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 71–73)"
      ]
    }),

    K.plate('swimbladder', 'Swim bladders', {
      min: 2,
      head: { name: 'Euteleosts: Physostomes · Physoclists', facts: 'NOT clades!' },
      panels: [I('fig_physostome-physoclist.jpg', 'Swim bladder: pneumatic duct vs. gas gland')],
      foot: [
        { text: 'Euteleosts: protacanths + acanthomorphs' },
        { text: 'Physostome: duct to the gut, gulp air', at: 1 },
        { text: 'Physoclist: duct closed, gas gland + rete', at: 2 },
        { text: 'Ways of doing it, like bipedal', at: 3 }
      ],
      side: true,
      notes: [
        "Euteleosts: 2 clades, protacanthomorphs and acanthomorphs (slide 74)",
        "Swim bladder: dorsal outgrowth of the gut; homologous with lungs",
        "Physostome: open pneumatic duct; fills by gulping air, empties by burping; fast changes",
        [
          "Non-teleosts, bony-tongues, eels, herrings, ostariophysans, salmon"
        ],
        "Physoclist: duct closed in adults; gas secreted from blood by the gas gland (lactic acid, Root effect) with a countercurrent rete mirabile; resorbed at the oval",
        [
          "Most acanthomorphs; slow changes but no trip to the surface"
        ],
        "Not clades: conditions that evolve repeatedly, like bipedalism; costs and benefits weighed by ecology",
        L7(75)
      ]
    }),

    K.plate('lepidogalaxias', 'Salamanderfish', {
      min: 1, mini: act('Lepidogalaxias'),
      head: { name: 'Euteleosts: _Lepidogalaxias salamandroides_' },
      panels: [I('ph_Lepidogalaxias.jpg', 'Salamanderfish', { label: 'a fish with a neck' })],
      side: true,
      foot: [{ text: 'A fish with a neck' }, { text: 'Peat bogs that dry up', at: 1 }],
      notes: [
        "Southwestern Australia; ephemeral blackwater peat pools",
        "Bends its head sideways on the body; estivates in damp sand when pools dry",
        "Sister to all other euteleosts in some analyses",
        "Video: youtube.com/watch?v=UWL4ba2K_9c (from 0:15)",
        L7(76)
      ]
    }),

    K.plate('spookfish', 'Spookfish', {
      min: 2,
      head: { name: 'Argentiniformes (spookfish)' },
      panels: [
        I('ph_spookfish.jpg', 'Barreleye', { label: 'eyeball · naris' }),
        I('fig_spookfish-eye.jpg', 'Wagner et al. 2009', { label: 'mirror in the eye', at: 1 }),
        I('fig_spookfish-mirror.jpg', 'Wagner et al. 2009', { label: 'mirror angles', at: 2 })
      ],
      foot: [
        { text: 'The “eyes” are nostrils' },
        { text: 'Eyes look up through a clear head', at: 0 },
        { text: 'A mirror focuses light from below', at: 1 }
      ],
      notes: [
        "Opisthoproctidae (barreleyes, spookfish): deep sea; tubular upward-looking eyes",
        "Barreleye _Macropinna microstoma_: transparent fluid-filled shield over the head; the dark spots above the mouth are nares",
        "_Dolichopteryx longipes_: downward-facing diverticulum of each eye with a mirror of stacked reflective plates derived from a retinal tapetum (Wagner et al. 2009)",
        [
          "Plate angles change around the mirror: focuses light onto a lateral retina"
        ],
        "Up and down matter more than side to side in deep water",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 77–80)"
      ]
    }),

    K.plate('salmon', 'Salmon and pike', {
      min: 1.5, mini: act('Protacanthopterygii'),
      head: { name: 'Protacanthomorphs: Salmonidae + Esociformes' },
      panels: [
        I('ph_salmon-2.jpg', 'Salmon'),
        I('ph_brook-trout.jpg', 'Brook trout'),
        I('ph_pike.jpg', 'Pike', { at: 1 }),
        I('ph_mudminnow.jpg', 'Mudminnow', { at: 1 })
      ],
      notes: [
        "Salmonidae: salmon, char, trout; adipose fin; many anadromous",
        "Esociformes: pike and pickerel (_Esox_), mudminnows (Umbridae)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 81–82)"
      ]
    }),

    K.plate('dsl', 'Deep scattering layer', {
      min: 1,
      head: { name: 'Stomiiformes', facts: 'the deep scattering layer' },
      panels: [I('fig_deep-scattering-layer.jpg', 'Sonar: the deep scattering layer')],
      side: true,
      foot: [{ text: 'So many fish sonar sees a floor' }, { text: 'Up at night, down by day', at: 1 }],
      notes: [
        "Deep scattering layer: lanternfish, bristlemouths, other small fish and invertebrates; gas-filled swim bladders reflect sonar",
        "Read as a false seafloor by WWII sonar",
        "Rises toward the surface at night, descends by day: the largest daily migration on Earth",
        "Stomiiformes, Aulopiformes and Myctophiformes are neoteleosts outside Protacanthopterygii in current trees; the slides group them with protacanths",
        L7(83)
      ]
    }),

    K.plate('bristlemouth', 'Bristlemouths', {
      min: 1,
      head: { name: 'Stomiiformes: bristlemouths' },
      panels: [I('ph_bristlemouth.jpg', '_Cyclothone_'), I('ph_cyclothone-ruler.jpg', '_Cyclothone_, mm scale', { at: 1 })],
      foot: [{ text: 'Bristlemouth!' }, { text: 'Probably the most abundant vertebrate', at: 1 }],
      notes: [
        "_Cyclothone_: a few cm long; estimated in the hundreds of trillions to quadrillions",
        "Combined mass far exceeds that of all humans who have ever lived",
        "Every predator of any size in the open ocean lives off small mesopelagic fish",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 84–85)"
      ]
    }),

    K.plate('dragonfish', 'Dragonfish', {
      min: 1,
      head: { name: 'Stomiiformes: dragonfish' },
      panels: [
        I('ph_stomiiform.jpg', 'Stomiiform'),
        I('ph_dragonfish-barbel.jpg', 'Dragonfish with barbel'),
        I('ph_dragonfish.jpg', 'Dragonfish'),
        I('fig_dragonfish-stained.jpg', 'Cleared and stained head', { at: 1 })
      ],
      foot: [{ text: 'Huge fangs, glowing barbel' }, { text: 'Jaw with no floor', at: 1 }],
      notes: [
        "Stomiidae: deep-sea predators; photophores; chin barbel lure",
        "Loosejaws (_Malacosteus_): no floor to the mouth between the lower jaws; red bioluminescence and red-sensitive vision",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 86–87)"
      ]
    }),

    K.plate('smelts', 'Smelts', {
      min: 0.5,
      head: { name: 'Osmeriformes (smelts)' },
      panels: [I('ph_smelt.jpg', 'Smelt'), I('ph_smelts-pile.jpg', 'Smelts'), I('ph_smelt-2.jpg', 'Smelt')],
      notes: ["Osmerus: name literally means \"bad smelling\"; fresh cucumber smell", "Rainbow smelt introduced to the Great Lakes", L7(88)]
    }),

    K.plate('lizardfish', 'Lizardfishes', {
      min: 1,
      head: { name: 'Aulopiformes (lizardfishes)' },
      panels: [
        I('ph_tripodfish.jpg', 'Tripodfish'),
        I('ph_lancetfish.jpg', 'Lancetfish'),
        I('fig_lizardfish-skull.jpg', 'Skull'),
        I('ph_puppet.jpg', 'Lookalike', { at: 1 })
      ],
      notes: [
        "Aulopiformes: lizardfishes, lancetfish, tripodfish, Bombay duck",
        "Tripodfish (_Bathypterois_): stands on elongated pelvic and caudal fin rays on the deep seafloor, facing the current",
        "Many deep-sea aulopiforms are simultaneous hermaphrodites",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 89–90)"
      ]
    }),

    K.plate('lanternfish', 'Lanternfishes', {
      min: 1,
      head: { name: 'Myctophiformes (lanternfishes)' },
      panels: [
        I('ph_lanternfish.jpg', 'Lanternfish'),
        I('ph_lanternfish-2.jpg', 'Lanternfish'),
        I('fig_lanternfish-eye.jpg', 'Eye section', { label: 'vitreous humor · iris', at: 1 })
      ],
      foot: [{ text: 'Photophores on the body' }, { text: 'Big eyes for a dark ocean', at: 1 }],
      notes: [
        "Myctophidae ~250 species; much of the deep scattering layer",
        "Species-specific photophore patterns",
        "Eye: sclera (Sc), retina (R), optic nerve (ON), cornea (C), lens (L)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 91–92)"
      ]
    }),

    /* ============================================================ acanthomorphs */
    K.part('p-acanth', 'Acanthomorpha'),

    K.plate('acanth', 'Acanthomorphs', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha (>20,000 sp)', facts: 'acantho = spine' },
      panels: [I('fig_acanthomorph-spines.jpg', 'Spines and pelvic fins marked')],
      foot: [
        { text: 'Spines!' },
        { text: 'Pelvic fins up front!', at: 1 },
        { text: 'Most marine fish', at: 2 }
      ],
      notes: [
        "Fin spines: unsegmented, unbranched, solid rays at the front of dorsal and anal fins (\"acanth\" = spine; coelacanth = hollow spine)",
        "Pelvic fins thoracic (under the pectorals); pelvic girdle linked to the cleithrum",
        "Two-thirds of all fish; perch, bass, tuna, cichlids, flatfish, seahorses, anglerfish, pufferfish",
        "Rule of thumb: ostariophysans ≈ most freshwater fish; acanthomorphs ≈ most marine fish",
        "Also: ctenoid scales, physoclist swim bladder, protrusible premaxilla with ascending process",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 93–94); source not recorded"
      ]
    }),

    K.plate('spine-tree', 'Losing spines', {
      min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha', facts: '>20,000 species' },
      panels: [I('fig_acanth-spine-tree.jpg', 'Acanthomorph tree')],
      side: true,
      notes: ["Red dots: clades that have lost the hollow spines", L7(95)]
    }),

    K.plate('seahorse', 'Seahorses', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Syngnathiformes', facts: 'syn = together · gnath = jaw' },
      panels: [
        I('fig_syngnath-tree.jpg', 'Syngnathiform tree'),
        I('ph_syngnath-fossil.jpg', 'Fossil syngnathiform'),
        M('d405ae21389841d9b841c78c2e8e7171', SF('Lined Seahorse Skeleton, Syngnathidae', 'Blackburn Lab'), { label: 'jaws fused into a tube', short: 'Seahorse skeleton', at: 1 }),
        I('fig_seahorse-pouch.jpg', 'Brood pouch', { label: 'male brood pouch', at: 2 })
      ],
      foot: [
        { text: 'Jaws fused into a tube', at: 1 },
        { text: 'Female puts the eggs into the male', at: 2 },
        { text: 'Pouch: placenta-like', at: 2 }
      ],
      notes: [
        "Syngnathidae ~300 species: seahorses, pipefish, seadragons",
        "Tube snout: fused jaws; pivot feeding, fast head rotation then suction",
        "Seahorse = a pipefish bent at the neck, with a prehensile tail; swims with the dorsal fin",
        "Male pregnancy: female deposits eggs in the male's pouch; fertilized inside",
        [
          "Pouch epithelium: gas exchange, nutrients, osmotic control; placenta-like"
        ],
        "Live bearing in actinopterygians also: guppies (poeciliids), halfbeaks, surfperches",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 96–97); sources not recorded",
        "Model: Blackburn Lab (Sketchfab)"
      ]
    }),

    K.plate('opah', 'Opah', {
      min: 1.5, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Lampriformes (opahs)', facts: 'a warm-bodied ray-fin' },
      panels: [
        I('ph_opah.jpg', '_Lampris_'),
        I('fig_opah-xray.jpg', 'Opah X-ray'),
        I('fig_opah-rete.jpg', 'Wegner et al. 2015', { at: 1 })
      ],
      foot: [{ text: 'Whole-body warm' }, { text: 'Rete in the gills keeps the heat', at: 1 }],
      notes: [
        "_Lampris guttatus_: whole-body endothermy (Wegner et al. 2015, _Science_)",
        "Counter-current retia in the gills keep muscle heat from being lost at the gills",
        "Heat from constantly flapping pectoral muscles",
        "Tuna, billfish, lamnid sharks: regional endothermy only",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 98–99)"
      ]
    }),

    K.plate('cichlid-jaws', 'Pharyngeal jaws', {
      min: 1.5, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Cichlidae (cichlids)' },
      panels: [
        I('fig_pharyngeal-jaws.jpg', 'Prey capture vs. processing'),
        I('fig_pharyngeal-stained.jpg', 'Pharyngeal jaws, stained', { at: 1 }),
        I('fig_cichlid-teeth.jpg', 'Pharyngeal tooth shapes', { at: 1 })
      ],
      foot: [{ text: 'Outer jaws catch' }, { text: 'Inner jaws process', at: 1 }],
      notes: [
        "Oral jaws suck or bite prey; pharyngeal jaws (fused lower 5th ceratobranchials) crush and chew",
        "Separation of capture and processing: oral jaws free to specialize; suction and biting both possible",
        "Pharyngeal jaws common in fish but usually less developed; morays and cichlids are extremes",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 100)"
      ]
    }),

    K.plate('cichlids', 'Cichlid lakes', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Cichlidae (~1,700 sp)' },
      panels: [
        I('fig_cichlid-skull.jpg', 'Cichlid skull', { label: 'premaxilla + dentary (A) · 5th ceratobranchial (B)' }),
        I('fig_cichlid-lakes.jpg', 'Rift-lake cichlids', { at: 1 }),
        I('fig_cichlid-convergence.jpg', 'Same forms in different lakes', { at: 2 })
      ],
      foot: [
        { text: 'Species flocks in young lakes', at: 1 },
        { text: 'Same shapes evolve over and over', at: 2 }
      ],
      notes: [
        "Rift lakes: Victoria (~500 species in ~15,000 years), Malawi (~800), Tanganyika (~250)",
        [
          "Repeated convergent forms in different lakes: scale-eaters, snail-crushers, algae scrapers"
        ],
        "Sexual selection on colour and courtship → rapid speciation",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 101)"
      ]
    }),

    K.plate('flatfish', 'Flatfish', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Carangiformes (jacks, flatfishes, etc)', facts: 'the eye that moved' },
      panels: [
        I('ph_flatfish.jpg', 'Flatfish'),
        I('ph_jacks.jpg', 'Jacks'),
        I('ph_flounder.jpg', 'Flounder', { at: 1 }),
        I('fig_flatfish-fossils.jpg', 'Friedman 2008', { label: 'fossils: eye partway across', at: 2 })
      ],
      foot: [
        { text: 'Both eyes on one side' },
        { text: 'Lies on its side, not squashed', at: 1 },
        { text: 'Fossils show the eye moving', at: 2 }
      ],
      notes: [
        "Pleuronectiformes ~800 species, within Carangiformes (with jacks)",
        "Compressed side to side, then lie on one side; rays and skates: flattened top to bottom",
        "Larva symmetric; one eye migrates across the top of the skull at metamorphosis",
        "Friedman 2008 (_Nature_ 454:209): Eocene _Heteronectes_ and _Amphistium_ (~50 Ma); orbit partway to the midline",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 102–103)"
      ]
    }),

    K.plate('centrarchids', 'Sunfishes', {
      min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Centrarchidae' },
      panels: [I('ph_sunfish.jpg', 'Sunfish'), I('fig_centrarchids.jpg', 'Sunfishes of North America', { at: 1 })],
      foot: [{ text: 'Freshwater acanthomorphs' }, { text: 'Basses, crappies, sunfishes', at: 1 }],
      notes: [
        "Centrarchidae ~38 species, North America: black basses (_Micropterus_), crappies (_Pomoxis_), true sunfishes (_Lepomis_), banded sunfishes (_Enneacanthus_)",
        "Males build and guard nests",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 104)"
      ]
    }),

    K.plate('beloniformes', 'Beloniformes', {
      min: 1.5, mini: act('Acanthomorpha'),
      head: { name: 'Beloniformes' },
      panels: [
        I('ph_flyingfish.jpg', 'Flying fish', { label: 'pelvic fins back' }),
        I('ph_flyingfish-school.jpg', 'Flying fish'),
        I('ph_needlefish.jpg', 'Needlefish'),
        I('ph_halfbeak.jpg', 'Halfbeak'),
        I('ph_medaka.jpg', 'Medaka')
      ],
      foot: [{ text: 'Pelvic fins back where they belong' }, { text: 'Skipping, not flying', at: 1 }],
      notes: [
        "Ricefish and medaka, needlefish, flying fishes, halfbeaks, sauries, viviparous halfbeaks",
        "Flying fish: acanthomorphs with pelvic fins back in the ancestral position",
        "Glide on enlarged pectoral fins (and pelvics in four-winged species); thin rayed fins can be reshaped but not flapped for thrust",
        "Escape predators at bait balls; powered flight only in birds, bats, pterosaurs",
        "Some halfbeaks internally fertilized and live-bearing",
        L7(105)
      ]
    }),

    K.plate('swampeel', 'Swamp eels', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Synbranchiformes (swamp eels)', facts: 'digging through dirt' },
      panels: [
        I('ph_swamp-forest.jpg', 'Wet forest'),
        I('ph_swamp-eel.jpg', '_Monopterus_', { at: 1 }),
        I('fig_swamp-eel-skull.jpg', '_Monopterus_ skull', { at: 2 })
      ],
      foot: [
        { text: 'Fossorial! Skin breathing', at: 1 },
        { text: 'Thick, fused skull · big curved teeth', at: 2 },
        { text: 'Coronoid process!', at: 2 },
        { text: 'Same skull in every burrower', at: 3 }
      ],
      notes: [
        "Acanthomorphs, not true eels; paired fins lost; gill openings a single ventral slit",
        "_Monopterus_: swamps, rice paddies, wet forest soil; some burrow through soil (_M. rongsaw_, India)",
        "Breathe through vascularized skin and the buccopharynx",
        "First fully fossorial vertebrate in the course",
        [
          "Convergent skull: robust, reduced, fused bones; small eye; large recurved teeth",
          "Coronoid process on the lower jaw: insertion for jaw adductors",
          "Will recur in caecilians, amphisbaenians, burrowing snakes"
        ],
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 106–108); sources not recorded"
      ]
    }),

    K.plate('dory', 'Dories', {
      min: 1.5, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Zeiformes (Dories)' },
      panels: [
        I('ph_dory.jpg', 'John Dory'),
        I('ph_dory-caught.jpg', 'Dory'),
        I('fig_swimming-modes.jpg', 'Undulation vs. oscillation by fin', { at: 1 })
      ],
      foot: [
        { text: 'Tall, thin, protrusible mouth' },
        { text: 'Undulate: body or one fin', at: 1 },
        { text: 'Oscillate: tail only, body still', at: 1 }
      ],
      notes: [
        "Zeiformes ~30 species; _Zeus faber_ (John Dory): very deep, compressed body; highly protrusible jaws",
        "Undulation (wave along the body or a fin)",
        [
          "Trunk: hagfish, lampreys, eels",
          "Dorsal fin: _Gymnarchus_, bowfin; anal fin: electric eel; pectoral fin: rays"
        ],
        "Oscillation: tail beats, body rigid; jacks, tuna; efficient, sense organs steady",
        "Swimming modes after Lindsey 1978",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 109–110)"
      ]
    }),

    K.plate('shapes', 'Fish shapes', {
      min: 1.5,
      head: { name: 'Fish shapes and how they swim' },
      panels: [I('fig_body-shapes.jpg', 'Body shape and swimming')],
      side: true,
      foot: [
        { text: 'Tall + flat: maneuver' },
        { text: 'Streamlined: acceleration', at: 1 },
        { text: 'Tuna shape: sustained', at: 2 }
      ],
      notes: [
        "Narrow caudal peduncle + forked tail: marathon swimmer; big tail: sprinter",
        "Deep, flat bodies: maneuver (reef fish, dories); streamlined: acceleration; tuna shape: cruising",
        "Same shapes recur in ichthyosaurs, dolphins, sharks",
        L7(111)
      ]
    }),

    K.plate('scale-trade', 'Scale trade-offs', {
      min: 1,
      head: { name: 'Scales: what they are for' },
      panels: [I('fig_scale-tradeoff.jpg', 'Drag reduction · abrasion · defence')],
      side: true,
      notes: [
        "Scale shapes placed between three functions: drag reduction, abrasion resistance, defence",
        "Each corner a trade-off: one scale cannot maximize all three",
        L7(112)
      ]
    }),

    K.plate('perciformes', 'Perch-likes', {
      min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Perciformes' },
      panels: [I('fig_perciform-shapes.jpg', 'Perch-like fishes')],
      side: true,
      foot: [{ text: 'Perch! Bass!' }, { text: 'The biggest group of the biggest group', at: 1 }],
      notes: [
        "Perch, bass (Old English for perch); yellow perch and walleye in lab",
        "Traditional Perciformes: not monophyletic; percomorphs the largest acanthomorph clade",
        L7(113)
      ]
    }),

    K.plate('butterflyfish', 'Butterfly fishes', {
      min: 0.5, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Chaetodontidae (butterfly fishes)' },
      panels: [
        I('ph_moorish-idol.jpg', 'Moorish idol'),
        I('ph_butterflyfish.jpg', 'Butterflyfish'),
        I('ph_unicornfish.jpg', 'Unicornfish'),
        I('ph_copperband.jpg', 'Copperband butterflyfish')
      ],
      notes: [
        "Chaetodontidae ~130 species; coral reefs; deep, compressed bodies; many eat coral polyps",
        "Moorish idol (Zanclidae) and unicornfish (Acanthuridae): similar shapes, different families",
        L7(114)
      ]
    }),

    K.plate('rabbitfish', 'Rabbitfishes', {
      min: 0.5, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Siganidae (rabbitfishes)' },
      panels: [
        I('ph_rabbitfish.jpg', 'Foxface'),
        I('ph_rabbitfish-2.jpg', 'Rabbitfish'),
        I('ph_rabbitfish-3.jpg', 'Rabbitfish'),
        I('ph_rabbitfish-school.jpg', 'Rabbitfish school')
      ],
      notes: ["Also called foxfaces; Indo-Pacific herbivores", "Venomous fin spines", L7(115)]
    }),

    K.plate('lophiiformes', 'Lophiiformes', {
      min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Lophiiformes', facts: 'batfish, anglerfish, monkfish, etc' },
      panels: [
        I('fig_anglerfish-plate.jpg', 'Ceratioid anglerfishes'),
        I('ph_monkfish.jpg', 'Monkfish'),
        I('ph_frogfish.jpg', 'Frogfish'),
        I('ph_anglerfish-2.jpg', 'Anglerfish'),
        I('ph_batfish.jpg', 'Batfish')
      ],
      foot: [{ text: 'Lure: the first dorsal spine' }],
      notes: [
        "Lure (illicium + esca): first dorsal spine, often bioluminescent in deep-sea forms",
        "Batfish: walk on pectoral fins with an elbow-like joint",
        L7(116)
      ]
    }),

    K.plate('angler', 'Anglerfish', {
      min: 1.5, mini: act('Acanthomorpha'),
      head: { name: 'Lophiiformes: Anglerfish' },
      panels: [I('ph_anglerfish.jpg', 'Rebikoff Foundation'), I('fig_anglerfish-male.jpg', 'Fused male (circled)', { at: 1 })],
      foot: [{ text: 'Males fuse to females', at: 1 }, { text: 'Male = a gamete organ', at: 1 }],
      notes: [
        "Rebikoff Foundation: first footage of a mating pair, Azores (National Geographic 2018)",
        "Deep-sea ceratioids: dwarf males fuse to females; shared circulation; male = gamete-producing organ",
        "A female can carry several males",
        "Fused species have lost parts of the adaptive immune system (Swann et al. 2020)",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 117–118)"
      ]
    }),

    K.plate('frogfish', 'Frogfish', {
      min: 0.5, mini: act('Acanthomorpha'),
      head: { name: 'Lophiiformes: frogfish' },
      panels: [I('ph_frogfish-2.jpg', 'Frogfish')],
      side: true,
      notes: [
        "Frogfish (Antennariidae): walk on pectoral and pelvic fins; one of the fastest strikes, mouth expands up to 12 times",
        "Video: youtube.com/watch?v=jhWh8T4xQ0g (0:25)",
        L7(119)
      ]
    }),

    K.plate('tetraodonti', 'Pufferfishes', {
      min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Tetraodontiformes', facts: 'puffer & sun & trigger fishes' },
      panels: [
        I('ph_porcupinefish.jpg', 'Porcupinefish'),
        I('ph_puffer.jpg', 'Puffer'),
        I('ph_triggerfish.jpg', 'Triggerfish'),
        I('ph_cowfish.jpg', 'Cowfish'),
        I('ph_boxfish.jpg', 'Boxfish'),
        I('ph_mola-2.jpg', '_Mola_')
      ],
      notes: [
        "Pufferfish: inflate with water; tetrodotoxin",
        "Boxfishes: body in a rigid box of fused plates",
        "Triggerfish: dorsal spine locks erect",
        L7(120)
      ]
    }),

    K.plate('mola', 'Ocean sunfish', {
      min: 1.5, mini: act('Acanthomorpha'),
      head: { name: 'Tetraodontiformes: _Mola_', facts: 'an incorrect fish' },
      panels: [I('ph_mola.jpg', '_Mola_'), I('fig_mola-albatross.jpg', 'Albatrosses on sunfish', { label: 'each arrow: one sunfish', at: 1 })],
      foot: [{ text: 'No real tail, eats jellyfish' }, { text: 'Birds pick off the parasites', at: 1 }],
      notes: [
        "_Mola_: heaviest bony fish (~2 t); no true caudal fin (clavus); tiny pectoral fins; big dorsal and anal fins",
        "Eats jellyfish: low nutrition; covered in parasites",
        "Lies flat at the surface; albatrosses and other seabirds pick off the parasites",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 120–121)"
      ]
    }),

    K.plate('protrusion', 'Jaw protrusion', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Labriformes (wrasses): Levator operculi' },
      panels: [
        I('fig_linkage-ABCD.jpg', 'Four-bar linkages'),
        I('fig_linkage-labelled.jpg', 'Opercular four-bar linkage'),
        I('fig_linkage-outputs.jpg', 'Linkage outputs', { at: 1 })
      ],
      foot: [
        { text: 'Muscles can only pull' },
        { text: 'Levator operculi + sternohyoideus open', m: 'a2', at: 1 },
        { text: 'Adductor mandibulae closes', m: 'a1', at: 2 }
      ],
      notes: [
        "No muscles in the front of the face; all jaw opening driven from behind",
        "Four-bar linkage: fixed link, input, coupler, output (Westneat)",
        "Opercular linkage: levator operculi (arch 2, CN VII) lifts the opercle → interopercle → pulls the lower jaw open",
        "Hyoid linkage: sternohyoideus (hypobranchial) pulls the hyoid back → interoperculomandibular ligament → lower jaw rotates",
        "Muscles: levator operculi, epaxialis, sternohyoideus, adductor mandibulae",
        "Premaxilla slides forward on its ascending process: mouth protrudes; suction in a tube",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 122–123); Westneat"
      ]
    }),

    K.plate('slingjaw', 'Sling-jaw wrasse', {
      min: 1.5, mini: act('Acanthomorpha'),
      head: { name: 'Labriformes (wrasses): _Epibulus_' },
      panels: [
        I('slingjaw.gif', '_Epibulus insidiator_', { label: 'sling-jaw wrasse', crop: [0, 0.27, 1, 1] }),
        I('linkage.gif', 'Jaw linkage', { at: 1 })
      ],
      foot: [{ text: 'Jaws shoot out ~65% of head length' }, { text: 'Linkages throw the jaw forward', at: 1 }],
      notes: [
        "_Epibulus insidiator_ (sling-jaw wrasse): jaws protrude ~65% of head length",
        "Unique vomero-interopercular ligament; enlarged interoperculo-mandibular and premaxilla-maxilla ligaments; elongate premaxilla and lower jaw (Westneat & Wainwright 1989)",
        "Cleaner wrasses and their mimics: blennies that look like cleaners bite the client fish",
        "GIFs: 2026 BIOL 440 slides (Lec07, slides 124–125); sources not recorded; banner text cropped"
      ]
    }),

    K.plate('acellular-tree', 'Acellular bone across fish', {
      min: 1, mini: act('Teleostei'),
      head: { name: 'Teleosts!', facts: 'distribution of acellular bone' },
      panels: [I('fig_acellular-tree.jpg', 'Cellular and acellular bone across actinopterygians')],
      side: true,
      notes: [
        "Acanthomorphs: almost all acellular; cellular bone in non-teleosts and basal teleosts",
        "Not a synapomorphy of all actinopterygians or all teleosts",
        L7(126)
      ]
    }),

    /* ============================================================ review */
    K.clues('pairs', 'Smallest clade?', {
      min: 1.5,
      rows: [
        { c: ['bichir + perch'], a: 'Actinopterygii' },
        { c: ['arowana + perch'], a: 'Teleostei' },
        { c: ['catfish + minnow'], a: 'Ostariophysi' },
        { c: ['perch + lungfish'], a: 'Osteichthyes' },
        { c: ['perch + stingray'], a: 'Gnathostomata' }
      ],
      notes: [
        "gar + perch: the clade of all actinopterygians except bichirs (Actinopteri)",
        "catfish + herring: Ostariophysi + Clupeomorpha (Otocephala)",
        "salmon + perch: Euteleostei"
      ]
    }),

    K.clues('giveaway', 'Key traits for identification', {
      min: 2,
      rows: [
        { c: ['Ganoid scales', 'Dorsal finlets', 'Paired lungs'], a: 'Polypteriformes' },
        { c: ['Scutes', 'Cartilage skeleton', 'Barbels / electric rostrum'], a: 'Chondrostei' },
        { c: ['Ganoid scales', 'Long toothy snout'], a: 'gars' },
        { c: ['Gular plate', 'Full set of skull bones'], a: 'bowfin', more: true },
        { c: ['Leptocephalus larva'], a: 'Elopomorpha' },
        { c: ['Weberian apparatus'], a: 'Ostariophysi' },
        { c: ['Fin spines', 'Pelvic fins up front'], a: 'Acanthomorpha' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '8 tips · 7 nodes' },
      panels: [],
      foot: ['perch', 'herring', 'bichir', 'moray', 'catfish', 'arowana', 'salmon', 'sturgeon'].map((text) => ({ text })),
      notes: ["8 tips · 7 nodes", "Answer on the next slide"]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Teleostei'] }],
      notes: [
        "bichir sister to all others; sturgeon outside Teleostei",
        "Teleostei: arowana (Osteoglossomorpha), moray (Elopomorpha), then herring + catfish, salmon + perch"
      ]
    }),

    K.models('models', '3D models', { notes: ["All 3D models in the deck, live (Sketchfab; needs the network)"] })
  ];

  window.DECK = { title: 'Actinopterygii', session: 50, minutes: 124, segments };
})();
