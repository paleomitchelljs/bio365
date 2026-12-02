/* Chondrichthyes (chimaeras, sharks, rays). Taught over lec12–lec17 (2026), mixed with organ-system
 * lectures (muscles, circulation, electroreception, hormones, reproduction); condensed here to one
 * ~50-min class at level 1.
 * From the 2026 BIOL 440 PowerPoint (Lec06_Chondrichthyes, with its paper figures: Didier 1987,
 * Wilga et al. 2007, Foster & Higham 2010), the 365 lectures 12–17 (2026), and the 440 lectures 20–21
 * and their notes.
 * Level 1: the tree, chimaera jaws and teeth, how a shark bites, teeth, the shark orders, ampullae and
 * hammerheads, squalene, urea, reproduction, countershading, batoid body plan, skates, electric
 * organs, sawfish vs. sawshark, crushers and filter feeders. Level 2 keeps the rest.
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;
  const ch = (hi) => ({ src: 'course:Chondrichthyes', hi });

  const SHARKS = `
Selachii | sharks
  Squalomorphi | dogfish sharks
    Hexanchiformes | six- & sevengills, frilled · ~7 sp
    .
      Squaliformes | dogfish, cookiecutter · ~130 sp
      .
        Squatiniformes | angel sharks · ~25 sp
        Pristiophoriformes | sawsharks · ~10 sp
  Galeomorphi | most sharks
    Heterodontiformes | horn sharks · 9 sp
    .
      Orectolobiformes | carpet, nurse, whale · ~45 sp
      .
        Lamniformes | white, mako, basking · ~16 sp
        Carcharhiniformes | ground sharks, hammerheads · ~290 sp`;
  const shark = (hi) => ({ src: SHARKS, hi });

  const PRACTICE = `
Gnathostomata
  Chondrichthyes
    ratfish
    Elasmobranchii
      Selachii
        Squalomorphi
          spiny dogfish
          angel shark
        Galeomorphi
          whale shark
          .
            great white
            hammerhead
      Batoidea
        skate
        .
          sawfish
          stingray
  perch`;

  const segments = [
    K.cover('Chondrichthyes', {
      pic: 'img/ph_white-shark.jpg', cap: '_Carcharodon carcharias_',
      notes: [
        "Sections: Holocephali · sharks · Batoidea",
        "Level 1 ≈ 50 min; in 2026 this ran over parts of six classes with the organ-system lectures",
        "Photo: 2026 BIOL 440 slides (Lec06, slide 88); source not recorded"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Chondrichthyes',
      steps: [{}, { hi: ['Gnathostomata'] }, { hi: ['Chondrichthyes'] }],
      notes: [
        "Gnathostomata: Chondrichthyes + Osteichthyes (living); placoderm grades on the stem",
        "Chondrichthyes ~1,300 species: ~55 chimaeras, ~550 sharks, ~650 batoids"
      ]
    }),

    K.tree('tree', 'Chondrichthyes (~1,300 sp)', {
      min: 2, src: 'course:Chondrichthyes', subs: true,
      steps: [{}, { hi: ['Holocephali'] }, { hi: ['Elasmobranchii'] }, { hi: ['Selachii', 'Batoidea'] }],
      marks: [
        { on: 'Chondrichthyes', text: 'Claspers', at: 0 },
        { on: 'Holocephali', text: 'Upper jaw fused, tooth plates', at: 1 },
        { on: 'Elasmobranchii', text: 'Gill slits open separately', at: 2 },
        { on: 'Batoidea', text: 'Gills ventral, fins fused to head', at: 3 }
      ],
      notes: [
        "Chondrichthyan synapomorphies",
        [
          "Prismatic (tessellated) calcified cartilage; bone lost",
          "Pelvic claspers in males: internal fertilization in every species",
          "Placoid scales (dermal denticles)"
        ],
        "Holocephali–Elasmobranchii split ~420 Ma: about four times older than human–cow (~100 Ma)",
        "Elasmobranchii: \"plate gill\"; gill rays kept (lost in living holocephalans)",
        "Selachii (sharks) and Batoidea (rays) are reciprocally monophyletic",
        [
          "Batoids are not derived from inside sharks"
        ],
        "Osteichthyes named for what they kept (bone); Chondrichthyes lost it"
      ]
    }),

    /* ============================================================ chimaeras */
    K.part('p-holo', 'Holocephali'),

    K.plate('chimaeras', 'Chimaeras', {
      min: 2, mini: ch('Holocephali'),
      head: { name: 'Holocephali (~55 sp)', facts: 'ratfish · elephant sharks · mostly deep water' },
      panels: [
        I('ph_ratfish.jpg', '_Hydrolagus colliei_', { label: 'Chimaeridae: ratfish' }),
        I('ph_Callorhinchus.jpg', '_Callorhinchus_', { label: 'Callorhinchidae: elephant shark', at: 1 }),
        I('ph_Rhinochimaera.jpg', 'Long-nosed chimaera', { label: 'Rhinochimaeridae: long nose', at: 1 })
      ],
      foot: [
        { text: 'Venomous dorsal spine', at: 2 },
        { text: 'Operculum over the gills', at: 2 },
        { text: 'Rat-like tail', at: 2 }
      ],
      notes: [
        "Three families: Callorhinchidae (plownose / elephant sharks), Rhinochimaeridae (long-nosed), Chimaeridae (shortnose, ratfish)",
        [
          "\"Rhino\" = nose (rhinoceros, rhinitis)"
        ],
        "~55 species; count uncertain (deep water, hard to sample)",
        "Fleshy operculum covers the gills: one external opening per side",
        "Mobile dorsal spine with a venom gland",
        "Lateral-line canals and electrosensory pits on the head; head shape varies with these senses",
        "_Callorhinchus milii_ (elephant shark): first chondrichthyan genome",
        "Photos: 2026 BIOL 440 slides (Lec06, slide 8); sources not recorded"
      ]
    }),

    K.plate('chimaera-skull', 'Chimaera jaws', {
      min: 2, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Skull' },
      panels: [
        I('ph_chimaera-toothplates.jpg', 'Grant Museum of Zoology', { label: 'vomerine, palatine, mandibular plates' }),
        M('722c63ce099a4632888bfdb23562befc', SF('Chimaera, Callorhinchidae', 'Florida Museum'), { label: 'skeleton', short: '_Callorhinchus_', at: 1, aspect: 2 }),
        I('ph_chimaera-tentaculum.jpg', 'Male ratfish', { label: 'tentaculum on the head', at: 3 })
      ],
      foot: [
        { text: 'Tooth plates: crushers' },
        { text: 'Upper jaw fused to the braincase', at: 1 },
        { text: '("holo-cephali": whole head)', at: 2 },
        { text: 'Tentaculum in males', at: 3 }
      ],
      notes: [
        "Six ever-growing tooth plates: two pairs upper (vomerine, palatine), one pair lower (mandibular); no tooth replacement",
        "Durophagous: crabs, clams, snails",
        "Holostylic suspension: palatoquadrate fused to the neurocranium (as in tetrapods, convergently)",
        "Holocephali = \"whole head\"",
        "Males: frontal tentaculum (clasping organ on the forehead), prepelvic tenacula, pelvic claspers",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('chimaera-muscles', 'Chimaera jaw muscles', {
      tier: 2, min: 1.5, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Jaw muscles', facts: '_Hydrolagus_' },
      panels: [I('fig_Hydrolagus-jaw-muscles.jpg', 'Didier 1987')],
      foot: [{ text: 'Keep every jaw-opening connection' }],
      side: true,
      notes: [
        "Didier 1987: _Hydrolagus colliei_ cranial muscles",
        "Jaw openers: coracomandibularis (jaw to chest) and mandibulohyoideus (jaw to hyoid) both kept",
        [
          "Osteichthyans lose the jaw–chest connection; elasmobranchs lose the jaw–hyoid connection",
          "Chimaeras: likely the ancestral set"
        ],
        "Adductor mandibulae anterior and posterior; tendon twists"
      ]
    }),

    K.plate('ratfish-swim', 'Flying through water', {
      min: 1.5, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Pectoral fin swimmers' },
      panels: [
        I('fig_ratfish-labelled.jpg', 'Ratfish'),
        I('fig_ratfish-swimming.jpg', 'Foster & Higham 2010', { at: 1 })
      ],
      foot: [
        { text: 'Big pectorals do the pushing' },
        { text: 'Tail: skinny, not the motor', at: 1 },
        { text: 'Convergent with rays', at: 2 }
      ],
      notes: [
        "Front-powered: flap the pectoral fins, like a bird",
        "Foster & Higham 2010: pectoral abductor : adductor mass ratio in ratfish vs. dogfish",
        "Sharks are the odd ones out: chimaeras and batoids both swim with pectorals, independently",
        "Swimming modes: anguilliform (whole body) → subcarangiform → thunniform (tail only); appendage propulsors (undulatory or oscillatory fins)"
      ]
    }),

    /* ============================================================ sharks */
    K.part('p-sharks', 'Selachii'),

    K.tree('shark-tree', 'Sharks (~550 sp)', {
      min: 2, src: SHARKS, subs: true,
      steps: [{}, { hi: ['Squalomorphi'] }, { hi: ['Galeomorphi'] }, { hi: ['Carcharhiniformes'] }],
      notes: [
        "Squalomorphi (dogfish sharks): the spiny dogfish in lab; \"weird\" sharks",
        "Galeomorphi: most of what people picture as a shark",
        "Carcharhiniformes: a little over half of all sharks (\"shark-shaped sharks\"); nictitating membrane",
        "Rostrum in front of the nasal capsules: the pointed shark snout",
        "Order counts: 2026 BIOL 440 slides (Lec06, slide 144); Echinorhiniformes (bramble sharks) omitted"
      ]
    }),

    K.plate('jaws', 'Shark jaws', {
      min: 2.5, mini: shark('Selachii'),
      head: { name: 'Sharks: Jaw muscles', facts: 'neither jaw attached to the braincase' },
      panels: [
        I('fig_shark-jaw-muscles.jpg', 'Shark jaw muscles'),
        M('1f24fe1c8722482c9ec5d9079bc2c42b', SF('Dogfish Shark Braincase & Jaws (Annotated)', '3danatomystudios'), { label: 'dogfish braincase + jaws', short: 'Dogfish braincase and jaws', at: 1 })
      ],
      foot: [
        { text: 'Palatoquadrate + Meckel\'s cartilage: free', at: 1 },
        { text: 'Preorbitalis: upper jaw forward', m: 'a1', at: 2 },
        { text: 'Coracomandibularis: lower jaw down', m: 'hb', at: 2 },
        { text: 'Adductor mandibulae: shut', m: 'a1', at: 3 }
      ],
      notes: [
        "Upper jaw (palatoquadrate) and lower jaw (Meckel's cartilage): gill arch 1; not fused to the chondrocranium (ancestral gnathostome condition)",
        "Hyomandibula (arch 2) braces the jaw joint against the braincase (hyostyly)",
        "Preorbitalis: back of the upper jaw to in front of the eye; protrudes and twists the upper jaw (arch 1, CN V)",
        "Levator palatoquadrati, levator hyomandibulae: antagonists that retract",
        "Coracomandibularis: lower jaw to the coracoid; opens (hypobranchial)",
        "Cucullaris: pulls the head back (→ trapezius)",
        "Model: 3danatomystudios (Sketchfab)"
      ]
    }),

    K.plate('bite', 'How a shark bites', {
      min: 2, mini: shark('Selachii'),
      head: { name: 'Sharks: Bite vs. suction' },
      panels: [
        I('fig_bite-suction.jpg', 'Wilga et al. 2007'),
        I('fig_shark-feeding-phases.jpg', 'Wilga et al. 2007', { at: 2 })
      ],
      foot: [
        { text: 'Open big' },
        { text: 'Throw the jaws forward', at: 1 },
        { text: 'Snap, water pushes prey in', at: 2 },
        { text: 'Retract', at: 3 }
      ],
      notes: [
        "Wilga et al. 2007: biters (long jaws, short labial cartilage) vs. suction feeders (short jaws, large labial cartilages; nurse shark, wobbegong)",
        "Phases: resting → expansive (coracomandibularis, coracohyoideus open; epaxials lift the head) → compressive (adductors close; preorbitalis protrudes)",
        "Protrusion: jaws close around the prey so water is pushed past it into the mouth",
        "Jaws protrude because they are a free gill arch; no reason for the biting part and the thinking part to be joined",
        "Viper shark (_Trigonognathus_), goblin shark: extreme protrusion",
        "Hyoid helps open the jaw: recurs all semester"
      ]
    }),

    K.plate('teeth', 'Teeth', {
      min: 2, mini: shark('Selachii'),
      head: { name: 'Teeth!', facts: 'tooth whorls' },
      panels: [
        I('fig_tooth-whorl.jpg', 'Joshua K. Moyer', { label: 'functional + replacement teeth' }),
        M('a74fb3f4ea3c494db02617dab5fbd3ef', SF('White Shark Jaw', 'Auckland Museum', 'CC BY 4.0'), { label: 'white shark jaw', short: 'White shark jaw', at: 1 })
      ],
      foot: [
        { text: 'Rows of replacements behind each tooth' },
        { text: 'A conveyor belt: shed constantly', at: 1 },
        { text: 'Teeth ≈ placoid scales', at: 2 }
      ],
      notes: [
        "Teeth form in a groove inside the jaw and move outward: tooth files",
        "Replacement every few days to weeks; thousands in a lifetime; fossil teeth abundant",
        "Teeth and placoid scales: same tissues (dentine, enameloid, pulp); denticles can be tooth-like in the mouth",
        "Polyphyodont (unlimited replacement); mammals diphyodont",
        "Pacific islanders (Kiribati): weapons edged with shark teeth",
        "Model: Auckland Museum (Sketchfab), CC BY 4.0"
      ]
    }),

    K.plate('galeo', 'Galeomorphs', {
      min: 2, mini: shark('Galeomorphi'),
      head: { name: 'Galeomorphi', facts: 'most sharks' },
      panels: [
        I('ph_horn-shark.jpg', '_Heterodontus_', { label: 'Heterodontiformes: horn shark' }),
        I('ph_whale-shark.jpg', '_Rhincodon_', { label: 'Orectolobiformes: whale shark', at: 1 }),
        I('ph_basking-shark.jpg', '_Cetorhinus_', { label: 'Lamniformes: basking shark', at: 2 }),
        I('ph_carcharhinid.jpg', 'Requiem shark', { label: 'Carcharhiniformes', at: 3 })
      ],
      foot: [
        { text: 'Spiral egg case' },
        { text: 'Carpet patterns · filter feeding', at: 1 },
        { text: 'Mackerel sharks: warm muscle', at: 2 },
        { text: 'Shark-shaped sharks', at: 3 }
      ],
      rows: [2, 2],
      notes: [
        "Heterodontiformes (9 _Heterodontus_): spines before both dorsals; corkscrew egg cases; molar-like back teeth",
        "Orectolobiformes (carpet sharks): nurse sharks, wobbegongs (ambush on the bottom), whale shark",
        [
          "Whale shark: largest fish (~18 m); filter feeder, the ancestral chordate way of life at giant size"
        ],
        "Lamniformes (~16): white, mako, thresher, basking, megamouth, goblin, sand tiger",
        [
          "Regional endothermy: retia keep muscle, eyes and brain warm (white, mako, salmon shark)",
          "Basking shark: filter feeder; megamouth: known mostly from dead specimens"
        ],
        "Carcharhiniformes (~290): requiem, tiger, catsharks, hammerheads; nictitating membrane",
        "Photos: 2026 BIOL 440 slides (Lec06, slides 86–93); sources not recorded"
      ]
    }),

    K.plate('ampullae', 'Ampullae', {
      min: 2, mini: shark('Carcharhiniformes'),
      head: { name: 'Ampullae of Lorenzini', facts: 'why hammerheads?' },
      panels: [
        I('fig_ampulla.jpg', 'Ampulla of Lorenzini', { label: 'pore → jelly canal → ampulla' }),
        I('fig_hammerhead-ampullae.jpg', 'Pore distribution', { at: 1 }),
        M('4648f3584da840b3bfd6b1c317891462', SF('Great Hammerhead Skull, Sphyrnidae', 'Florida Museum'), { label: 'cephalofoil', short: 'Hammerhead skull', at: 2 })
      ],
      foot: [
        { text: 'Electroreceptors: all sharks' },
        { text: 'From the lateral line', at: 0 },
        { text: 'Wide head: spread out the pores', at: 1 },
        { text: 'Triangulate the source', at: 2 }
      ],
      notes: [
        "Ampullae of Lorenzini: skin pore → canal of conductive jelly → ampulla lined with hair-cell receptors; lateral-line nerves",
        "Detect weak fields from muscle and gill activity of prey buried in sand",
        "Electroreception: ancestral for vertebrates; lost in most teleosts, frogs, amniotes; regained in some teleosts and monotremes",
        "Hammerheads (Sphyrnidae, ~9 sp): cephalofoil; more pores spread over a wider head",
        [
          "Kajiura & Holland 2002: per-pore sensitivity like other sharks; wider search swath and better turning onto prey"
        ],
        "Eyes at the tips: wider binocular overlap in front",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('squalo', 'Squalomorphs', {
      min: 2, mini: shark('Squalomorphi'),
      head: { name: 'Squalomorphi', facts: 'squalomorphs are weird' },
      panels: [
        I('ph_sevengill.jpg', '_Notorynchus_', { label: 'Hexanchiformes: sevengill' }),
        I('ph_angel-shark.jpg', '_Squatina_', { label: 'Squatiniformes: angel shark', at: 1 }),
        I('ph_sawshark-vs-sawfish.jpg', '_Pristiophorus_', { label: 'Pristiophoriformes: sawshark', at: 2 })
      ],
      foot: [
        { text: 'Six or seven gill slits!' },
        { text: 'A shark doing a ray impression', at: 1 },
        { text: 'Saw + barbels, gills on the side', at: 2 }
      ],
      notes: [
        "Ancestral vertebrate: 7 arches; jaw (1) + hyoid (2) leave 5 gill arches in gnathostomes",
        [
          "Hexanchiformes: 6 (_Hexanchus_, _Chlamydoselachus_) or 7 (_Heptranchias_, _Notorynchus_) gill slits; one dorsal fin",
          "Extra arches are rare; the group is named for it"
        ],
        "Squaliformes: spiny dogfish (lab), lanternsharks, sleeper sharks, cookiecutter",
        "Angel sharks: flattened ambush predators; lower caudal lobe longer than upper; gills still lateral",
        "Sawsharks: deep sea, small; rostral barbels; gills on the side",
        "Photos: 2026 BIOL 440 slides (Lec06, slides 98–100); sources not recorded"
      ]
    }),

    K.plate('cookie', 'Cookiecutter', {
      tier: 2, min: 1.5, mini: shark('Squaliformes'),
      head: { name: 'Squaliformes: Cookiecutter shark' },
      panels: [
        I('ph_cookiecutter-mouth.jpg', '_Isistius_', { label: 'lower teeth: one row' }),
        I('ph_cookiecutter-bite.jpg', 'Seal with cookiecutter wounds', { at: 1 })
      ],
      foot: [{ text: 'Whole lower row shed at once' }, { text: 'Takes a plug and swims off', at: 1 }],
      notes: [
        "_Isistius brasiliensis_: ~50 cm; bites plugs from whales, seals, tuna, submarines' sonar domes",
        "Lower teeth fused into a single saw-like row, shed and swallowed as a block",
        "Bioluminescent belly with a dark collar"
      ]
    }),

    K.plate('frilled', 'Frilled shark', {
      tier: 2, min: 1, mini: shark('Hexanchiformes'),
      head: { name: 'Hexanchiformes: Frilled shark' },
      panels: [I('ph_frilled-shark.jpg', '_Chlamydoselachus_'), I('fig_filter-feeders.jpg', 'Filter-feeding sharks to scale', { at: 1 })],
      notes: [
        "_Chlamydoselachus anguineus_: six frilly gill slits; deep sea; eats squid",
        "Filter feeders: whale, basking, megamouth sharks; manta rays (convergent)"
      ]
    }),

    K.plate('lamniforms', 'Odd lamniforms', {
      tier: 2, min: 1.5, mini: shark('Lamniformes'),
      head: { name: 'Lamniformes & co.', facts: 'jaws thrown far forward' },
      panels: [
        I('ph_goblin-shark.jpg', '_Mitsukurina_', { label: 'goblin shark' }),
        I('ph_megamouth.jpg', '_Megachasma_', { label: 'megamouth', at: 1 }),
        I('ph_viper-shark.jpg', '_Trigonognathus_', { label: 'viper shark (Squaliformes)', at: 2 })
      ],
      notes: [
        "Goblin shark: jaws protrude far beyond the snout in a strike",
        "Megamouth: filter feeder; known mostly from stranded or bycaught specimens; stomach contents and a big mouth",
        "Viper shark: squaliform with extreme jaw protrusion",
        "Photos: 2026 BIOL 440 slides (Lec06, slides 89–92, 108); sources not recorded"
      ]
    }),

    K.plate('warm', 'Warm sharks', {
      tier: 2, min: 1,
      head: { name: 'Fish circulation: warm-blooded!' },
      panels: [I('fig_endothermy.jpg', 'Endothermy in fishes')],
      side: true,
      notes: [
        "Regional endothermy: lamnid sharks, threshers, tuna, billfish (eye and brain heaters); opah whole-body",
        "Counter-current retia mirabilia keep heat made by red muscle from leaving at the gills",
        "Warm-bloodedness has evolved many times, not only in birds and mammals",
        "Figure: 2026 BIOL 440 slides (Lec06, slide 49)"
      ]
    }),

    K.plate('liver', 'Floating', {
      min: 1.5,
      head: { name: 'Superlight squalene oil in liver' },
      panels: [
        I('ph_shark-liver.jpg', 'Canadian Shark Research Lab 2003'),
        I('ph_squalene-jar.jpg', 'Shark liver oil', { at: 1 })
      ],
      foot: [{ text: 'No swim bladder' }, { text: 'Huge, oily liver', at: 1 }, { text: 'Squalene: light + smelly', at: 1 }],
      notes: [
        "No gas bladder; lift from an oil-filled liver and fins",
        "Liver up to ~25% of body mass in some species (basking shark)",
        "Squalene: hydrocarbon, density ~0.86 g/cm³; non-polar, hard to clean up",
        "Spiral valve intestine",
        "Figure: 2026 BIOL 440 slides (Lec06, slide 70)"
      ]
    }),

    K.plate('urea', 'Salt balance', {
      min: 1.5,
      head: { name: 'Elasmobranch osmoregulation', facts: 'in seawater' },
      panels: [I('fig_shark-osmoregulation.jpg', 'Elasmobranch osmoregulation')],
      foot: [{ text: 'Keep urea + TMAO in the blood' }, { text: 'Rectal gland dumps salt', at: 1 }],
      side: true,
      notes: [
        "Osmoconformers: body fluids ~1,000–1,100 mOsm/kg, about seawater",
        "Urea retained by kidney and gills; TMAO counteracts urea's effect on proteins",
        "Rectal gland: excretes NaCl into the rectum",
        "Freshwater elasmobranchs (river stingrays, bull sharks in rivers): less urea",
        "Figure: 2026 BIOL 440 slides (Lec06, slide 56)"
      ]
    }),

    K.plate('repro', 'Reproduction', {
      min: 2.5,
      head: { name: 'Chondrichthyes: Reproduction', facts: 'all internal fertilization' },
      panels: [
        I('fig_chond-reproduction.jpg', 'Reproductive modes on the shark tree'),
        I('fig_uterine-cannibalism.jpg', 'Embryos in the uterus', { at: 2 }),
        M('7de433e289a145febef0e3181ac5dfdd', SF('Spiny Dogfish Fetus Yolk Sac, Squalidae', 'Florida Museum'), { label: 'dogfish pup + yolk sac', short: 'Dogfish pup and yolk sac', at: 1 })
      ],
      foot: [
        { text: 'Claspers: modified pelvic fins' },
        { text: 'Eggs or live birth', at: 1 },
        { text: 'Yolk · eggs · siblings · placenta', at: 2 }
      ],
      notes: [
        "Every chondrichthyan: internal fertilization with claspers",
        "Oviparous: chimaeras, skates, horn sharks, many catsharks (egg cases: \"mermaid's purses\")",
        "Viviparous (most sharks and rays): live birth evolved ~9 times in chondrichthyans",
        [
          "Yolk-sac viviparity (spiny dogfish: ~2-year gestation)",
          "Oophagy: embryos eat unfertilized eggs (lamniforms)",
          "Embryophagy: sand tiger embryos eat siblings",
          "Placental: hammerheads, requiem sharks (yolk-sac placenta)",
          "Histotrophy: uterine milk (stingrays)"
        ],
        "Static (yolk only) vs. dynamic (mother supplies during development) nutrition",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('vivi', 'Live birth', {
      tier: 2, min: 1,
      head: { name: 'Live birth is common' },
      panels: [I('fig_viviparity-origins.jpg', 'Origins of viviparity')],
      side: true,
      notes: [
        "Independent origins of viviparity: chondrichthyans ~9, ray-finned fishes ~14, amphibians ~8, squamates ~115, mammals 1",
        "Figure: 2026 BIOL 440 slides (Lec06, slide 82), from _Nature Ecology & Evolution_ 2017"
      ]
    }),

    K.plate('counter', 'Countershading', {
      min: 1.5,
      head: { name: 'Countershading' },
      panels: [
        I('ph_white-shark.jpg', 'Pelagic', { label: 'dark top, white belly' }),
        I('ph_wobbegong.jpg', 'Benthic', { label: 'mottled: lives on the bottom', at: 1 })
      ],
      foot: [{ text: 'Countershaded → pelagic' }, { text: 'Mottled → on the bottom', at: 1 }],
      notes: [
        "Looking down: dark water; a dark back blends in",
        "Looking up: bright surface; a white belly blends in",
        "Pelagic (water column) animals countershaded; benthic ones mottled and brown",
        "Shark, tuna, penguin, many others"
      ]
    }),

    /* ============================================================ batoids */
    K.part('p-rays', 'Batoidea'),

    K.plate('batoid', 'Batoid body', {
      min: 2, mini: ch('Batoidea'),
      head: { name: 'Batoidea (~650 sp)', facts: 'skates, torpedoes, sawfish, guitarfish, rays' },
      panels: [
        I('fig_batoid-tree.jpg', 'Batoid tree'),
        I('fig_stingray-labelled.jpg', 'Stingray, dorsal and ventral', { at: 1 })
      ],
      foot: [
        { text: 'Pectoral fins fused to the head', at: 1 },
        { text: 'Gills + mouth ventral', at: 1 },
        { text: 'Spiracle + eyes on top', at: 2 }
      ],
      notes: [
        "Batoids: about half of all chondrichthyans",
        "Rajidae and relatives = skates; Myliobatiformes = stingrays, eagle rays, mantas; Torpediniformes = electric rays; guitarfish and sawfish",
        "Shark → ray: gills to the bottom, pectorals widened and fused to the head, tail reduced",
        "Spiracle on top draws water in; out through the ventral gills; no mud in the mouth",
        "Propulsion by the pectorals (undulating or flapping); tail used mostly by guitarfish and sawfish",
        "Figures: 2026 BIOL 440 slides (Lec06, slides 116, 121)"
      ]
    }),

    K.plate('skates', 'Skates', {
      min: 2, mini: ch('Batoidea'),
      head: { name: 'Rajidae: The Skates' },
      panels: [
        I('fig_stingray-vs-skate.jpg', 'Stingray vs. skate'),
        I('fig_skate-walking.jpg', 'Skate walking', { at: 1 })
      ],
      foot: [
        { text: 'Two dorsal fins on the tail' },
        { text: 'Walk on the pelvic fins!', at: 1 },
        { text: 'Lay eggs', at: 2 }
      ],
      notes: [
        "Skate vs. stingray: two small dorsal fins on a thick tail; no stinging spine",
        "Bipedal walking: alternating \"punting\" with a modified pelvic fin lobe; first bipedal vertebrates in the course",
        [
          "Propulsive phase pushes off the bottom; recovery phase swings forward",
          "Jung et al. 2018 (_Leucoraja erinacea_): same motor-neuron genetic program as tetrapod limbs"
        ],
        "Oviparous: egg cases (mermaid's purses)",
        "Weak electric organ in the tail (see next slide)"
      ]
    }),

    K.plate('electric', 'Electric organs', {
      min: 2.5, mini: ch('Batoidea'),
      head: { name: 'Torpediniformes: Electric rays' },
      panels: [
        I('fig_torpedo-diversity.jpg', 'Torpedo rays'),
        I('fig_torpedo-organ.jpg', '_Torpedo_ and _Raja_ electric organs', { at: 1 }),
        M('6d7ef423f34b4f18a5bf89865378a52b', SF('Eyed Electric Ray CT Scan, Torpedinidae', 'Florida Museum'), { label: 'organs beside the head', short: 'Electric ray CT', at: 2 })
      ],
      foot: [
        { text: 'Stacks of electrocytes = batteries in series', at: 1 },
        { text: 'From gill-arch muscle: CN VII, IX, X', m: 'a3', at: 2 },
        { text: 'Skates: weak organ in the tail', m: 'hypax', at: 3 }
      ],
      notes: [
        "Electric organs in vertebrates: modified muscle (one exception: neural, in apteronotid knifefish)",
        "_Torpedo_: paired kidney-shaped organs beside the head; columns of electrocytes",
        [
          "Up to ~200 V (_Tetronarce nobiliana_)",
          "_T. californica_ jumps over prey, emitting trains of discharges"
        ],
        "Innervated by cranial nerves VII, IX, X; electrocytes derived from branchial muscles of arches 2–5",
        "Skates: tail organ from modified hypaxial muscle; weak, poorly synchronized discharges; communication",
        "Torpedo: the name of the underwater missile comes from these rays",
        "Electric fish zap things much smaller than themselves",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('saw', 'Sawfish', {
      min: 1.5, mini: ch('Batoidea'),
      head: { name: 'Pristidae: Sawfish', facts: 'not a sawshark' },
      panels: [
        I('ph_sawfish.jpg', '_Pristis_', { label: 'sawfish: a ray' }),
        I('ph_sawfish-rostrum.jpg', 'Sawfish rostrum', { at: 1 })
      ],
      foot: [
        { text: 'Gills on the bottom → ray' },
        { text: 'No barbels, much bigger', at: 1 },
        { text: 'Saw evolved twice', at: 1 }
      ],
      notes: [
        "Pristidae: 5 species, to ~7 m; coastal and estuarine; critically endangered",
        "Saw: rostrum with tooth-like denticles; slashes fish, senses prey (ampullae on the saw; Wueringer et al. 2011)",
        "Sawshark (Pristiophoridae): small, deep, rostral barbels, lateral gills",
        "Convergent saws in sharks and rays"
      ]
    }),

    K.plate('rays', 'Crushers and filterers', {
      min: 2, mini: ch('Batoidea'),
      head: { name: 'Myliobatiformes: Rays' },
      panels: [
        I('ph_eagle-ray-jaws.jpg', 'Eagle ray jaws', { label: 'crushing tooth pavement' }),
        I('ph_manta.jpg', '_Mobula_', { label: 'manta', at: 1 }),
        I('ph_gill-rakers.jpg', 'Manta gill rakers', { at: 2 })
      ],
      foot: [
        { text: 'Durophagy: blunt, packed teeth' },
        { text: 'Mantas: filter feeders', at: 1 },
        { text: 'Self-cleaning gill filters', at: 2 }
      ],
      notes: [
        "Duro = hard: eating shelled prey (clams, crabs)",
        "Eagle and cownose rays: flat tooth plates in a pavement; calcified jaws braced",
        "Chimaeras crush with tooth plates too; crushing dentition evolves many times",
        "Mantas (_Mobula_, to ~7 m wide): filter-feed plankton",
        "Divi et al. 2018: gill-raker lobes create vortices that ricochet particles toward the oesophagus; the filter does not clog",
        "Stingrays: venomous tail spine; freshwater stingrays (Potamotrygonidae) in South America; giant freshwater stingray (_Urogymnus polylepis_) ~250 kg"
      ]
    }),

    K.plate('guitar', 'Guitarfish', {
      tier: 2, min: 1, mini: ch('Batoidea'),
      head: { name: 'Rhinobatidae: Guitarfish', facts: 'rays doing a shark impression' },
      panels: [I('ph_guitarfish.jpg', 'Guitarfish')],
      foot: [{ text: 'Swim with the tail' }, { text: 'Gills still ventral' }],
      notes: ["Bottom-dwelling, shallow, sometimes brackish", "Tail-powered like a shark; ventral gills mark it a ray"]
    }),

    K.plate('electro-tree', 'Electroreception on the tree', {
      tier: 2, min: 1,
      head: { name: 'Electroreception: gained and lost' },
      panels: [I('fig_electroreception-tree.jpg', 'Electroreception across vertebrates')],
      side: true,
      notes: [
        "Blue: present; red: lost",
        "Present ancestrally (lampreys, chondrichthyans, bichirs, sturgeons, lungfish, coelacanth, salamanders, caecilians)",
        "Lost in Neopterygii and amniotes; regained in some teleosts (catfish, knifefish, mormyrids) and monotremes"
      ]
    }),

    /* ============================================================ review */
    K.clues('pairs', 'Smallest clade?', {
      min: 1.5,
      rows: [
        { c: ['ratfish + skate'], a: 'Chondrichthyes' },
        { c: ['skate + great white'], a: 'Elasmobranchii' },
        { c: ['angel shark + hammerhead'], a: 'Selachii' },
        { c: ['sawfish + stingray'], a: 'Batoidea' },
        { c: ['stingray + perch'], a: 'Gnathostomata' }
      ],
      notes: ["Angel sharks and sawsharks: sharks, despite the flat or sawed look", "Sawfish: ray"]
    }),

    K.clues('giveaway', 'Key traits for identification', {
      min: 2.5,
      rows: [
        { c: ['Claspers', 'Placoid scales', 'Cartilage skeleton'], a: 'Chondrichthyes' },
        { c: ['Upper jaw fused', 'Tooth plates', 'Operculum', 'Tentaculum'], a: 'Holocephali' },
        { c: ['6–7 gill slits'], a: 'Hexanchiformes' },
        { c: ['Wide head, many ampullae'], a: 'hammerheads' },
        { c: ['Gills ventral', 'Pectorals fused to head'], a: 'Batoidea' },
        { c: ['Two dorsal fins on the tail', 'Walks'], a: 'skates', more: true },
        { c: ['Saw + barbels + lateral gills'], a: 'sawshark' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '10 tips · 9 nodes' },
      panels: [],
      foot: ['stingray', 'whale shark', 'perch', 'angel shark', 'ratfish', 'hammerhead', 'skate', 'spiny dogfish', 'sawfish', 'great white'].map((text) => ({ text })),
      notes: ["10 tips · 9 nodes", "Answer on the next slide"]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Chondrichthyes'] }, { hi: ['Selachii'] }, { hi: ['Batoidea'] }],
      notes: [
        "perch: outgroup (Osteichthyes)",
        "ratfish sister to Elasmobranchii",
        "Squalomorphi: dogfish + angel shark; Galeomorphi: whale shark + (great white + hammerhead)",
        "Batoidea: skate, then sawfish + stingray"
      ]
    }),

    K.models('models', '3D models', { notes: ["All 3D models in the deck, live (Sketchfab; needs the network)"] })
  ];

  window.DECK = { title: 'Chondrichthyes', session: 50, minutes: 50, segments };
})();
