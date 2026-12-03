/* Lecture 2 of 5: Amniota, then Testudines, Crocodylia, Sphenodon. One class (~50 min) at level 1.
 * From lectures/outlines/L2_Turtles_Crocodylians_Sphenodon.md, the BIO 440 turtle, Sphenodon/croc and
 * Permian-amniote lectures, the 2018–2022 exams and 2026 pretest (as a guide to the core ideas), and lec25.
 * Level 1 is the core: the egg membranes and other amniote traits, what temporal fenestrae
 * are for and who has them, the shell and where it came from, breathing in a box and with a liver,
 * the crocodylian heart, Sphenodon's skull and teeth, smallest-clade pairs, and the tree.
 * Level 2 keeps the rest.
 * Wording: slide text follows the 440 PowerPoints (capitalized fragments, "!" on the diagnostic features,
 * "Clade: Subclade (~N sp)"); notes follow the 365 and 440 comparative transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab · ${lic || 'CC BY 4.0'}`;
  const SHORTEN = '*red* = shortening';

  const AMNIOTA = `
Tetrapoda
  Lissamphibia | frogs, salamanders, caecilians
  Amniota
    Synapsida | mammals, _Dimetrodon_
    Diapsida | reptiles, birds
      Lepidosauria
        _Sphenodon_
        Squamata
      Archelosauria
        Testudines
        Archosauria
          Crocodylia
          Aves`;

  const TESTUDINES = `
Testudines
  Pleurodira | side-necked · matamata
  Cryptodira | hidden-necked
    Trionychia | softshells, pig-nose
    Durocryptodira
      Testudinoidea | tortoises, box & river turtles
      Americhelydia | snappers, mud & musk, sea turtles`;
  const turtle = (hi) => ({ src: TESTUDINES, hi });

  const CROCODYLIA = `
Crocodylia
  Alligatoridae
    _Alligator_
    caimans
  Longirostres
    Crocodylidae
      _Crocodylus_
      _Osteolaemus_
      _Mecistops_
    Gavialidae
      _Gavialis_
      _Tomistoma_`;

  const PRACTICE = `
Diapsida
  Lepidosauria
    tuatara
    iguana
  Archelosauria
    Testudines
      matamata
      Cryptodira
        softshell
        .
          box turtle
          .
            snapping turtle
            sea turtle
    Archosauria
      Crocodylia
        alligator
        Longirostres
          gharial
          Nile crocodile
      pigeon`;

  const segments = [
    K.cover('Diapsida', {
      sub: 'amniotes · turtles · crocodylians · tuatara',
      pic: 'img/ph_Sphenodon.jpg', cap: '_Sphenodon punctatus_, the tuatara · wild_wind · iNaturalist · CC BY',
      notes: [
        "Sections: Amniota · Testudines · Crocodylia · _Sphenodon_",
        "Level 1 ≈ 50 min",
        [
          "Amniota ~13 · Testudines ~15 · Crocodylia ~11 · _Sphenodon_ ~6 · review ~6"
        ],
        "Each living group: the remnant of a large Mesozoic radiation",
        [
          "Testudines: trunk (shell, ventilation)",
          "Crocodylia: heart and lungs",
          "_Sphenodon_: skull and teeth"
        ]
      ]
    }),

    K.sort('hook', 'Amniote skulls', {
      min: 3,
      groups: [
        { key: 'ana', label: 'Anapsid: no openings', short: 'no openings', color: '#8c6d4f' },
        { key: 'syn', label: 'Synapsid: one opening', short: 'one opening', color: '#2f6fd0' },
        { key: 'di', label: 'Diapsid: two openings', short: 'two openings', color: '#23945a' },
        { key: 'mod', label: 'Diapsid: bars lost', short: 'bars lost', color: '#9b4fb8' }
      ],
      items: [
        Object.assign(I('sk_Dimetrodon.jpg'), { name: '_Dimetrodon_', group: 'syn' }),
        Object.assign(I('sk_Caenolestes.jpg'), { name: '_Caenolestes_', gloss: '(shrew opossum)', group: 'syn' }),
        Object.assign(I('sk_Elginia.jpg'), { name: '_Elginia_', gloss: '(pareiasaur)', group: 'ana' }),
        Object.assign(I('sk_Sphenodon.jpg'), { name: '_Sphenodon_', gloss: '(tuatara)', group: 'di' }),
        Object.assign(I('sk_Chamaeleo.jpg'), { name: '_Chamaeleo_', gloss: '(chameleon)', group: 'mod' }),
        Object.assign(I('sk_Testudo.jpg'), { name: '_Testudo_', gloss: '(tortoise)', group: 'ana' }),
        Object.assign(I('sk_Euparkeria.jpg'), { name: '_Euparkeria_', group: 'di' }),
        Object.assign(I('sk_Corvus.jpg'), { name: '_Corvus_', gloss: '(raven)', group: 'mod' })
      ],
      mix: [3, 1, 5, 7, 0, 6, 2, 4],
      tree: { n: 'Amniota', c: [
        { n: 'Synapsida', c: [0, 1] },
        { c: [2, { n: 'Diapsida', c: [
          { n: 'Lepidosauria', c: [3, 4] },
          { n: 'Archelosauria', c: [5, { n: 'Archosauria', c: [6, 7] }] }
        ] }] }
      ] },
      notes: [
        "Sorted by temporal openings: anapsid (none), synapsid (one, lower), diapsid (two), diapsid with bars lost",
        "On the tree: openings do not sort skulls into clades",
        [
          "Turtles: no openings, but nested in Diapsida (closed secondarily)",
          "Squamates: lower bar lost; birds: postorbital bar reduced, openings merged with the orbit",
          "Mammals: opening merged with the orbit; zygomatic arch = its lower border",
          "Pareiasaurs (_Elginia_): parareptiles; no openings"
        ],
        "Turtles sister to archosaurs (Archelosauria; molecular data)",
        "Temporal openings outside amniotes: salamandrids (frontosquamosal arch, Caudata)",
        "Skulls: _Dimetrodon_, _Elginia_, _Euparkeria_: Abel 1919 · _Testudo_, _Chamaeleo_, _Caenolestes_: Encyclopaedia Britannica 1911 · all public domain",
        "_Sphenodon_: Lizardperson, Wikimedia Commons, CC BY-SA 3.0 · _Corvus_: Eric Polk, Wikimedia Commons, CC BY-SA 4.0 (both mirrored)"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Diapsida',
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Diapsida'] }],
      notes: [
        "Amniota: sister to Lissamphibia within Tetrapoda",
        "Diapsida = Sauria (living taxa)"
      ]
    }),

    /* ============================================================ amniotes */
    K.part('p-amniota', 'Amniota'),

    K.tree('amniotes', 'Amniotes: The Largest Tetrapod Radiation', {
      min: 2, src: AMNIOTA, subs: true,
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Synapsida', 'Diapsida'] }, { hi: ['Testudines', 'Crocodylia', 'Sphenodon'] }],
      marks: [
        { on: 'Amniota', text: 'Amniote embryo sacs', at: 1 },
        { on: 'Synapsida', text: 'One temporal fenestra', at: 2 },
        { on: 'Diapsida', text: 'Two temporal fenestrae', at: 2 }
      ],
      notes: [
        "Living amniotes: two clades",
        [
          "Synapsida: mammals + fossil stem (_Dimetrodon_, a Permian \"pelycosaur\"; not a dinosaur)",
          "Diapsida: lepidosaurs, turtles, crocodylians, birds"
        ],
        "Diapsida",
        [
          "Lepidosauria = _Sphenodon_ + Squamata",
          "Archelosauria = Testudines + Archosauria (Crocodylia + Aves)"
        ],
        "Turtle position",
        [
          "Sister to Archosauria: best supported (molecular data)",
          "Sister to Lepidosauria: older alternative, still defended by some"
        ],
        "Smallest clades",
        [
          "kangaroo + crocodile = Amniota",
          "crocodile + _Dimetrodon_ = Amniota",
          "_Sphenodon_ + eagle = Diapsida",
          "frog + turtle = Tetrapoda"
        ]
      ]
    }),

    K.plate('egg', 'Amniote egg', {
      min: 2.5,
      head: { name: 'Amniote Egg', facts: 'Chorion · Amnion · Allantois' },
      panels: [I('fig_amniote-egg.jpg', 'Chicken egg, day 9 · KDS4444 · Wikimedia Commons · CC BY-SA 4.0')],
      foot: [
        { text: 'Internal fertilization + Embryo derived membranes' },
        { text: 'Amnion: surrounds the embryo', at: 1 },
        { text: 'Allantois: fills with waste', at: 2 },
        { text: 'Chorion: Surrounds everything', at: 3 }
      ],
      side: true,
      notes: [
        "All vertebrate eggs: embryo + yolk (vitellus) in a yolk sac",
        "Amniote eggs add three extraembryonic membranes",
        [
          "Made by the embryo after gastrulation; absent from the egg when laid"
        ],
        "Amnion: fluid-filled sac around the embryo only; names Amniota",
        "Allantois: outgrowth of the hindgut",
        [
          "Stores nitrogenous waste (uric acid in most reptiles and birds)",
          "Vascularized; fuses with chorion as the chorioallantois (gas exchange)"
        ],
        "Chorion: outermost membrane; encloses embryo, yolk sac, allantois; lies under the shell",
        [
          "Gas exchange; limits water loss",
          "Therians: chorion + allantois contribute to the placenta"
        ],
        "Shell and albumen added in the oviduct before laying → internal fertilization in all amniotes",
        "Egg develops on land; no aquatic larva",
        "Terrestrial eggs without these membranes: plethodontid salamanders, some frogs",
        "Figure: chicken egg, day 9 · KDS4444 · Wikimedia Commons · CC BY-SA 4.0"
      ]
    }),

    K.plate('egg-layers', 'Egg membranes', {
      min: 1.5,
      head: { name: 'Amniote Egg', facts: 'Membranes from two sheets of tissue' },
      panels: [I('fig_amnion-layers.jpg', 'Neal & Rand 1936 · public domain')],
      foot: [
        { text: 'Somatopleure (ectoderm + mesoderm): amnion + chorion', at: 1 },
        { text: 'Splanchnopleure (endoderm + mesoderm): yolk sac + allantois', at: 2 },
        { text: 'Amniotic folds meet over the embryo', at: 3 }
      ],
      side: true,
      notes: [
        "Lateral plate mesoderm splits into two layers; the extraembryonic coelom lies between them",
        [
          "Somatic mesoderm + ectoderm = somatopleure",
          "Splanchnic mesoderm + endoderm = splanchnopleure"
        ],
        "Somatopleure → amnion and chorion (serosa)",
        [
          "Amniotic folds (head, tail, lateral) rise over the embryo and fuse above it",
          "Inner layer of each fold: amnion; outer layer: chorion",
          "Ectoderm faces the amniotic cavity; ectoderm of the chorion faces the shell"
        ],
        "Splanchnopleure → yolk sac and allantois",
        [
          "Yolk sac: spreads over the yolk; vitelline blood vessels",
          "Allantois: outgrowth of the hindgut into the extraembryonic coelom"
        ],
        "Allantois meets the chorion: splanchnic + somatic mesoderm fuse as the chorioallantois",
        [
          "Vascularized by allantoic vessels; gas exchange under the shell",
          "Therians: chorioallantoic placenta (panel B: \"foetal placenta\")"
        ],
        "A: cross section, folds rising; B: longitudinal section, amnion closed, allantois grown",
        "Figure: Neal & Rand 1936, _Comparative Anatomy_, Fig. 84 · Wikimedia Commons · public domain"
      ]
    }),

    K.plate('egg-folds', 'Membrane folding', {
      min: 1,
      head: { name: 'Amniote Egg', facts: 'Folding in sequence' },
      panels: [I('fig_amnion-folds.jpg', 'Prentiss 1915, after Gegenbaur · public domain')],
      foot: [
        { text: 'Af: amnion folds' },
        { text: 'Am: amniotic cavity', at: 1 },
        { text: 'Al: allantois', at: 2 },
        { text: 'Ds: yolk sac', at: 3 }
      ],
      side: true,
      notes: [
        "A: amnion folds rise; allantois a small bud from the hindgut",
        "B: folds fused above the embryo; amnion closed",
        "C: allantois enlarges into the extraembryonic coelom",
        "D: allantois fills the space under the chorion; yolk sac shrinks",
        "Lines: ectoderm, mesoderm, endoderm drawn differently (heavy, light, dotted in the original legend)",
        "Figure: Prentiss 1915, _A Laboratory Manual and Text-book of Embryology_, Fig. 67 (after Gegenbaur) · Wikimedia Commons · public domain"
      ]
    }),

    K.grid('amniote-traits', 'Amniotes', {
      min: 2, reveal: 'row',
      head: ['', 'Amniotes', 'Lissamphibians'],
      rows: [
        ['Eggs', 'Amniote embryo sacs', 'No sacs: must stay wet'],
        ['Fertilization', 'Internal', 'Mostly external'],
        ['Skin', 'Keratin in skin', 'Thin: cutaneous respiration'],
        ['Digits', 'Claws', 'No claws'],
        ['Breathing', 'Ribs used to breathe (costal)', 'Buccal pump'],
        ['Kidneys', 'Metanephric', 'Mesonephric (opisthonephric)']
      ],
      notes: [
        "Keratinized (cornified) epidermis: keratin + keratin-associated proteins; reduces water loss",
        [
          "Salamandrids: thickened keratin layer, not fully cornified"
        ],
        "Claws: keratin sheath on the terminal phalanx",
        "Costal aspiration: trunk muscles expand the rib cage; air drawn in",
        [
          "Lissamphibians: buccal pump (floor of the mouth)"
        ],
        "Metanephric kidney + ureter in adults; lissamphibians: opisthonephros",
        "Internal fertilization: all amniotes; also caecilians, most salamanders (spermatophore), a few frogs",
        "No larval stage"
      ]
    }),

    K.plate('fenestrae', 'Temporal fenestrae', {
      min: 2,
      head: { name: 'Amniotes: Temporal Opening', facts: 'Holes in the head for bigger jaw muscles' },
      panels: [I('WerneburgPreuschoft2024_Fig18_temporal-openings-on-amniote-tree.jpg', 'Werneburg & Preuschoft 2024')],
      foot: [
        { text: 'Holes for the adductor mandibulae', m: 'a1' },
        { text: 'Synapsids: one hole · Diapsids: two', at: 1 },
        { text: 'Turtles: closed back up (secondarily)', at: 2 },
        { text: 'Some amphibians figure out this trick too', at: 3 }
      ],
      side: true,
      notes: [
        "Function: space and attachment for the jaw adductors",
        [
          "Adductor mandibulae: arch 1, CN V3"
        ],
        "Werneburg & Preuschoft 2024: bone persists along bite stress paths; unloaded areas open",
        [
          "Strong anterior bite → lower (infratemporal) bar",
          "Strong posterior bite → upper (supratemporal) arcade",
          "Both → two fenestrae"
        ],
        "Homology is in the bounding bones, not the openings",
        "Synapsida: one lower opening; mammalian zygomatic arch = its lower border",
        "Diapsida: upper fenestra (postorbital–squamosal bar) + lower fenestra (jugal–quadratojugal bar)",
        "Turtles: fenestrae closed; skull roof emarginated from behind; linked to neck retraction (Fig. 18 i, k)",
        "Independent origins: synapsids, diapsids, salamandrids; horned frogs (ceratophryids) reported, unverified",
        "Fig. 18 (top to bottom): early tetrapods closed (a–c); synapsids (d, e); reptiles (f–l) to the two-opening skull (l)"
      ]
    }),

    K.plate('fenestrae2', 'Temporal fenestra origins', {
      min: 2,
      head: { name: 'Anterior vs. posterior bite' },
      panels: [
        I('WerneburgPreuschoft2024_Fig5_anterior-vs-posterior-bite-arcades.jpg', 'Werneburg & Preuschoft 2024'),
        I('WerneburgPreuschoft2024_Fig14_force-inputs-summary.jpg', 'Werneburg & Preuschoft 2024', { at: 2 })
      ],
      foot: [{ text: 'Biting at the front of the jaw: a lower bar takes the load' }, { text: 'Biting at the back: an upper arch takes it', at: 1 }, { text: 'Bite both ways and you get two openings', at: 2 }],
      side: true,
      notes: [
        "Fig. 5: anterior vs. posterior bite and the bars each produces",
        "Fig. 14: summary of force inputs on the temporal region",
        "Accounts for secondary closure in turtles and the re-formed lower bar in _Sphenodon_"
      ]
    }),

    /* ============================================================ turtles */
    K.part('p-turtles', 'Testudines'),

    K.tree('turtle-tree', 'Testudines (~360 sp)', {
      min: 1.5, src: TESTUDINES, subs: true,
      steps: [{}, { hi: ['Pleurodira'] }, { hi: ['Cryptodira'] }],
      marks: [{ on: 'Pleurodira', text: 'Neck: lateral flexion', at: 1 }, { on: 'Cryptodira', text: 'Neck: dorsoventral flexion', at: 2 }],
      notes: [
        "~360 living species (<400)",
        "Diversity centers: southeastern US; Southeast Asia (Indochina)",
        [
          "Low diversity where it freezes"
        ],
        "Pleurodira (side-necked): South America, Africa, Australia",
        [
          "Chelidae (_Chelus_, _Chelodina_), Podocnemididae, Pelomedusidae"
        ],
        "Cryptodira (hidden-necked): worldwide",
        [
          "Trionychia: Trionychidae (softshells) + Carettochelyidae (pig-nosed turtle); sister to other cryptodires",
          "Testudinoidea: tortoises, box, pond and river turtles",
          "Americhelydia: Chelydridae (snappers), Kinosternidae (mud, musk), Chelonioidea (sea turtles, incl. _Dermochelys_)"
        ]
      ]
    }),

    K.plate('turtle-div', 'Turtle diversity', {
      min: 1.5,
      head: { name: 'Testudines', facts: '~360 species' },
      panels: [
        I('ph_Chelodina.jpg', '_Chelodina_ · Dominic Williams · iNaturalist · CC BY', { label: 'Chelidae: snake-necked turtle' }),
        I('ph_Podocnemis.jpg', '_Podocnemis unifilis_ · kattenkwaad · iNaturalist · CC BY-NC', { label: 'Podocnemididae: river turtle' }),
        I('ph_Apalone.jpg', '_Apalone spinifera_ · salamanderdance · iNaturalist · CC BY-NC', { label: 'Trionychidae: softshell', at: 1 }),
        I('ph_Terrapene.jpg', '_Terrapene carolina_ · richard864 · iNaturalist · CC BY-NC', { label: 'Emydidae: box turtle', at: 2 }),
        I('ph_Aldabrachelys.jpg', '_Aldabrachelys gigantea_ · Rafi Amar · iNaturalist · CC BY-NC', { label: 'Testudinidae: tortoise', at: 2 }),
        I('ph_Chelonia.jpg', '_Chelonia mydas_ · mtsct · iNaturalist · CC BY-NC', { label: 'Cheloniidae: sea turtle', at: 3 })
      ],
      foot: [
        { text: 'Pleurodira: ~95 sp' },
        { text: 'Trionychia: ~35 sp', at: 1 },
        { text: 'Testudinoidea: ~190 sp', at: 2 },
        { text: 'Americhelydia: ~45 sp', at: 3 }
      ],
      notes: [
        "~360 species (Turtle Taxonomy Working Group checklist)",
        "Pleurodira ~95: Chelidae ~60 (S America, Australia), Pelomedusidae ~27 (Africa), Podocnemididae 8",
        "Cryptodira ~265",
        [
          "Trionychia ~35: Trionychidae (softshells) + _Carettochelys_ (pig-nosed turtle)",
          "Testudinoidea ~190: Geoemydidae ~70, Testudinidae (tortoises) ~65, Emydidae (pond and box turtles) ~55, _Platysternon_ 1",
          "Americhelydia ~45: Kinosternidae (mud, musk) ~30, Chelydridae (snappers) 5, sea turtles 7 (6 cheloniids + _Dermochelys_), _Dermatemys_ 1"
        ],
        "Size range: _Dermochelys_ >500 kg; speckled padloper (_Chersobius signatus_) ~10 cm"
      ]
    }),

    K.plate('shell', 'The shell', {
      min: 2.5, mini: turtle('Testudines'),
      head: { name: 'Shell!', facts: 'ribs + vertebrae + osteoderms' },
      panels: [
        M('0b0d55197757487f80176ff8a312d537', SF('Esqueleto Trachemys scripta elegans', 'Museo [UV] Historia Natural'), { label: '_Trachemys_ skeleton', short: '_Trachemys_ skeleton', aspect: 16 / 10 }),
        M('064bb3110a5d4eae83419eeb7a3a311d', '_Chelydra serpentina_ MSB:Herp:73436 · Biodiversity · Sketchfab', { label: '_Chelydra_: bones colored', short: '_Chelydra_ skeleton', at: 2, aspect: 16 / 10 })
      ],
      foot: [
        { text: 'Carapace: ribs + vertebrae + osteoderms' },
        { text: "Scutes don't line up with the bones underneath", at: 1 },
        { text: 'Plastron: gastralia + clavicles + interclavicle', at: 2 },
        { text: 'Scapula sits deep to ribs', at: 3 },
        { text: 'No intercostals: ribs can\'t move', m: 'hypax', at: 4 }
      ],
      notes: [
        "Osteoderms: dermal bone in the skin; evolved many times (crocodylians, armadillos, ankylosaurs, some lizards)",
        "Carapace",
        [
          "Broadened dorsal ribs fused to each other",
          "Ribs fused to the vertebrae via neural plates",
          "Peripheral dermal plates around the margin",
          "Trunk vertebrae elongate"
        ],
        "Scutes: keratin; scute seams offset from bone sutures",
        "Plastron",
        [
          "Gastralia, fused to each other and to the carapace",
          "Clavicles → epiplastra; interclavicle → entoplastron"
        ],
        "Diapsid pectoral girdle: clavicle, interclavicle, scapula, coracoid",
        "Scapula inside the rib cage: embryonic ribs grow laterally into the carapacial ridge, over the scapula (Nagashima et al. 2009)",
        "No intercostal muscles; ribs immobile; trunk cannot flex"
      ]
    }),

    K.plate('origin', 'Turtle shell origins', {
      min: 2.5, mini: turtle('Testudines'),
      head: { name: 'Stem turtles', facts: 'Permian – Triassic' },
      panels: [I('Lyson2014_Fig7_turtle-trunk-rigidity-scenario.jpg', 'Lyson et al. 2014')],
      foot: [
        { text: '_Eunotosaurus_ 260 Ma: broad ribs, no intercostals', m: 'hypax', at: 1 },
        { text: '_Odontochelys_ 220 Ma: plastron, still has teeth', at: 2 },
        { text: '_Proganochelys_ 210 Ma: full shell, no teeth', at: 3 },
        { text: 'The trunk stiffened first, maybe for digging', at: 4 }
      ],
      side: true,
      notes: [
        "Lyson et al. 2014, Fig. 7: increasing trunk rigidity along the turtle stem",
        "Basal amniote: ~18 dorsal vertebrae and ribs; costal ventilation",
        "_Eunotosaurus africanus_: ~260 Ma, Middle Permian, South Africa",
        [
          "9 dorsal ribs, broad, T-shaped, overlapping",
          "No intercostals: no Sharpey's fibers on cranial rib margins",
          "Transversus abdominis sling present",
          "Large claws, robust forelimb, large olecranon: fossorial"
        ],
        "_Odontochelys semitestacea_: ~220 Ma, China; complete plastron, no complete carapace, marginal teeth",
        "_Proganochelys quenstedti_: ~210 Ma, Germany; complete shell, toothless",
        "Abdominal ventilation and a rigid trunk precede the shell by ~50 Myr",
        "Division of function",
        [
          "Basal amniote: ribs + hypaxials = torsional control + ventilation",
          "Turtles: shell = torsional control; hypaxial sling = ventilation"
        ],
        "Stem-turtle character set: ~250 Ma, broad overlapping ribs, wide claws, olecranon, dermal plates, teeth not in sockets, diapsid skull features, no temporal fenestrae"
      ]
    }),

    K.plate('eunotosaurus', '_Eunotosaurus_', {
      min: 1.5,
      head: { name: '_Eunotosaurus_', facts: 'Middle Permian, ~260 Ma' },
      panels: [I('Lyson2014_Fig3_Eunotosaurus-T-ribs.jpg', 'Lyson et al. 2014')],
      foot: [{ text: '9 T-shaped ribs' }, { text: 'No intercostals', m: 'hypax', at: 1 }],
      side: true,
      notes: [
        "Lyson et al. 2014, Fig. 3: _Eunotosaurus_ trunk",
        "9 broad T-shaped dorsal ribs",
        "No Sharpey's fibers on cranial rib edges → no intercostals"
      ]
    }),

    K.plate('breathe', 'Breathing in a box', {
      min: 2.5,
      head: { name: 'Breathing in a box' },
      panels: [
        I('turtle-breathing-rest.svg', '', { swap: [{ src: 'turtle-breathing-out.svg', at: 1 }, { src: 'turtle-breathing-in.svg', at: 2 }, { src: 'turtle-breathing-pulm.svg', at: 3 }] })
      ],
      foot: [
        { text: 'Breathing out: the transversus squeezes the organs against the lungs', m: 'hypax', at: 1 },
        { text: 'Breathing in: the oblique pulls the flank outward', m: 'hypax', at: 2 },
        { text: 'Breathing in: the serratus swings the shoulder girdle out', m: 'limb', at: 2 },
        { text: 'The pulmonalis also wraps the lungs; its job is unclear', at: 3 }
      ],
      notes: [
        "Ribs fused into the carapace: no costal aspiration",
        "Mobile body wall: limb-pocket soft tissue; pectoral girdle inside the shell",
        "Expiration: transversus abdominis + transversus thoracis",
        [
          "Sling compresses the viscera against the lungs"
        ],
        "Inspiration: obliquus abdominis + serratus",
        [
          "Obliquus pulls the posterior flank outward",
          "Serratus rotates the pectoral girdle anteriorly",
          "Viscera drop; lung volume increases"
        ],
        "Pulmonalis: sheet around the lung; function unresolved",
        "Hypaxials: spinal nerves",
        "Aquatic turtles: cloacal bursae for gas exchange",
        "Red = active muscle (after Lyson et al. 2014)"
      ]
    }),

    K.plate('breathe-ct', 'Ventilation muscles', {
      min: 1,
      head: { name: 'Turtle Lungs' },
      panels: [I('Lyson2014_Fig1_turtle-ventilation-muscles-CT.jpg', 'Lyson et al. 2014')],
      notes: [
        "Lyson et al. 2014, Fig. 1: contrast-stained CT",
        "Lungs blue; abdominal muscles pink"
      ]
    }),

    K.plate('diaphragmaticus', '"Diaphragmaticus"', {
      min: 1.5,
      head: { name: 'Turtle & _Sphenodon_ hypaxials' },
      panels: [I('Lyson2014_Fig2_turtle-vs-Sphenodon-hypaxials.jpg', 'Lyson et al. 2014')],
      foot: [{ text: 'The turtle "diaphragmaticus" is really the transversus', m: 'hypax' }],
      notes: [
        "Turtle \"diaphragmaticus\" = transversus thoracis",
        "Not homologous with the mammalian diaphragm or the crocodylian diaphragmaticus",
        "Lyson et al. 2014, Fig. 2: turtle vs. _Sphenodon_ deep hypaxials"
      ]
    }),

    K.plate('zhu', 'Shell reduction', {
      min: 2, mini: turtle('Americhelydia'),
      head: { name: 'Testudines: Cryptodira', facts: 'snapping turtles' },
      panels: [
        I('ph_Chelydra.jpg', '_Chelydra serpentina_ · Joey Santore · iNaturalist · CC BY', { label: 'snapper on land' }),
        I('Zhu2011_Fig1_Chelydra-vs-Trachemys-plastron.jpg', '_Chelydra_ vs. _Trachemys_ · Zhu 2011')
      ],
      foot: [{ text: 'Cross-shaped plastron' }, { text: 'Room for bigger limb muscles', m: 'limb', at: 1 }, { text: 'More erect stance', at: 2 }],
      notes: [
        "_Chelydra_: cruciform, reduced plastron (Zhu 2011)",
        "Space for hindlimb adductors, ambiens, pubotibialis, puboischiofemoralis",
        "More parasagittal (erect) stance",
        "Pectoralis subdivided; gains an abduction role",
        "Females travel >1 km overland to nest; high gene flow across land barriers",
        "Reduced plastron leaves the ventral body exposed"
      ]
    }),

    K.plate('accessory', 'Softshells', {
      min: 1.5, mini: turtle('Trionychia'),
      head: { name: 'Testudines: Cryptodira: Trionychids' },
      panels: [
        I('ph_Apalone.jpg', '_Apalone spinifera_ · salamanderdance · iNaturalist · CC BY-NC', { label: 'snorkel nose' }),
        M('da950fecaa77479984c0bb2e37aa9a7d', '_Apalone spinifera_ · Michigan Herpetology (UMMZ) · Sketchfab', { label: 'soft shell, bony disc', short: '_Apalone_ skeleton', aspect: 16 / 10 })
      ],
      foot: [{ text: 'Cloacal breathing!' }, { text: 'Urea excreted through the mouth', at: 1 }],
      notes: [
        "Cloacal bursae: paired vascular sacs off the cloaca; aquatic gas exchange",
        [
          "_Rheodytes leukops_ (Fitzroy River turtle): large fraction of O₂ uptake at rest (not \"nearly entirely\")"
        ],
        "_Pelodiscus sinensis_: urea excreted through the mouth (Ip et al. 2012; unverified)",
        "Snorkel snout: breathing with only the nostrils exposed",
        [
          "_Carettochelys_ (pig-nosed turtle): flippers; freshwater; New Guinea and northern Australia"
        ],
        "Crocodylians: main predators of adult turtles"
      ]
    }),

    K.plate('neck', 'Neck retraction', {
      min: 2,
      head: { name: 'Pleurodira vs. Cryptodira', facts: 'hiding the head' },
      panels: [
        I('turtle-neck-out.svg', '', { swap: [{ src: 'turtle-neck-crypto.svg', at: 1 }, { src: 'turtle-neck-both.svg', at: 2 }] })
      ],
      foot: [
        { text: 'Both have an akinetic (rigid) skull, braced in different ways', at: 3 },
        { text: 'The jaw muscle runs over a pulley on a different bone in each group', m: 'a1', at: 3 }
      ],
      notes: [
        "Cryptodira: dorsoventral flexion",
        [
          "Neck retracts straight back as an S in the vertical (sagittal) plane",
          "Head withdrawn facing forward",
          "Mechanism of spinal-cord protection unknown"
        ],
        "Pleurodira: lateral flexion",
        [
          "Neck folds sideways as an S in the horizontal plane",
          "Head tucked under the anterior carapace margin"
        ],
        "Stem turtles: lateral flexion, less extreme; neither crown condition is primitive",
        "Akinetic skull in both, braced differently",
        [
          "Cryptodira: epipterygoid (= mammalian alisphenoid) braces the braincase wall",
          "Pleurodira: descending flange of the parietal"
        ],
        "Jaw-adductor trochlea (pulley): otic region in cryptodires, pterygoid in pleurodires; not homologous"
      ]
    }),

    K.plate('neck-c8', 'Eighth cervical', {
      min: 1.5,
      head: { name: 'Cryptodira: eighth cervical', facts: 'the hinge at the base of the neck' },
      panels: [
        I('fig_Emys-neck.jpg', '_Emys_ skeleton · Triplett 1885 · public domain; vertebrae: _Platysternon_ · Böhmer & Werneburg 2017 · CC BY 4.0', { swap: [{ src: 'BohmerWerneburg2017_Fig2_cryptodire-cervical-vertebrae.jpg', at: 2 }] })
      ],
      foot: [
        { text: 'C8–T1 joint: neck base folds back ~180°', at: 1 },
        { text: 'Whole neck swings inside the shell', at: 1 },
        { text: 'Hinge joints between C6, C7, C8', at: 2 },
        { text: 'Pleurodira: C8–T1 joint barely changed', at: 3 }
      ],
      notes: [
        "Cryptodira: eighth cervical (C8) and its joint with the first thoracic (T1) heavily modified",
        [
          "C8 flexed ~180° relative to the ancestral condition when the neck is retracted",
          "The whole neck swings into the body in a vertical S"
        ],
        "_Emys_ skeleton: neck retracted; C8 meets T1 under the front of the carapace",
        "Böhmer & Werneburg 2017, Fig. 2 c–h (_Platysternon_, a cryptodire)",
        [
          "c–e: C7, doubled procoelous articulations front and back",
          "f: C6, doubled convex articulation",
          "g: C8, simple convex articulation; typical cryptodire posterior zygapophyses",
          "h: C7 of _Phrynops_ (pleurodire), simple procoelous, for contrast"
        ],
        "Doubled (saddle-like) central articulations act as hinges: flexion in one plane",
        "Pleurodira: C8–T1 joint little changed from stem turtles; the middle third of the neck carries the change",
        "Red dots: landmarks from the original study",
        "Figures: Triplett 1885 via Wikimedia Commons, public domain; Böhmer & Werneburg 2017, _Sci. Rep._ 7:8939, CC BY 4.0 (panels a–b cropped)"
      ]
    }),

    K.plate('neck2', 'Akinetic skulls', {
      min: 1.5,
      head: { name: 'Akinetic skulls on the turtle tree' },
      panels: [
        I('ph_Chelodina.jpg', '_Chelodina_ · Dominic Williams · iNaturalist · CC BY', { label: 'side-neck: tucks it sideways' }),
        I('WerneburgMaier2019_Fig2_akinesis-on-turtle-tree.jpg', 'Werneburg & Maier 2019', { at: 1 })
      ],
      notes: [
        "_Chelodina_ (snake-necked turtle, Chelidae): neck folded laterally",
        "Werneburg & Maier 2019, Fig. 2: akinesis mapped on the turtle tree",
        [
          "Arrow: larger quadrate and greater neck mobility, decreasing cranial kinesis"
        ]
      ]
    }),

    K.plate('matamata', 'Matamata', {
      min: 1.5, mini: turtle('Pleurodira'),
      head: { name: 'Testudines: Pleurodira', facts: '_Chelus_, the matamata' },
      panels: [
        I('ph_Chelus.jpg', '_Chelus fimbriata_ · Maël Dewynter · iNaturalist · CC BY-NC', { label: 'matamata' }),
        I('D03_matamata_suction.gif', '', { at: 1 })
      ],
      foot: [{ text: 'Mouth open in 20 ms', at: 1 }, { text: 'Suction feeding!', at: 1 }, { text: 'Huge hyoid, vestigial tongue', at: 2 }],
      notes: [
        "_Chelus fimbriata_: Amazon and Orinoco basins; ambush predator; leaf-like skin flaps",
        "Suction feeding (Lemell et al. 2002)",
        [
          "Stalk ~0.36 cm/s; head thrust ~178 cm/s",
          "Maximum gape ~20 ms; suction in the last ~10 ms",
          "Full gape cycle ~83 ms"
        ],
        "Hyoid apparatus forms the floor of the mouth; geniohyoid divided in two",
        "Tongue vestigial",
        "Contrast: _Macrochelys_ (alligator snapping turtle): jaw snap; lingual lure"
      ]
    }),

    K.plate('matamata2', 'Matamata hyoid', {
      min: 2, mini: turtle('Pleurodira'),
      head: { name: '_Chelus_ hyoid & strike' },
      panels: [
        I('Lemell2002_Fig2_matamata-skull-hyoid-CT.jpg', 'Lemell et al. 2002', { label: 'hyoid = floor of the mouth' }),
        I('Lemell2002_Fig5_matamata-strike-sequence.jpg', 'Lemell et al. 2002', { at: 1 })
      ],
      notes: [
        "Lemell et al. 2002, Fig. 2: skull and hyoid (CT)",
        "Lemell et al. 2002, Fig. 5: strike sequence",
        "Neck folded C3–C7"
      ]
    }),

    K.plate('life', 'Life history', {
      min: 1.5,
      head: { name: 'Turtle mating & aging' },
      panels: [I('ph_Aldabrachelys.jpg', '_Aldabrachelys gigantea_ · Rafi Amar · iNaturalist · CC BY-NC', { label: 'giant tortoise' })],
      foot: [{ text: 'One big phallus' }, { text: 'Temperature-dependent sex determination', at: 1 }, { text: 'Negligible senescence', at: 2 }],
      notes: [
        "Single phallus, stored in the cloaca",
        [
          "_Sphenodon_: none (cloacal apposition)",
          "Squamates: paired hemipenes"
        ],
        "Temperature-dependent sex determination: many turtles, all crocodylians, _Sphenodon_",
        "Negligible senescence in many turtles (da Silva et al. 2022; Reinke et al. 2022)",
        "Jonathan, _Aldabrachelys gigantea_, St Helena: ~190 years",
        "Civil War musket-ball snapping turtle: no source found",
        "\"Functionally immortal\": overstated"
      ]
    }),

    K.plate('leatherback', 'Leatherback', {
      min: 1, mini: turtle('Americhelydia'),
      head: { name: 'Testudines: Cryptodira: Chelonia', facts: '_Dermochelys_, leatherback' },
      panels: [
        I('ph_Dermochelys.jpg', '_Dermochelys coriacea_ · azure27014 · iNaturalist · CC BY-NC'),
        M('4974c93644a24da280fde68cba74a12d', SF('Model 95A - Adult Leatherback Sea Turtle', 'DigitalLife3D', 'CC BY-NC 4.0'), { short: 'Leatherback', aspect: 16 / 10 })
      ],
      foot: [{ text: 'Partially warm-blooded: humongous, so it holds its heat (gigantothermy)' }, { text: 'Rete mirabile in the flippers: countercurrent heat exchange' }, { text: 'Thick layer of blubber under the skin' }, { text: 'Shell reduced to small bones (ossicles) in leathery skin' }],
      notes: [
        "_Dermochelys coriacea_: largest living turtle (>500 kg)",
        "Gigantothermy: large mass, low surface-to-volume ratio",
        "Countercurrent retia in the flippers",
        "Insulating fat",
        "Carapace: small ossicles in leathery skin",
        "Ranges into cold high-latitude water"
      ]
    }),

    /* ============================================================ crocodylians */
    K.part('p-crocs', 'Crocodylia'),

    K.tree('croc-tree', 'Archosauria: Crocodylia (~27 sp)', {
      min: 1.5, src: CROCODYLIA,
      steps: [{}, { hi: ['Alligatoridae'] }, { hi: ['Gavialidae'] }],
      notes: [
        "~27–28 species: the surviving crocodile-line archosaurs (Pseudosuchia)",
        "Alligatoridae: _Alligator mississippiensis_ (SE US), _A. sinensis_ (E China); caimans (Central and South America)",
        [
          "N America–E Asia disjunction: also paddlefish, cryptobranchids"
        ],
        "Crocodylidae: most species; _Crocodylus porosus_ >6 m",
        "Gavialidae: _Gavialis_ + _Tomistoma_ (molecular data)",
        "Snout width and diet: narrower = more fish; wider = more turtles; all mainly fish"
      ]
    }),

    K.plate('croc-div', 'Crocodylian diversity', {
      min: 1.5,
      head: { name: 'Crocodylia', facts: '~27 species' },
      panels: [
        I('ph_Alligator.jpg', '_Alligator mississippiensis_ · Josiah Smith · iNaturalist · CC BY-NC', { label: '_Alligator_' }),
        I('ph_Caiman.jpg', '_Caiman crocodilus_ · mirella_cosimato · iNaturalist · CC BY-NC', { label: 'caiman' }),
        I('ph_Crocodylus-niloticus.jpg', '_Crocodylus niloticus_ · Josef Stulz · iNaturalist · CC BY-NC', { label: '_Crocodylus_', at: 1 }),
        I('ph_Osteolaemus.jpg', '_Osteolaemus tetraspis_ · beavisnail · iNaturalist · CC BY-NC', { label: 'dwarf crocodile', at: 1 }),
        I('ph_Gavialis.jpg', '_Gavialis gangeticus_ · juergenschneider · iNaturalist · CC BY-NC', { label: 'gharial: _Gavialis_', at: 2 }),
        I('ph_Tomistoma.jpg', '_Tomistoma schlegelii_ · jimsteamer · iNaturalist · CC BY-NC', { label: 'false gharial: _Tomistoma_', at: 2 })
      ],
      foot: [
        { text: 'Alligatoridae: 8 sp' },
        { text: 'Crocodylidae: ~17 sp', at: 1 },
        { text: 'Gavialidae: 2 sp', at: 2 }
      ],
      notes: [
        "~27–28 species; counts shift with splits (e.g. _Osteolaemus_, _Mecistops_, _Crocodylus niloticus_ / _C. suchus_)",
        "Alligatoridae 8: _Alligator_ 2 (_A. mississippiensis_, _A. sinensis_); caimans 6 (_Caiman_ 3, _Melanosuchus_ 1, _Paleosuchus_ 2)",
        "Crocodylidae ~17: _Crocodylus_ ~14, _Mecistops_ 2, _Osteolaemus_ 1 (dwarf crocodile, W–C Africa, ~1.5 m)",
        "Gavialidae 2: _Gavialis gangeticus_ (India, Nepal; males: narial boss, the \"ghara\"), _Tomistoma schlegelii_ (SE Asia)",
        "Size range: _Paleosuchus palpebrosus_ ~1.5 m; _Crocodylus porosus_ >6 m"
      ]
    }),

    K.plate('croc-skull', 'Archosaur skull', {
      min: 2,
      head: { name: 'Archosauria: Crocodylia', facts: '_Alligator_ skull' },
      panels: [
        M('3c393dba840b4c03b7ce1da205a08df3', SF('Alligator Skull', 'Eric Bauer'), { label: 'watch for the palate', short: '_Alligator_ skull, palate', aspect: 16 / 10 })
      ],
      foot: [
        { text: 'Classic diapsid skull!' },
        { text: 'Antorbital + mandibular fenestrae', at: 1 },
        { text: 'Thecodont teeth', at: 2 },
        { text: 'Hard palate!', at: 3 },
        { text: 'Osteoderms!', at: 4 }
      ],
      notes: [
        "Classic diapsid skull: upper + lower temporal fenestrae, both bars complete",
        [
          "Among living diapsids: crocodylians and _Sphenodon_ only"
        ],
        "Antorbital fenestra: archosaur character; closed or reduced in crocodylians",
        "Mandibular fenestra: archosaur character",
        "Thecodont teeth: roots in sockets; continuous replacement",
        "Secondary (hard) palate: choanae far posterior; palatal (gular) valve",
        "Osteoderms: dorsal dermal bone under the scutes; not fused to the skeleton; absent in birds",
        "Character set: two temporal fenestrae + mandibular fenestra + osteoderms, North America = _Alligator mississippiensis_ (or _Crocodylus acutus_, south Florida)"
      ]
    }),

    K.plate('croc-teeth', 'Alligator or crocodile?', {
      min: 1,
      head: { name: 'Alligator or crocodile?' },
      panels: [
        I('ph_Alligator.jpg', '_Alligator mississippiensis_ · Josiah Smith · iNaturalist · CC BY-NC', { label: '_Alligator_: lower teeth hidden' }),
        I('ph_Crocodylus-niloticus.jpg', '_Crocodylus niloticus_ · Josef Stulz · iNaturalist · CC BY-NC', { label: '_Crocodylus_: 4th tooth sticks up', at: 1 })
      ],
      foot: [{ text: 'Crocodiles: the 4th lower tooth shows when the mouth is closed', at: 1 }],
      notes: [
        "_Alligator_: broad snout; upper jaw overlaps lower teeth when closed",
        "_Crocodylus_: narrower, pointed snout; 4th dentary tooth exposed in a notch when closed"
      ]
    }),

    K.plate('croc-id', 'Snouts', {
      min: 1,
      head: { name: 'Snouts' },
      panels: [
        M('47e21ba8ab594048a5e6174938a46665', SF('Alligator Skull', 'RISD Nature Lab'), { label: '_Alligator_', short: '_Alligator_ skull', aspect: 16 / 10 }),
        M('607ff43ac31a44a1b3d474965631f7d9', SF('Gharial Skull (NHMW-ZOO-HS-40.835)', 'Natural History Museum Vienna', 'CC BY-NC 4.0'), { label: '_Gavialis_', short: 'Gharial skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'Wide snout: more turtles' }, { text: 'Skinny snout: more fish', at: 1 }],
      notes: [
        "_Gavialis gangeticus_: India; extremely narrow snout; piscivorous",
        "_Tomistoma schlegelii_ (false gharial): SE Asia; narrow snout"
      ]
    }),

    K.plate('heart', 'Heart', {
      min: 3,
      head: { name: 'Crocodilian heart', facts: '4 chambers (crocs are weird)' },
      panels: [
        I('fig_croc-heart.jpg', 'LittleJerry · Wikimedia Commons · CC BY-SA 4.0')
      ],
      foot: [{ text: 'Right & left aortic arches' }, { text: 'Foramen of Panizza!', at: 1 }, { text: 'Cog teeth in the outflow can send blood past the lungs (right-to-left shunt)', at: 2 }],
      notes: [
        "Figure: normal breathing vs. underwater (right-to-left shunt through the left aortic arch)",
        "Heart chambers",
        [
          "Turtles, _Sphenodon_, squamates: two atria, one ventricle (partly divided)",
          "Crocodylians, birds, mammals: ventricle fully divided"
        ],
        "Both aortic arches retained (birds: right only; mammals: left only)",
        [
          "Left aorta from the right ventricle",
          "Right aorta from the left ventricle"
        ],
        "Foramen of Panizza: opening between the two aortae at their base; only in crocodylians",
        "Cog-teeth: connective-tissue nodules in the pulmonary outflow",
        [
          "Partial closure → right-to-left shunt: right-ventricle blood exits the left aorta, bypassing the lungs",
          "Diving; digestion (gastric-acid hypothesis, Farmer et al. 2008: contested)"
        ],
        "No oval fossa"
      ]
    }),

    K.plate('heart2', 'Outflow cartilages', {
      min: 1.5,
      head: { name: 'Outflow cartilages' },
      panels: [I('Cook2017_Fig15_outflow-cartilages.jpg', 'Cook et al. 2017')],
      foot: [{ text: 'Two outflow cartilages, not the one described in 1956' }],
      side: true,
      notes: [
        "Cook et al. 2017, Fig. 15: two outflow cartilages",
        "White 1956 described one"
      ]
    }),

    K.plate('piston', 'Hepatic piston', {
      min: 3,
      head: { name: 'Crocodilian lungs', facts: 'unidirectional flow + hepatic piston' },
      panels: [I('D04_croc_hepatic_piston.gif', '', { label: 'diaphragmaticus' })],
      foot: [{ text: 'Pubis + gastralia pull the liver back', at: 1 }, { text: 'Air flows one way through the lungs', at: 2 }],
      legend: SHORTEN,
      side: true,
      notes: [
        "Costal aspiration retained",
        "Hepatic piston: diaphragmaticus, pubis + gastralia → liver",
        [
          "Pulls the liver caudally; lungs expand",
          "Not homologous with the turtle \"diaphragmaticus\" (transversus) or the mammalian diaphragm"
        ],
        "Unidirectional airflow in _Alligator_ lungs, without air sacs (Farmer & Sanders 2010)",
        [
          "Likely an archosaur character (cf. birds)"
        ],
        "Lung types: lissamphibians, simple sacs; diapsids, chambered tubes; mammals, alveolar",
        "Innervation: trunk muscles, spinal nerves; larynx, CN X",
        "Schematic after Farmer & Carrier 2000"
      ]
    }),

    K.plate('gut', 'Stomach', {
      min: 2,
      head: { name: 'Crocodilian stomach', facts: '_Crocodylus niloticus_' },
      panels: [
        I('Shaker2021_Fig1_croc-GI-in-situ.jpg', 'Shaker & Ibrahium 2021'),
        I('Shaker2021_Fig2_croc-two-sac-stomach.jpg', 'Shaker & Ibrahium 2021', { at: 1 })
      ],
      foot: [{ text: 'Gizzard-like stomach', at: 1 }, { text: 'Swallowed stones', at: 2 }, { text: 'No caecum', at: 2 }],
      notes: [
        "Shaker & Ibrahium 2021: _Crocodylus niloticus_",
        "Two-chambered stomach",
        [
          "Fundic sac: large, three muscle layers, gizzard-like; gastroliths",
          "Pyloric sac: small; strong sphincter between"
        ],
        "Caimans: single-chambered stomach",
        "Double duodenal loop with pancreas (_Alligator_: single)",
        "No caecum; S-shaped colorectum"
      ]
    }),

    K.plate('jaw', 'Crocodylian jaw', {
      min: 2,
      head: { name: 'Alligator jaw muscles' },
      panels: [
        I('J5_alligator_jaw.gif', '_Alligator mississippiensis_ · OUVC 10389 · Witmer Lab · MorphoSource 000542268'),
        M('3d87992f50434bfb8d762bd2a3d41994', SF('3D Jaw muscles of Crocodylus moreletii', 'Holliday Lab'), { label: 'adductors: close the jaw', m: 'a1', short: 'Crocodile jaw muscles', at: 1 })
      ],
      legend: SHORTEN,
      notes: [
        "Depressor mandibulae (arch 2, CN VII): on the retroarticular process; opens",
        "Adductor mandibulae (arch 1, CN V): closes",
        "Witmer Lab _Alligator_ OUVC 10389; Holliday Lab _C. moreletii_ jaw muscles"
      ]
    }),

    K.plate('limbs', 'Crocodile vs. alligator limb muscles', {
      min: 2,
      head: { name: 'Crocodilian muscles', facts: 'crocodiles vs. alligators' },
      panels: [I('Allen2014_Fig1_croc-limb-muscles.jpg', 'Allen et al. 2014')],
      foot: [{ text: 'Crocodiles: long muscle fibers, for speed (some gallop)', m: 'limb' }, { text: 'Alligators: thicker muscles, for force', m: 'limb', at: 1 }, { text: 'Caudofemoralis pulls the hind leg back', m: 'limb', at: 2 }],
      side: true,
      notes: [
        "Allen et al. 2014",
        "Crocodylids: longer fascicles; heavier forelimbs (2.7% vs. 2.2% of body mass); gallop",
        "Alligatorids: larger cross-sectional area (force); rarely gallop",
        "Caudofemoralis longus: tail → femur; largest locomotor muscle; hindlimb retractor",
        [
          "Reconstructed in theropods"
        ]
      ]
    }),

    K.plate('forelimb', 'Forelimb', {
      min: 1.5,
      head: { name: 'Lizard & Alligator brachial plexus' },
      panels: [
        I('F3_alligator_forelimb.gif', '_Alligator mississippiensis_ · UF Herp 21461 · oVert · MorphoSource 000600642'),
        I('Meers2003_Fig2_alligator-brachial-plexus.jpg', 'Meers 2003', { label: 'brachial plexus: spinal nerves 7–11', at: 1 })
      ],
      legend: SHORTEN,
      notes: [
        "Meers 2003: forelimb muscles conserved across Crocodylia",
        "Brachial plexus: spinal nerves 7–11 (lizards ~6–10)"
      ]
    }),

    K.plate('klink', 'Croc limbs in 3D', {
      min: 1,
      head: { name: '_Crocodylus porosus_' },
      panels: [
        I('Klinkhamer2017_Fig5_croc-forelimb-3D.jpg', 'Klinkhamer et al. 2017'),
        I('Klinkhamer2017_Fig12_croc-hindlimb-3D.jpg', 'Klinkhamer et al. 2017', { at: 1 })
      ],
      foot: [{ text: 'Hind-limb muscles differ the most between crocodylians', m: 'limb', at: 1 }],
      notes: [
        "Klinkhamer et al. 2017: _Crocodylus porosus_, digital dissection",
        "Hindlimb most variable among crocodylians",
        "Flexor tibialis internus: 4 parts; ambiens: single head"
      ]
    }),

    K.plate('iso', 'ISOs', {
      min: 1,
      head: { name: 'Integumentary sensory organs' },
      panels: [I('ph_Crocodylus-acutus.jpg', '_Crocodylus acutus_ · jimdaniels · iNaturalist · CC BY-NC', { label: 'the dots on the jaws' })],
      foot: [{ text: 'Dome pressure receptors all over the jaws' }, { text: 'Wired to the trigeminal nerve (V)' }, { text: 'More sensitive than a fingertip', at: 1 }],
      notes: [
        "Integumentary sensory organs: dome pressure receptors",
        "Jaws only in alligatorids; whole body in crocodylids",
        "CN V",
        "More sensitive than human fingertips (Leitch & Catania 2012)"
      ]
    }),

    /* ============================================================ Sphenodon */
    K.part('p-sphen', '_Sphenodon_'),

    K.plate('tuatara', 'Tuatara', {
      min: 1,
      head: { name: 'Lepidosaurs: Tuatara', facts: '_Sphenodon punctatus_' },
      panels: [
        I('ph_Sphenodon-body.jpg', '_Sphenodon punctatus_ · Emma Rowell · iNaturalist · CC BY-NC'),
        M('2d4a344ba82546b0973a8e51894c172a', '"Tuatara Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'bones colored', short: 'Tuatara skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: '1 species' }, { text: 'New Zealand', at: 1 }, { text: 'Active at 5–12 °C', at: 1 }],
      notes: [
        "_Sphenodon punctatus_: one species",
        [
          "_S. guntheri_ synonymized in 2010 (Hay et al. 2010)"
        ],
        "Last rhynchocephalian; Mesozoic diversity worldwide, incl. aquatic pleurosaurs",
        "Offshore islands, New Zealand",
        "Active at 5–12 °C",
        "Sister to Squamata (Lepidosauria)",
        "_sphēn_ wedge + _odōn_ tooth; tuatara: Māori, \"peaks on the back\""
      ]
    }),

    K.plate('sph-skull', '_Sphenodon_ skull', {
      min: 2,
      head: { name: 'Full diapsid skull (jugal)' },
      panels: [
        M('2d4a344ba82546b0973a8e51894c172a', '"Tuatara Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'bones colored', short: 'Tuatara skull', aspect: 16 / 10 })
      ],
      foot: [{ text: 'Postorbital – squamosal bar' }, { text: 'Jugal – quadratojugal bar', at: 1 }, { text: 'Parietal eye', at: 2 }, { text: 'No tympanum', at: 2 }],
      notes: [
        "Upper bar: postorbital + squamosal",
        "Lower bar: jugal meets quadratojugal and squamosal",
        "Lower bar re-evolved: most Mesozoic rhynchocephalians had it open (Whiteside 1986; Jones 2008)",
        [
          "Not the most plesiomorphic diapsid skull"
        ],
        "Squamates: lower bar lost → streptostyly (mobile quadrate)",
        "Parietal eye: lens and retina under the skin; most visible in hatchlings",
        "No tympanum; no external ear opening"
      ]
    }),

    K.plate('teeth', 'Saw and groove', {
      min: 2,
      head: { name: 'Acrodont teeth' },
      panels: [I('J3_Sphenodon_propalinal_shear.gif', '_Sphenodon punctatus_ · UF Herp 14110 · oVert · MorphoSource 000011010')],
      foot: [{ text: 'Acrodont: fused on top of the jaw' }, { text: 'Two upper rows: maxillary + palatine', at: 1 }, { text: 'Propalinal shear: jaw slides forward', at: 2 }],
      side: true,
      legend: SHORTEN,
      notes: [
        "Tooth attachment",
        [
          "Acrodont: fused to the top of the jaw; not replaced in adults (_Sphenodon_, agamids, chameleons)",
          "Pleurodont: on the lingual side of the jaw (most lizards, snakes)",
          "Thecodont: roots in sockets (crocodylians, mammals)"
        ],
        "Two upper rows: maxillary + palatine",
        "Dentary row closes between the two upper rows",
        "Propalinal shear: lower jaw slides forward after closing",
        "Teeth worn flat in old adults; front \"incisors\" are premaxillary projections",
        "oVert _Sphenodon_ UF Herp 14110 (MorphoSource 000011010)"
      ]
    }),

    K.plate('gastralia', 'Gastralia!', {
      min: 1.5,
      head: { name: 'Gastralia!', facts: 'belly ribs' },
      panels: [
        I('fig_croc-gastralia.jpg', 'Crocodile skeleton, gastralia from below · Lydekker · public domain; _Sphenodon_ · Auckland Museum · CC BY 4.0', { swap: [{ src: 'fig_Sphenodon-gastralia.jpg', at: 1 }] })
      ],
      foot: [
        { text: 'Kept: crocodylians' },
        { text: 'Kept: _Sphenodon_ (+ uncinate processes)', at: 1 },
        { text: 'Fused into the plastron: turtles', at: 2 },
        { text: 'Lost: squamates · birds · mammals', at: 2 }
      ],
      notes: [
        "Crocodile (Lydekker): side view, then ventral view of the trunk; gastralia in rows between sternum and pubis",
        "_Sphenodon_ (Auckland Museum LH288): gastralia as chevrons under the ribs; uncinate processes on the ribs",
        "Gastralia: dermal bones in the ventral body wall",
        [
          "Kept: crocodylians, _Sphenodon_",
          "Fused into the plastron: turtles",
          "Lost: squamates, birds, mammals"
        ],
        "Anchor abdominal muscles (obliques, rectus abdominis)",
        "_Sphenodon_ also: uncinate processes on the ribs",
        "Intromittent organs: turtles and crocodylians one phallus; _Sphenodon_ none; squamates paired hemipenes",
        "Figures: Lydekker, _Royal Natural History_ vol. 5, via Wikimedia Commons, public domain; Auckland War Memorial Museum (LH288) via Wikimedia Commons, CC BY 4.0 (cropped)"
      ]
    }),

    K.plate('sph-repro', 'No hemipenes', {
      min: 1,
      head: { name: '_Sphenodon_ trunk' },
      panels: [M('d4c51970dac94f39bceb47916b73c717', '_Sphenodon punctatus_ UF 14110 · Blackburn Lab · Sketchfab', { label: 'ribs, uncinates, gastralia', short: '_Sphenodon_ skeleton', aspect: 16 / 9 })],
      foot: [{ text: 'Uncinate processes' }, { text: 'Gastralia', at: 1 }, { text: 'No hemipenes', at: 1 }],
      notes: [
        "_Sphenodon_ UF 14110 skeleton (Blackburn Lab)",
        "Ribs with uncinate processes; gastralia",
        "No hemipenes"
      ]
    }),

    K.plate('scales', 'Scales', {
      min: 1,
      head: { name: 'Scales' },
      panels: [I('Chang2009_Fig1_reptile-scale-types.jpg', 'Chang et al. 2009')],
      foot: [{ text: 'Scales made of β-keratin' }, { text: 'No follicle', at: 1 }],
      side: true,
      notes: [
        "Chang et al. 2009, Fig. 1",
        "Reptile scales: β-keratin over a dermal core; no follicle",
        "_Sphenodon_: thickened keratin; squamates: overlapping epidermal folds",
        "Feathers and hair: follicles"
      ]
    }),

    /* ============================================================ review */
    K.clues('pairs', 'Smallest clade?', {
      min: 1.5,
      rows: [
        { c: ['kangaroo + crocodile'], a: 'Amniota' },
        { c: ['crocodile + _Dimetrodon_'], a: 'Amniota' },
        { c: ['_Sphenodon_ + eagle'], a: 'Diapsida' },
        { c: ['lizard + turtle'], a: 'Diapsida' },
        { c: ['frog + turtle'], a: 'Tetrapoda' }
      ],
      notes: [
        "Smallest clade = the most recent common ancestor of the pair",
        "turtle + pigeon = Archelosauria",
        "lizard + turtle = Diapsida under either turtle placement"
      ]
    }),

    K.clues('giveaway', 'Key traits for identification', {
      min: 2.5,
      rows: [
        { c: ['Amniote embryo sacs', 'Keratin in skin (+ claws)', 'Ribs used to breathe'], a: 'Amniota' },
        { c: ['One temporal fenestra'], a: 'Synapsida', more: true },
        { c: ['Diapsid, no temporal fenestrae', 'Scapula sits deep to ribs', 'Does not have teeth'], a: 'Testudines' },
        { c: ['Broad overlapping ribs, big claws, ~250 Ma'], a: 'stem turtle (_Eunotosaurus_)', more: true },
        { c: ['Lateral flexion of the neck'], a: 'Pleurodira', more: true },
        { c: ['Classic diapsid skull + mandibular fenestra', 'Osteoderms', 'Thecodont', 'Hard palate', 'Foramen of Panizza'], a: 'Crocodylia' },
        { c: ['Full diapsid skull (jugal)', 'Acrodont teeth', 'Gastralia', 'No hemipenes'], a: '_Sphenodon_' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['box turtle', 'sea turtle', 'softshell', 'matamata', 'snapping turtle', 'alligator', 'gharial', 'Nile crocodile', 'tuatara', 'iguana', 'pigeon'].map((text) => ({ text })),
      notes: [
        "11 tips · 10 nodes",
        "Answer on the next slide"
      ]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Testudines'] }, { hi: ['Archosauria'] }, { hi: ['Lepidosauria'] }],
      notes: [
        "Testudines: matamata (Pleurodira) + Cryptodira (softshell + (box turtle + (snapping turtle + sea turtle)))",
        "Crocodylia: alligator + Longirostres (gharial + Nile crocodile)",
        "Lepidosauria: tuatara + iguana",
        "Alternative: turtles + lepidosaurs"
      ]
    }),

    K.models('models', '3D models', { notes: [
                                    "All 3D models in the deck, live (Sketchfab; needs the network)"
                                  ] })
  ];

  window.DECK = { title: 'Diapsida', session: 50, minutes: 50, segments };
})();
