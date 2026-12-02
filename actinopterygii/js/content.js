/* Actinopterygii (ray-finned fish). Taught over lec18–lec21 (30 Oct – 9 Nov 2026) plus the earlier class on
 * bichirs, sturgeons and the lateral line; condensed here to one ~50-min class at level 1.
 * From the 2026 BIOL 440 PowerPoints (Lec07_Actinopterygii, Lec0X_Actinop), the 365 lectures 18–21 (2026),
 * the 440 lectures 22–25 and their notes, and the paper bank (Lemberg et al. 2019; Sukhum et al. 2018;
 * Johnson 2019).
 * Level 1: the backbone tree and what goes in each group, ganoid scales, the bichir's lungs, sturgeons and
 * paddlefish, the gar's bite, the bowfin skull, acellular bone, electric fish, eel larvae and pharyngeal jaws,
 * the Weberian apparatus, cavefish, swim bladders, acanthomorph spines and pelvic fins, jaw protrusion,
 * seahorses, cichlids, flatfish, swamp eels, fish shapes. Level 2 keeps the rest.
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;
  const act = (hi) => ({ src: 'course:Actinopterygii', hi });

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
        "Sections: non-teleosts · Teleostei (bony-tongues, eels, ostariophysans, protacanths) · Acanthomorpha",
        "Level 1 ≈ 50 min; in 2026 this material ran over four classes",
        "Picture: 2026 BIOL 440 slides (Lec07, slide 33); source not recorded"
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
          "Osteoglossomorpha (bony-tongues) → Elopomorpha (eels, tarpon) → Clupeomorpha (herrings) + Ostariophysi (catfish, minnows) → Protacanthopterygii + Acanthomorpha"
        ],
        "Ostariophysi: ~2/3 of freshwater fish species; Acanthomorpha: most marine fish",
        "Gnathostomes → actinopterygians → teleosts → acanthomorphs → percomorphs: the biggest group of the biggest group, five times"
      ]
    }),

    K.plate('counts', 'Who has the species', {
      tier: 2, min: 1,
      head: { name: 'Actinopterygii', facts: 'species per group' },
      panels: [I('fig_actinopt-tree-counts.jpg', 'Ray-finned fish groups and species counts')],
      side: true,
      notes: [
        "Polypteriformes ~14 · Acipenseriformes ~27 · gars 7 · bowfin 2 · Osteoglossomorpha ~250 · Elopomorpha ~1,000 · Clupeomorpha ~400 · Ostariophysi ~11,000 · Acanthomorpha >20,000",
        "Figure: 2026 BIOL 440 slides (Lec07, slide 2); source not recorded"
      ]
    }),

    /* ============================================================ non-teleosts */
    K.part('p-non', 'Not teleosts'),

    K.plate('bichir', 'Bichir', {
      min: 2, mini: act('Polypteriformes'),
      head: { name: 'Polypteriformes: _Polypterus_', facts: 'bichirs · Africa' },
      panels: [
        I('ph_Polypterus.jpg', '_Polypterus_'),
        M('c352d3a89fd642818ed300106c376c26', SF('Senegal Bichir, Polypteridae', 'Florida Museum'), { label: 'skeleton', short: '_Polypterus senegalus_', at: 1, aspect: 2.4 }),
        I('ph_Polypterus-lungs.jpg', '_Polypterus_, opened', { label: 'right + left lungs', at: 3 })
      ],
      foot: [
        { text: 'Ganoid scales!' },
        { text: 'Dorsal finlets', at: 1 },
        { text: 'Spiracle', at: 2 },
        { text: 'Paired ventral lungs!', at: 3 }
      ],
      notes: [
        "Polypteridae: ~13 _Polypterus_ + _Erpetoichthys_ (reedfish); freshwater, Africa",
        "Ganoid scales: thick, interlocking (peg-and-socket), enamel-like ganoine on bone",
        "Dorsal fin as a row of 5–18 finlets, each a spine with rays",
        "Spiracles on top of the head: air breathing through them",
        "Paired lungs, ventral off the gut; right lung longer; obligate air breathers",
        "Larvae with external gills",
        "_P. bichir_ described by Geoffroy Saint-Hilaire from the Nile; collected on Napoleon's Egyptian campaign (1798–1801)",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('bichir-land', 'Raised on land', {
      min: 1.5, mini: act('Polypteriformes'),
      head: { name: '_Polypterus_ raised on land' },
      panels: [
        I('ph_Polypterus-land.jpg', '_Polypterus senegalus_ walking'),
        I('fig_Polypterus-land-girdle.jpg', 'Standen et al. 2014', { label: 'pectoral girdle: control vs. land-raised', at: 1 })
      ],
      foot: [
        { text: 'Raised on land: walk better' },
        { text: 'Pectoral girdle changes shape', at: 1 },
        { text: 'Plasticity, not evolution', at: 2 }
      ],
      notes: [
        "Standen, Du & Larsson 2014 (_Nature_ 513:54): _P. senegalus_ raised on land for 8 months",
        [
          "Faster, more effective steps; head held higher; fins planted closer to the body",
          "Clavicle and cleithrum reshaped; girdle more like stem tetrapods"
        ],
        "Developmental plasticity in one generation; suggests a route for early tetrapods",
        "Figures: 2026 BIOL 440 slides (Lec07, slides 10–11)"
      ]
    }),

    K.plate('lateral-line', 'Lateral line', {
      min: 2,
      head: { name: 'Lateral line: The Neuromast!' },
      panels: [
        I('fig_neuromast.jpg', 'Neuromast and lateral-line canal'),
        I('fig_catfish-lateral-line.jpg', 'Channel catfish lateral-line nerves', { at: 2 })
      ],
      foot: [
        { text: 'Cupula: blob of goo' },
        { text: 'Hair cells fire when the cupula moves', at: 1 },
        { text: 'Pits + canals along the body and head', at: 2 },
        { text: 'Same hair cells as the inner ear', at: 3 }
      ],
      notes: [
        "Neuromast: hair cells with stereocilia and a kinocilium embedded in a gelatinous cupula",
        [
          "Cupula moves → stereocilia bend → afferent neuron fires",
          "Moved by water flow, nearby motion, low-frequency sound"
        ],
        "Superficial neuromasts on the skin; canal neuromasts in canals open by pores",
        "Lateral-line nerves: separate cranial nerves (anterior and posterior lateral-line nerves), not CN X",
        "Ampullary electroreceptors: modified lateral-line organs (sturgeons, paddlefish, bichirs, chondrichthyans, lungfish)",
        "Inner ear: hair cells in the semicircular canals, utricle, saccule, lagena; CN VIII",
        "Schooling: neighbours tracked by the lateral line; no leader",
        "Figures: 2026 BIOL 440 slides (Lec07, slides 14, 20)"
      ]
    }),

    K.plate('sturgeon', 'Sturgeons', {
      min: 1.5, mini: act('Chondrostei'),
      head: { name: 'Chondrostei: Sturgeons (~27 sp)' },
      panels: [
        I('ph_sturgeon.jpg', 'Sturgeon'),
        I('ph_Huso.jpg', '_Huso huso_, the beluga', { at: 2 }),
        M('122153e706ae4f18a07ed4da6c0f9dab', SF('Shortnose Sturgeon Skull', 'Florida Museum'), { label: 'skull: mostly cartilage', short: 'Sturgeon skull', at: 1 })
      ],
      foot: [
        { text: 'Bony scutes, heterocercal tail' },
        { text: 'Skeleton mostly cartilage', at: 1 },
        { text: 'Huge, long-lived · Caviar', at: 2 }
      ],
      notes: [
        "Acipenseridae ~25 species; northern hemisphere; many anadromous",
        "Five rows of bony scutes; heterocercal tail; spiral valve",
        "Endoskeleton largely cartilage (reduced ossification, secondarily); dermal skull bones present",
        "Ventral protrusible mouth; barbels; electroreceptors on the snout",
        "_Huso huso_ (beluga, not the whale): historically to ~7 m; mature at 15–20 years",
        "Caviar: roe; most species threatened",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('paddlefish', 'Paddlefish', {
      min: 1.5, mini: act('Chondrostei'),
      head: { name: 'Chondrostei: Paddlefish' },
      panels: [
        I('ph_paddlefish.jpg', '_Polyodon spathula_'),
        I('fig_paddlefish-ampullae.jpg', 'Electroreceptor pores on the rostrum', { at: 1 })
      ],
      foot: [
        { text: 'Rostrum covered in electroreceptors', at: 1 },
        { text: 'Filter feeder: finds plankton electrically', at: 1 },
        { text: 'Mississippi + Yangtze', at: 2 }
      ],
      notes: [
        "_Polyodon spathula_: Mississippi basin; ram filter feeder on zooplankton",
        "Rostrum: thousands of ampullary electroreceptors; detects the electric fields of _Daphnia_",
        "Chinese paddlefish _Psephurus gladius_ (Yangtze): declared extinct (IUCN 2022)",
        "Mississippi–Yangtze disjunction: also alligators, cryptobranchid salamanders",
        "Figures: 2026 BIOL 440 slides (Lec07, slides 26–27)"
      ]
    }),

    K.plate('gar', 'Gar', {
      min: 1.5, mini: act('gars'),
      head: { name: 'Lepisosteiformes: Gar (7 sp)', facts: 'the bony scales' },
      panels: [
        I('ph_alligator-gar.jpg', '_Atractosteus spatula_', { label: 'alligator gar' }),
        I('fig_scale-types.jpg', 'Scale types', { label: 'cycloid · ctenoid · ganoid · placoid', at: 1 })
      ],
      foot: [
        { text: 'Ganoid scales: a flat tooth' },
        { text: 'Scales overlap: armor', at: 1 },
        { text: 'Apex predators of the river', at: 2 }
      ],
      notes: [
        "Lepisosteidae: _Lepisosteus_ (4) + _Atractosteus_ (3); fresh and brackish water, North and Central America, Cuba",
        "Mississippi basin: longnose gar (_L. osseus_), alligator gar (_A. spatula_, to ~3 m), shortnose, spotted",
        "Placoid scale: a small tooth (dentine + enameloid); ganoid scale: flat plate of bone + dentine + layers of ganoine",
        [
          "Fossil gars: scales still articulated after ~50 Myr",
          "Cycloid and ctenoid scales (teleosts): thin, bone only"
        ],
        "Vascularized swim bladder: air breathing",
        "Eggs toxic to mammals and birds",
        "Fisheries-induced evolution: large gars removed → earlier maturation at smaller size",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 28–29); sources not recorded"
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
        "Sternohyoideus (hypobranchial) depresses the hyoid",
        "GIF: 2026 BIOL 440 slides (Lec07, slide 30); source not recorded"
      ]
    }),

    K.plate('bowfin', 'Bowfin', {
      min: 1.5, mini: act('bowfin'),
      head: { name: 'Amiiformes: _Amia_ (bowfin)' },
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
        "Gular plate between the lower jaws",
        "Long dorsal fin; males guard nest and young",
        "Gar, sturgeon, paddlefish and bowfin all in the Mississippi basin",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    /* ============================================================ teleosts */
    K.part('p-tel', 'Teleostei'),

    K.plate('acellular', 'Acellular bone', {
      min: 2, mini: act('Teleostei'),
      head: { name: 'Teleosts!', facts: 'bone without bone cells' },
      panels: [
        I('fig_acellular-bone.jpg', 'Cellular vs. acellular bone'),
        I('fig_acellular-tree.jpg', 'Cellular and acellular bone across actinopterygians', { at: 1 })
      ],
      foot: [
        { text: 'No osteocytes in the bone' },
        { text: 'Acanthomorphs: almost all acellular', at: 1 },
        { text: '+ Symmetrical (homocercal) tail', at: 2 }
      ],
      notes: [
        "Acellular (anosteocytic) bone: osteoblasts retreat from the matrix; no osteocytes trapped inside",
        "Distribution: derived teleosts; nearly universal in acanthomorphs; cellular bone in non-teleosts and basal teleosts (with exceptions)",
        [
          "Not a synapomorphy of all actinopterygians"
        ],
        "Remodelling and repair still occur",
        "Other teleost traits: homocercal tail (uroneurals), mobile premaxilla, cycloid/ctenoid scales",
        "Figures: 2026 BIOL 440 slides (Lec07, slides 34, 126); sources not recorded"
      ]
    }),

    K.plate('osteoglosso', 'Bony-tongues', {
      tier: 2, min: 1.5, mini: act('Osteoglossomorpha'),
      head: { name: 'Teleosts: Osteoglossomorpha (~250 sp)', facts: 'bony-tongues' },
      panels: [
        I('ph_arowana.jpg', 'Arowana', { label: 'arowana' }),
        I('ph_arapaima.jpg', '_Arapaima_', { label: '_Arapaima_', at: 1 }),
        I('ph_Gymnarchus.jpg', '_Gymnarchus_', { label: 'African knifefish', at: 2 })
      ],
      foot: [{ text: 'Teeth on the tongue bite the roof of the mouth' }, { text: 'Gondwanan + mooneyes in North America', at: 1 }],
      notes: [
        "Bony tongue: toothed tongue bones (basihyal) bite against the parasphenoid",
        "Arowanas (South America, Asia, Australia); _Arapaima_ (Amazon, to ~3 m, obligate air-breather)",
        "Mooneyes (Hiodontidae): North America, common in lakes",
        "_Gymnarchus_ (African knifefish): weak electric organ; swims by undulating the dorsal fin",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 35–36); sources not recorded"
      ]
    }),

    K.plate('mormyrid', 'Mormyrids', {
      min: 2, mini: act('Osteoglossomorpha'),
      head: { name: 'Osteoglossomorpha: Mormyrids', facts: 'elephantfish' },
      panels: [
        I('fig_mormyrid-electrolocation.jpg', 'Active and passive electrolocation'),
        I('Sukhum2018_Fig1_mormyrid-brains.jpg', 'Sukhum et al. 2018', { label: 'cerebellum (red) blows up', at: 2 })
      ],
      foot: [
        { text: 'Weak electric organ in the tail' },
        { text: 'Active electrolocation', at: 1 },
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
        "Knollenorgans: detect other fishes' discharges: communication (courtship, territory, schooling)",
        "Cerebellum (valvula) covers the brain; brain ~3% of body mass, using ~60% of resting O₂ (Nilsson 1996)",
        "Sukhum et al. 2018, Fig. 1: cerebellum enlarged in mormyroids; brain regions coloured (CB red, OB blue, TEL magenta, OT yellow, HB green)",
        "Play behaviour reported (ball pushing); builds circuitry for new situations",
        "Figure: 2026 BIOL 440 slides (Lec07, slide 38)"
      ]
    }),

    K.plate('elopo', 'Eels and tarpon', {
      min: 1.5, mini: act('Elopomorpha'),
      head: { name: 'Teleosts: Elopomorpha (~1,000 sp)' },
      panels: [
        I('ph_tarpon.jpg', 'Tarpon', { label: 'tarpon' }),
        I('ph_gulper.jpg', 'Gulper eel', { label: 'gulper eel', at: 1 }),
        I('ph_leptocephalus.jpg', 'Eel larva', { label: 'leptocephalus larva', at: 2 })
      ],
      foot: [{ text: 'Leptocephalus larva!', at: 2 }, { text: 'Eels, morays, tarpon, ladyfish', at: 2 }],
      notes: [
        "Synapomorphy: leptocephalus larva: transparent, leaf-shaped, months in the plankton",
        "Tarpon (_Megalops_): large gamefish; air-breathing swim bladder",
        "_Elops_ (ladyfish): names the group",
        "Gulper eels (_Eurypharynx_, _Saccopharynx_): deep sea; huge mouth, tiny eyes",
        "_Anguilla_: catadromous; spawns in the Sargasso Sea; glass eel → elver → yellow → silver eel",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 40); sources not recorded"
      ]
    }),

    K.plate('moray', 'Moray jaws', {
      min: 2, mini: act('Elopomorpha'),
      head: { name: 'Elopomorpha: Moray eels', facts: 'a second set of jaws' },
      panels: [
        I('fig_moray-pharyngeal.jpg', 'Moray pharyngeal jaws'),
        I('Johnson2019_Fig7_moray-pharyngeal-jaw.jpg', '_Muraena argus_ · Johnson 2019', { at: 1 })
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
        "Cleaner shrimp groom morays"
      ]
    }),

    K.plate('eel-life', 'Eel life cycle', {
      tier: 2, min: 1,
      head: { name: 'True eels (_Anguilla_)' },
      panels: [I('fig_eel-lifecycle.jpg', '_Anguilla_ life cycle')],
      side: true,
      notes: [
        "Spawn in the ocean (Sargasso Sea); leptocephalus drifts to the coast",
        "Glass eel → elver enters fresh water (yellow) → yellow eel grows for years → silver eel returns to sea",
        "Picture: 2026 BIOL 440 slides (Lec07, slide 47)"
      ]
    }),

    K.plate('weberian', 'Weberian apparatus', {
      min: 2, mini: act('Ostariophysi'),
      head: { name: 'Ostariophysi: Weberian Apparatus!' },
      panels: [
        I('fig_weberian-carp.jpg', 'Carp · Günther, after Weber'),
        I('fig_weberian-3D.jpg', 'Weberian ossicles', { at: 1 }),
        M('d77753ac97c14e168f09c18a543f6ed8', SF('Weberian apparatus of sibling zebrafish', '3D Imaging Room in NIG'), { short: 'Zebrafish Weberian apparatus', at: 2 })
      ],
      foot: [
        { text: 'Swim bladder → bones → inner ear' },
        { text: 'Modified ribs + vertebrae', at: 1 },
        { text: 'Amplifies sound: better hearing', at: 2 }
      ],
      notes: [
        "Weberian ossicles: tripus, intercalarium, scaphium, claustrum; from the first four vertebrae and their ribs",
        "Swim bladder vibrates with sound pressure → ossicles → perilymph → sacculus",
        "Hearing to higher frequencies than most fish (otophysans)",
        "Ostariophysi: Cypriniformes (minnows, carp, loaches, zebrafish), Characiformes (tetras, piranhas), Siluriformes (catfish), Gymnotiformes (American knifefish, electric eel)",
        [
          "~2/3 of freshwater fish species; a few marine catfish"
        ],
        "Also: alarm substance (Schreckstoff) from skin club cells",
        "Model: 3D Imaging Room, National Institute of Genetics (Sketchfab)"
      ]
    }),

    K.plate('catfish', 'Catfish', {
      tier: 2, min: 1.5, mini: act('Ostariophysi'),
      head: { name: 'Ostariophysi: Siluriformes (catfish)' },
      panels: [
        I('ph_catfish.jpg', 'Catfish'),
        I('fig_teleost-brains.jpg', 'Ito et al. 2007', { label: 'brains: moray · filefish · surgeonfish · catfish · croaker', at: 2 })
      ],
      foot: [
        { text: 'Scales lost · barbels', at: 0 },
        { text: 'Taste buds all over the body', at: 1 },
        { text: 'Big facial + vagal lobes', at: 2 }
      ],
      notes: [
        "~4,000 species; scales lost (some with bony plates); adipose fin common; pectoral and dorsal spines",
        "Chemosensing: external taste buds over the whole body (facial nerve, CN VII) → facial lobe",
        "Brains as relative sizes: same parts, proportions match the senses used",
        [
          "Ito et al. 2007: catfish (D) facial and vagal lobes enlarged; moray (A) large olfactory bulbs"
        ],
        "Candiru (_Vandellia_): parasitic on the gills of other fish; entry into the human urethra: not documented reliably",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 57, 62)"
      ]
    }),

    K.plate('cavefish', 'Cavefish', {
      min: 1.5, mini: act('Ostariophysi'),
      head: { name: 'Characiformes: _Astyanax_', facts: 'surface and cave forms' },
      panels: [
        I('ph_cavefish.jpg', '_Astyanax mexicanus_'),
        I('fig_cavefish-brains.jpg', 'Moran et al. 2015', { label: 'smaller optic tectum', at: 1 }),
        I('fig_cavefish-cost.jpg', 'Moran et al. 2015', { label: 'cost of vision', at: 2 })
      ],
      foot: [
        { text: 'Eye starts, then degrades', at: 0 },
        { text: 'Cave forms evolved many times', at: 1 },
        { text: 'Eyes + tectum are expensive', at: 2 }
      ],
      notes: [
        "_Astyanax mexicanus_: surface form and ~30 cave populations in northeastern Mexico",
        "Several independent cave origins: independent samples for testing what drives eye loss",
        "Embryonic eye forms; lens apoptosis then eye degeneration",
        "Moran, Softley & Warrant 2015: vision (eye + optic tectum) costs ~5–15% of resting metabolism in small fish; cave forms save it",
        "Pachón, Micos: cave populations",
        "Tetras and piranhas also Characiformes",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 67–70)"
      ]
    }),

    K.plate('eeel', 'Electric eel', {
      tier: 2, min: 1.5, mini: act('Ostariophysi'),
      head: { name: 'Gymnotiformes: _Electrophorus_', facts: 'not an eel' },
      panels: [
        I('ph_electric-eel.jpg', '_Electrophorus_'),
        I('fig_electric-eel-organs.jpg', 'Electric organs', { label: 'three organs along the body', at: 1 })
      ],
      foot: [
        { text: 'Muscle cells stacked like batteries', at: 1 },
        { text: 'Strong shocks + weak electrolocation', at: 2 },
        { text: 'Swims with the anal fin', at: 2 }
      ],
      notes: [
        "Gymnotiformes (American knifefish): ostariophysans, not eels; weakly electric except _Electrophorus_",
        "Three organs: main organ (strong), Hunter's organ, Sachs' organ (weak, electrolocation)",
        "Electrocytes: modified muscle cells; stacked in series; up to ~860 V (_E. voltai_)",
        "Electric organs seen so far: mormyrids (tail), torpedo rays (branchiomeric muscle), skates (tail), electric eel",
        "Electroreceptors: much more widespread",
        "Undulates the long anal fin; body held straight",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 71)"
      ]
    }),

    K.plate('swimbladder', 'Swim bladders', {
      min: 2,
      head: { name: 'Physostomes · Physoclists', facts: 'NOT clades!' },
      panels: [I('fig_physostome-physoclist.jpg', 'Swim bladder: pneumatic duct vs. gas gland')],
      foot: [
        { text: 'Physostome: duct to the gut, gulp air' },
        { text: 'Physoclist: duct closed, gas gland + rete', at: 1 },
        { text: 'Ways of doing it, like bipedal', at: 2 }
      ],
      side: true,
      notes: [
        "Swim bladder: dorsal outgrowth of the gut; homologous with lungs",
        "Physostome: open pneumatic duct; fills by gulping air, empties by burping; fast changes",
        [
          "Non-teleosts, bony-tongues, eels, herrings, ostariophysans, salmon"
        ],
        "Physoclist: duct closed in adults; gas secreted from blood by the gas gland (lactic acid, Root effect) with a countercurrent rete mirabile; resorbed at the oval",
        [
          "Most acanthomorphs; slow changes but no trip to the surface"
        ],
        "Not clades: conditions that evolve repeatedly, like bipedalism",
        "Picture: 2026 BIOL 440 slides (Lec07, slide 75)"
      ]
    }),

    K.plate('protacanth', 'Odd fishes', {
      tier: 2, min: 2, mini: act('Protacanthopterygii'),
      head: { name: 'Euteleosts: a neck, a mirror eye' },
      panels: [
        I('ph_Lepidogalaxias.jpg', '_Lepidogalaxias salamandroides_', { label: 'salamanderfish: a neck' }),
        I('ph_spookfish.jpg', '_Dolichopteryx_', { label: 'spookfish', at: 1 }),
        I('fig_spookfish-eye.jpg', 'Wagner et al. 2009', { label: 'mirror in the eye', at: 1 }),
        I('ph_bristlemouth.jpg', '_Cyclothone_', { label: 'bristlemouth', at: 2 })
      ],
      notes: [
        "_Lepidogalaxias_: southwestern Australia; ephemeral peat pools; bends its head sideways; estivates in damp sand",
        "Spookfish _Dolichopteryx longipes_: upward-looking tubular eye plus a downward diverticulum; a mirror of guanine crystal plates focuses light (Wagner et al. 2009)",
        "Up and down matter more than side to side in deep water",
        "Bristlemouths (_Cyclothone_): probably the most abundant vertebrate",
        "Deep scattering layer (lanternfish, bristlemouths): read as a false seafloor by WWII sonar; migrates up at night",
        "Salmon, trout, pike: Protacanthopterygii",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 76–85)"
      ]
    }),

    /* ============================================================ acanthomorphs */
    K.part('p-acanth', 'Acanthomorpha'),

    K.plate('acanth', 'Acanthomorphs', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha (>20,000 sp)', facts: 'acantho = spine' },
      panels: [
        I('fig_acanthomorph-spines.jpg', 'Spines and pelvic fins marked')
      ],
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
        "Muscles: fin-ray erectors and depressors move the spines"
      ]
    }),

    K.plate('protrusion', 'Jaw protrusion', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Pushing the mouth out by pulling' },
      panels: [
        I('fig_linkage-labelled.jpg', 'Opercular four-bar linkage'),
        I('slingjaw.gif', '_Epibulus insidiator_', { label: 'sling-jaw wrasse', crop: [0, 0.27, 1, 1], at: 2 })
      ],
      foot: [
        { text: 'Muscles can only pull' },
        { text: 'Levator operculi + sternohyoideus open', m: 'a2', at: 1 },
        { text: 'Linkages throw the jaw forward', at: 2 },
        { text: 'Adductor mandibulae closes', m: 'a1', at: 3 }
      ],
      notes: [
        "No muscles in the front of the face; all jaw opening driven from behind",
        "Opercular linkage: levator operculi (arch 2, CN VII) lifts the opercle → interopercle → pulls the lower jaw open",
        "Hyoid linkage: sternohyoideus (hypobranchial) pulls the hyoid back → interoperculomandibular ligament → lower jaw rotates",
        "Premaxilla slides forward on its ascending process: mouth protrudes; suction in a tube",
        "Four-bar linkage: fixed link, input, coupler, output (Westneat)",
        "_Epibulus insidiator_ (sling-jaw wrasse): jaws protrude ~65% of head length; vomero-interopercular ligament",
        "GIF: 2026 BIOL 440 slides (Lec07, slide 124); source not recorded; banner text cropped"
      ]
    }),

    K.plate('seahorse', 'Seahorses', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Syngnathiformes', facts: 'syn = together · gnath = jaw' },
      panels: [
        M('d405ae21389841d9b841c78c2e8e7171', SF('Lined Seahorse Skeleton, Syngnathidae', 'Blackburn Lab'), { label: 'jaws fused into a tube', short: 'Seahorse skeleton' }),
        I('fig_seahorse-pouch.jpg', 'Brood pouch', { label: 'male brood pouch', at: 1 })
      ],
      foot: [
        { text: 'Jaws fused into a tube' },
        { text: 'Female puts the eggs into the male', at: 1 },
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
        "Model: Blackburn Lab (Sketchfab)"
      ]
    }),

    K.plate('cichlids', 'Cichlids', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Acanthomorpha: Cichlidae (~1,700 sp)' },
      panels: [
        I('fig_cichlid-skull.jpg', 'Cichlid skull', { label: 'oral jaws (A) · pharyngeal jaws (B)' }),
        I('fig_pharyngeal-jaws.jpg', 'Prey capture vs. processing', { at: 1 }),
        I('fig_cichlid-lakes.jpg', 'Rift-lake cichlids', { at: 2 })
      ],
      foot: [
        { text: 'Pharyngeal jaws: capture + processing split', at: 1 },
        { text: 'Species flocks in young lakes', at: 2 }
      ],
      notes: [
        "Oral jaws suck or bite prey; pharyngeal jaws (fused lower 5th ceratobranchials) crush and chew",
        "Separation of capture and processing: oral jaws free to specialize",
        "Rift lakes: Victoria (~500 species in ~15,000 years), Malawi (~800), Tanganyika (~250)",
        [
          "Repeated convergent forms in different lakes: scale-eaters, snail-crushers, algae scrapers"
        ],
        "Sexual selection on colour and courtship → rapid speciation",
        "Pictures: 2026 BIOL 440 slides (Lec07, slides 100–101)"
      ]
    }),

    K.plate('flatfish', 'Flatfish', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Carangiformes: Flatfish', facts: 'the eye that moved' },
      panels: [
        I('ph_flatfish.jpg', 'Flatfish'),
        I('fig_flatfish-fossils.jpg', 'Friedman 2008', { label: 'fossils: eye partway across', at: 1 })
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

    K.plate('swampeel', 'Swamp eels', {
      min: 2, mini: act('Acanthomorpha'),
      head: { name: 'Synbranchiformes: Swamp eels', facts: 'digging through dirt' },
      panels: [
        I('ph_swamp-eel.jpg', '_Monopterus_'),
        I('fig_swamp-eel-skull.jpg', '_Monopterus_ skull', { at: 1 })
      ],
      foot: [
        { text: 'Fossorial! Skin breathing' },
        { text: 'Thick, fused skull · big curved teeth', at: 1 },
        { text: 'Coronoid process!', at: 1 },
        { text: 'Same skull in every burrower', at: 2 }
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
        ]
      ]
    }),

    K.plate('shapes', 'Fish shapes', {
      min: 1.5,
      head: { name: 'Fish shapes and how they swim' },
      panels: [
        I('fig_swimming-modes.jpg', 'Undulation vs. oscillation by fin'),
        I('fig_body-shapes.jpg', 'Body shape and swimming', { at: 1 })
      ],
      foot: [
        { text: 'Undulate: body or one fin' },
        { text: 'Oscillate: tail only, body still', at: 0 },
        { text: 'Tall + flat: maneuver', at: 1 },
        { text: 'Tuna shape: sustained', at: 1 }
      ],
      notes: [
        "Undulation (wave along the body or a fin)",
        [
          "Trunk: hagfish, lampreys, eels",
          "Dorsal fin: _Gymnarchus_, bowfin; anal fin: electric eel; pectoral fin: rays"
        ],
        "Oscillation: tail beats, body rigid; jacks, tuna; efficient, sense organs steady",
        "Narrow caudal peduncle + forked tail: marathon swimmer; big tail: sprinter",
        "Deep, flat bodies: maneuver (reef fish, dories); streamlined: acceleration; tuna shape: cruising",
        "Same shapes recur in ichthyosaurs, dolphins, sharks",
        "Pictures: 2026 BIOL 440 slides (Lec07, slide 110)"
      ]
    }),

    K.plate('opah', 'Warm fish', {
      tier: 2, min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Lampriformes: Opah', facts: 'a warm-bodied ray-fin' },
      panels: [I('ph_opah.jpg', '_Lampris_'), I('fig_opah-rete.jpg', 'Wegner et al. 2015', { at: 1 })],
      notes: [
        "_Lampris guttatus_: whole-body endothermy (Wegner et al. 2015, _Science_)",
        "Counter-current retia in the gills keep muscle heat from being lost at the gills",
        "Tuna, billfish, lamnid sharks: regional endothermy only"
      ]
    }),

    K.plate('angler', 'Anglerfish', {
      tier: 2, min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Lophiiformes: Anglerfish' },
      panels: [I('ph_anglerfish.jpg', 'Rebikoff Foundation'), I('fig_anglerfish-male.jpg', 'Fused male (circled)', { at: 1 })],
      notes: [
        "Lure (illicium): first dorsal spine, often bioluminescent",
        "Deep-sea ceratioids: dwarf males fuse to females; shared circulation; male = gamete-producing organ",
        "Fused species have lost parts of the adaptive immune system (Swann et al. 2020)",
        "Batfish: walk on pectoral fins with an elbow-like joint"
      ]
    }),

    K.plate('mola', 'Odd shapes', {
      tier: 2, min: 1, mini: act('Acanthomorpha'),
      head: { name: 'Beloniformes · Tetraodontiformes' },
      panels: [I('ph_flyingfish.jpg', 'Flying fish', { label: 'flying fish: pelvic fins back' }), I('ph_mola.jpg', '_Mola_', { label: 'ocean sunfish', at: 1 })],
      notes: [
        "Flying fish: glide on enlarged pectoral fins; pelvic fins back in the ancestral position",
        "Halfbeaks: some internally fertilized and live-bearing",
        "_Mola_: heaviest bony fish (~2 t); no true caudal fin (clavus); eats jellyfish; seabirds pick off parasites",
        "Pufferfish: inflate with water; tetrodotoxin"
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

  window.DECK = { title: 'Actinopterygii', session: 50, minutes: 50, segments };
})();
