/* Sarcopterygii and Actinistia (coelacanths). Taught with Dipnoi in one class (lec21, 9 Nov 2026);
 * this deck is the first part of that class (~20 min at level 1).
 * From the 2026 BIOL 440 PowerPoint (Lec08_ActinistiaDipnoi), lec21 (365, 2026) and lec06 (lobe fins),
 * the 440 lecture 25 notes, and the paper bank (Fritzsch et al. 2023; Molnar et al. 2018).
 * Level 1: where lobe-fins sit, what a lobed fin is, the coelacanth's key traits, why we thought
 * they were extinct, the vestigial lung. Level 2: the intracranial joint, fin muscles, sizes through time.
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;

  const SARC = `
Osteichthyes
  Actinopterygii | ray-finned fish
  Sarcopterygii | lobe-finned fish
    Actinistia | coelacanths
    .
      Dipnoi | lungfish
      Tetrapoda | limbed vertebrates`;

  const PRACTICE = `
Vertebrata
  lamprey
  Gnathostomata
    shark
    Osteichthyes
      Actinopterygii
        gar
        perch
      Sarcopterygii
        coelacanth
        .
          lungfish
          Tetrapoda
            frog
            human`;

  const segments = [
    K.cover('Actinistia', {
      pic: 'img/ph_Latimeria-diver.jpg', cap: '_Latimeria chalumnae_',
      notes: [
        "Sections: Sarcopterygii · Actinistia",
        "Level 1 ≈ 20 min; the rest of the class is Dipnoi",
        "Photo: 2026 BIOL 440 slides (Lec08, slide 4); source not recorded"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Actinistia',
      steps: [{}, { hi: ['Osteichthyes'] }, { hi: ['Sarcopterygii'] }, { hi: ['Actinistia'] }],
      notes: [
        "Osteichthyes: Actinopterygii + Sarcopterygii",
        "Sarcopterygii: coelacanths, lungfish, and tetrapods (everything with limbs)",
        [
          "Humans, dogs, birds, turtles, frogs: all sarcopterygians"
        ],
        "Actinistia: sister to all other sarcopterygians"
      ]
    }),

    /* ============================================================ lobe fins */
    K.part('p-sarc', 'Sarcopterygii'),

    K.tree('sarc-tree', 'Sarcopterygii: Lobe-finned fish', {
      min: 2, src: SARC, subs: true,
      steps: [{}, { hi: ['Sarcopterygii'] }, { hi: ['Actinistia'] }, { hi: ['Dipnoi', 'Tetrapoda'] }],
      marks: [
        { on: 'Sarcopterygii', text: 'Lobed fins: one bone at the base', at: 1 },
        { on: 'Actinistia', text: 'Two dorsal fins, three-lobed tail', at: 2 },
        { on: 'Dipnoi', text: 'Tooth plates', at: 3 }
      ],
      notes: [
        "Actinopterygii: >30,000 species, probably >40,000; about half of all vertebrates",
        "Sarcopterygii: living fish members are 2 coelacanths and 6 lungfish; tetrapods ~35,000+ species",
        "Lobed fin: fleshy base with a single proximal bone (humerus, femur) and muscle extending out onto the fin",
        [
          "Ray-finned fish: fin muscles stay in the body wall; the fin is rays moved from the base"
        ],
        "Dipnoi + Tetrapoda: closer to each other than either is to coelacanths (molecular and morphological data)",
        "Dipnoi: no dorsal fin (fused into a continuous median fin); Actinistia: two dorsal fins"
      ]
    }),

    K.plate('lobe', 'Lobed fins', {
      min: 1.5,
      head: { name: 'Sarcopterygii: Lobed fins', facts: 'one bone, then two' },
      panels: [
        M('f03fcf73ac164eaa8ec7b347c4f5bf11', SF('The 4 Fish-keteers: Lobe Finned Fish Forelimbs', 'Blackburn Lab'), { label: 'coelacanth · lungfish · _Sauripterus_ · _Tiktaalik_', short: 'Lobe-fin pectoral skeletons', aspect: 16 / 9 }),
        I('Molnar2018_Fig3_girdles-Neoceratodus-Acanthostega-Salamandra.jpg', 'Molnar et al. 2018', { label: 'lungfish · stem tetrapod · salamander', at: 2 })
      ],
      foot: [
        { text: 'One bone at the base' },
        { text: 'Muscles out on the fin', m: 'limb', at: 1 },
        { text: 'Humerus · radius + ulna', at: 2 }
      ],
      rows: [1, 1],
      notes: [
        "Sarcopterygian paired fin: one proximal element (humerus / femur) articulating with the girdle",
        [
          "Then two (radius + ulna / tibia + fibula) in tetrapodomorphs",
          "Lungfish: long central axis with side branches (archipterygium)"
        ],
        "Fin muscles extend onto the lobe as dorsal and ventral masses",
        "Molnar et al. 2018, Fig. 3: pectoral girdle and proximal bones in _Neoceratodus_, _Acanthostega_, _Salamandra_",
        [
          "Dermal girdle (cleithrum, clavicle, anocleithrum) large in fish; scapulocoracoid small",
          "Tetrapods: scapula and coracoid enlarge; cleithrum lost in crown amniotes"
        ],
        "Model: Blackburn Lab / oVert (Sketchfab): right pectoral fins of _Latimeria_ (CCC 94), _Neoceratodus_ (MCZ 157044), fossil _Sauripterus_ and _Tiktaalik_; elements coloured by homology (blue = humerus)"
      ]
    }),

    /* ============================================================ coelacanths */
    K.part('p-act', 'Actinistia'),

    K.plate('latimeria', 'Coelacanth', {
      min: 2,
      head: { name: 'Actinistia: _Latimeria_ (2 sp)', facts: 'large, deep ocean' },
      panels: [I('fig_coelacanth-reconstruction.jpg', '_Latimeria_ with a diver, to scale (a); fossil coelacanths (b, c)')],
      foot: [
        { text: 'Up to ~2 m' },
        { text: 'Deep: ~150–700 m', at: 1 },
        { text: 'Indian Ocean + Sulawesi', at: 2 }
      ],
      notes: [
        "Two living species",
        [
          "_Latimeria chalumnae_: western Indian Ocean (Comoros, South Africa, Mozambique, Tanzania, Madagascar)",
          "_L. menadoensis_: Sulawesi, Indonesia (described 1999); not only the Indian Ocean"
        ],
        "Up to ~2 m and ~90 kg",
        "Day: rocky caves and overhangs at ~150–250 m; night: drift deeper to feed",
        "Live-bearing: eggs retained and hatched internally; gestation estimated ~5 years (Mahé et al. 2021)",
        "Lifespan ~100 years (Mahé et al. 2021, scale growth rings)",
        "Hard to sample: range, species count and life history poorly known",
        "Figure: 2026 BIOL 440 slides (Lec08, slide 6); source not recorded"
      ]
    }),

    K.plate('discovery', 'Supposed to be dead', {
      min: 2,
      head: { name: 'Coelacanth', facts: 'named for Marjorie Courtenay-Latimer' },
      panels: [I('ph_Courtenay-Latimer.jpg', 'Marjorie Courtenay-Latimer with the 1938 specimen')],
      foot: [
        { text: 'Fossils: Devonian → Cretaceous' },
        { text: 'Then nothing: "extinct"', at: 1 },
        { text: '1938: alive, off South Africa', at: 2 },
        { text: '"Hundred-quid fish"', at: 3 }
      ],
      side: true,
      notes: [
        "Fossil coelacanths: Devonian (~400 Ma) to the end of the Cretaceous; freshwater, shallow marine, reef and lake forms",
        "No fossils after the end-Cretaceous extinction → assumed extinct with the dinosaurs",
        "22 December 1938: trawler catch near the Chalumna River mouth, East London, South Africa",
        [
          "Marjorie Courtenay-Latimer: curator of the East London Museum",
          "Sent sketches to J. L. B. Smith (Rhodes University), who named it _Latimeria chalumnae_ (1939)",
          "Soft tissue lost before Smith saw it"
        ],
        "Smith's £100 reward for a second specimen, leaflets across the western Indian Ocean",
        [
          "Second specimen: Comoros, 1952",
          "Comorian fishers already caught it on hook and line"
        ],
        "Photo: 2026 BIOL 440 slides (Lec08, slide 5); source not recorded"
      ]
    }),

    K.plate('deep', 'Why no fossils', {
      min: 2,
      head: { name: 'The deep sea is terrible for fossils' },
      panels: [I('fig_coelacanth-xray.jpg', 'Coelacanth, radiograph')],
      foot: [
        { text: 'Best: shallow marine' },
        { text: 'Then: lowlands · lakes · floodplains', at: 1 },
        { text: 'Worst: the deep sea', at: 2 },
        { text: 'Deep-sea lineage kept on trucking', at: 3 }
      ],
      side: true,
      notes: [
        "Preservation potential by setting",
        [
          "Shallow marine: best",
          "Terrestrial lowlands: floodplain and lake deposits",
          "Terrestrial uplands: poor",
          "Deep sea: worst; little sediment, few deposits exposed on land"
        ],
        "Bogs: good for recent history (low pH); little sediment over deep time",
        "Coelacanths: shallow-water and freshwater lineages went extinct; the deep-sea lineage survived with no fossil record",
        "\"Living fossil\": the body plan changed little; the genome and other traits have not stood still",
        "Radiograph: 2026 BIOL 440 slides (Lec08, slide 6); source not recorded"
      ]
    }),

    K.plate('traits', 'Coelacanth body', {
      min: 2,
      head: { name: 'Actinistia', facts: 'living and fossil look the same' },
      panels: [
        I('ph_Latimeria-diver.jpg', '_Latimeria chalumnae_', { label: 'living' }),
        M('e2a1ce1bce3e45e0b038c60a62f4d397', SF('Coelacanth', 'DOMMY0404', 'CC BY 4.0'), { label: 'model', short: '_Latimeria_', at: 1, aspect: 2 })
      ],
      foot: [
        { text: 'Two dorsal fins!' },
        { text: 'Three-lobed tail!', at: 1 },
        { text: 'Huge notochord!', at: 2 },
        { text: 'Lobed pectoral, pelvic, 2nd dorsal + anal fins', at: 3 }
      ],
      notes: [
        "Any of these: diagnostic for a coelacanth, living or fossil",
        "Two dorsal fins: first supported by rays only; second on a fleshy lobe",
        [
          "Lungfish: dorsal fin lost into a continuous median fin"
        ],
        "Three-lobed (diphycercal) tail: notochord runs to the tip, with a small middle lobe between upper and lower lobes",
        "Notochord: fluid-filled, pressurized tube, ~4 cm wide in a 1.5 m adult; persists for life",
        [
          "No vertebral centra; only neural and haemal arches on the notochord",
          "\"Like a baseball bat\" the same thickness along its length"
        ],
        "Lobed fins: pectoral, pelvic, second dorsal, anal; move in alternation like tetrapod limbs (diagonal pairs)",
        "Rostral organ in the snout: electroreception",
        "Model: DOMMY0404 (Sketchfab), CC BY 4.0"
      ]
    }),

    K.plate('lung', 'Coelacanth lung', {
      min: 2.5,
      head: { name: 'Actinistia: vestigial lung', facts: 'never sees the surface' },
      panels: [
        I('fig_Latimeria-lung.jpg', 'Cupello et al. 2015 · CC BY 4.0'),
        I('Fritzsch2023_Fig5_Mawsonia-vs-Latimeria-lung.jpg', 'Fritzsch et al. 2023', { at: 2 })
      ],
      foot: [
        { text: 'Lung = tiny nubbin off the gut' },
        { text: 'Fatty organ fills the space', at: 1 },
        { text: 'Fossil coelacanths: big, bony lung', at: 2 }
      ],
      notes: [
        "Lungs: ancestral for Osteichthyes (ventral outgrowth of the gut)",
        [
          "Actinopterygians: dorsal swim bladder in most",
          "Sarcopterygians: ventral lungs"
        ],
        "Deep water: no access to air at the surface → lung reduced",
        "Cupello et al. 2015 (_Nat. Commun._ 6:8222), Fig. 1",
        [
          "Red: vestigial lung; yellow: oesophagus and stomach; blue: fatty organ",
          "Lung present in embryos; grows more slowly than the body → proportionally tiny in adults",
          "Small hard plates in the lung wall: remnant of the calcified lung of fossil coelacanths"
        ],
        "Fritzsch et al. 2023, Fig. 5: large, calcified lung in fossil coelacanths (_Axelrodichthys_, _Mawsonia_) vs. the reduced lung of _Latimeria_",
        "Fatty organ: lipid-filled; buoyancy"
      ]
    }),

    K.plate('ij', 'Intracranial joint', {
      tier: 2, min: 1.5,
      head: { name: 'Actinistia: Intracranial joint' },
      panels: [I('Fritzsch2023_Fig9_Latimeria-intracranial-joint.jpg', 'Fritzsch et al. 2023')],
      foot: [
        { text: 'Braincase hinged in two' },
        { text: 'Basicranial muscle', at: 1 },
        { text: 'Tiny brain in a big braincase', at: 2 }
      ],
      side: true,
      notes: [
        "Intracranial joint: braincase in front and back halves, hinged; found in early sarcopterygians, lost in lungfish and tetrapods",
        "Basicranial muscle: spans the joint ventrally; lifts the front of the skull in the strike",
        "Fritzsch et al. 2023, Fig. 9: brain (A, B), joint (IJ), notochord and basicranial muscle (C, D)",
        [
          "Adult brain fills ~1% of the braincase",
          "Notochord runs forward to the braincase"
        ]
      ]
    }),

    K.plate('fin-muscles', 'Fin muscles', {
      tier: 2, min: 1.5,
      head: { name: 'Pectoral fin muscles', facts: 'coelacanth · lungfish · salamander' },
      panels: [
        I('fig_fin-muscles-Diogo2016.jpg', 'Diogo et al. 2016'),
        M('34c51772ad3046749a1fa6f2761bd39a', SF('Coelacanth pectoral fin (CCC 94)', 'Blackburn Lab'), { label: 'coelacanth fin', short: 'Coelacanth pectoral fin', at: 1 })
      ],
      foot: [{ text: 'Dorsal mass → extensors', m: 'limb' }, { text: 'Ventral mass → flexors', m: 'limb' }],
      notes: [
        "Diogo et al. 2016, as reproduced in Molnar et al. 2018 Fig. 5",
        [
          "A, B: _Latimeria_ dorsal and ventral; many small pronators and supinators along the fin",
          "C, D: _Neoceratodus_; single dorsal and ventral segmented masses",
          "E, F: _Ambystoma_ forelimb"
        ],
        "Shared plan: dorsal (abductor) and ventral (adductor) masses",
        "Model: _Latimeria_ pectoral fin CCC 94, Blackburn Lab (Sketchfab)"
      ]
    }),

    K.tips('biggest', 'The biggest were never all alive at once', {
      tier: 2, min: 1.5,
      lines: [
        'Coelacanths: biggest in the Cretaceous',
        'Diapsids: titanosaurs, Cretaceous',
        'Snakes: _Titanoboa_, Paleocene',
        'Vertebrates: the blue whale, now'
      ],
      notes: [
        "Each clade's largest member lived at a different time",
        "Recency bias: the past is lumped together, so everything seems bigger then",
        "Largest coelacanths: Mawsoniidae (_Mawsonia_, Cretaceous, est. >5 m), Mesozoic rather than Devonian",
        "_Titanoboa_: Paleocene (~58 Ma), Colombia; not Eocene",
        "Blue whale: largest vertebrate known"
      ]
    }),

    /* ============================================================ review */
    K.clues('pairs', 'Smallest clade?', {
      min: 1.5,
      rows: [
        { c: ['coelacanth + human'], a: 'Sarcopterygii' },
        { c: ['coelacanth + perch'], a: 'Osteichthyes' },
        { c: ['coelacanth + shark'], a: 'Gnathostomata' },
        { c: ['lungfish + frog'], a: 'Dipnoi + Tetrapoda' }
      ],
      notes: [
        "Smallest clade = the most recent common ancestor of the pair",
        "Coelacanths are not closer to lungfish than to tetrapods"
      ]
    }),

    K.clues('giveaway', 'Key traits for identification', {
      min: 2,
      rows: [
        { c: ['Lobed fins', 'One bone at the base of the fin'], a: 'Sarcopterygii' },
        { c: ['Two dorsal fins', 'Three-lobed tail', 'Huge notochord'], a: 'Actinistia' },
        { c: ['Deep ocean', 'Vestigial lung + fatty organ'], a: '_Latimeria_', more: true },
        { c: ['Tooth plates', 'No dorsal fin'], a: 'Dipnoi' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '8 tips · 7 nodes' },
      panels: [],
      foot: ['perch', 'lungfish', 'shark', 'human', 'coelacanth', 'lamprey', 'frog', 'gar'].map((text) => ({ text })),
      notes: ["8 tips · 7 nodes", "Answer on the next slide"]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Gnathostomata'] }, { hi: ['Osteichthyes'] }, { hi: ['Sarcopterygii'] }],
      notes: [
        "lamprey outside Gnathostomata",
        "shark: Chondrichthyes, sister to Osteichthyes",
        "gar + perch: Actinopterygii",
        "coelacanth, then lungfish + (frog + human)"
      ]
    }),

    K.models('models', '3D models', { notes: ["All 3D models in the deck, live (Sketchfab; needs the network)"] })
  ];

  window.DECK = { title: 'Actinistia', session: 50, minutes: 20, segments };
})();
