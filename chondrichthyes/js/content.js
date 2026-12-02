/* Chondrichthyes (chimaeras, sharks, rays). Taught over lec12–lec17 (2026), mixed with the organ-system
 * lectures (muscles, circulation, breathing, salt balance, senses, gut, hormones, reproduction) that the
 * PowerPoint carries in its middle.
 * Follows the 2026 BIOL 440 PowerPoint (Lec06_Chondrichthyes, with its paper figures: Didier 1987,
 * Wilga et al. 2007, Foster & Higham 2010) slide for slide, in its order; runs of slides that add one
 * picture at a time are one slide with builds here. Also from the 365 lectures 12–17 (2026) and the
 * 440 lectures 20–21 and their notes.
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;
  const ch = (hi) => ({ src: 'course:Chondrichthyes', hi });
  const L6 = (s) => `Picture${/[–,]/.test(String(s)) ? 's' : ''}: 2026 BIOL 440 slides (Lec06, slide${/[–,]/.test(String(s)) ? 's' : ''} ${s}); source not recorded`;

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
        "Sections: muscles · Holocephali · Elasmobranchii and the organ systems · shark orders · Batoidea",
        "In 2026 this ran over parts of six classes with the organ-system lectures",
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

    /* ============================================================ muscles */
    K.grid('muscle-blocks', 'Muscles by block', {
      min: 3, reveal: 'row',
      head: ['block', 'what it moves', 'becomes'],
      rows: [
        ['Eye', 'Eye (III, IV, VI)', 'Extraocular muscles'],
        ['Trigeminal', 'Head-to-jaw', 'Adductor mandibulae'],
        ['Facial', 'Jaw-to-throat', 'Hyoid group · facial expression'],
        ['IX + X', 'Gills', 'Branchial · throat muscles'],
        ['Epaxial', 'Trunk, above', 'Erector spinae'],
        ['Hypaxial', 'Trunk, below', 'Intercostals · fins + limbs']
      ],
      notes: [
        "Facial block also: depressor mandibulae / digastric, stapedius, sphincter colli",
        "Head muscles grouped by the arch or block they come from, and so by their nerve",
        [
          "Eye block: III, IV, VI · trigeminal block (arch 1): V · facial block (arch 2): VII · arches 3+: IX, X"
        ],
        "Trunk: each somite split by a horizontal septum into epaxial (above) and hypaxial (below) in gnathostomes",
        "All a muscle can do is pull; action follows from origin and insertion",
        "2026 BIOL 440 slides (Lec06, slide 2)"
      ]
    }),

    K.plate('muscle-time', 'Muscle time', {
      min: 1.5,
      head: { name: 'Muscle Time!', facts: "they're coming…" },
      panels: [I('fig_muscle-blocks.jpg', 'Muscle groups across vertebrates')],
      side: true,
      foot: [
        { text: 'Eye-to-skull · head-to-jaw' },
        { text: 'Jaw-to-throat · throat-to-trunk', at: 1 },
        { text: 'Trunk-to-trunk · limbs', at: 2 }
      ],
      notes: [
        "Eye-to-skull: extraocular · head-to-jaw: adductor mandibulae",
        "Jaw-to-throat: interhyoideus, depressor mandibulae and co.; facial muscles (mammals)",
        "Throat-to-trunk/limb: cucullaris and SCM (sternocleidomastoid); coracomandibularis and friends",
        "Trunk-to-trunk: epaxials, intercostals; limbs",
        L6(3)
      ]
    }),

    K.plate('vert-tree', 'Where chondrichthyans sit', {
      min: 1,
      head: { name: 'Cyclostomata · Chondrichthyes · Osteichthyes' },
      panels: [I('fig_vert-tree-chond.jpg', 'Living vertebrate groups')],
      side: true,
      notes: [
        "Living gnathostomes: Chondrichthyes (Holocephali + Elasmobranchii) and Osteichthyes",
        "Cyclostomata (hagfish + lampreys) sister to gnathostomes",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 4, 32–33)"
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
        "Selachii (sharks) and Batoidea (rays) are reciprocally monophyletic",
        "Osteichthyes named for what they kept (bone); Chondrichthyes lost it"
      ]
    }),

    /* ============================================================ chimaeras */
    K.part('p-holo', 'Holocephali'),

    K.plate('holo-time', 'Chimaeras through time', {
      min: 1.5, mini: ch('Holocephali'),
      head: { name: 'Holocephali or Chimaeriformes', facts: '"ratfish", "elephant shark" · mostly deep water' },
      panels: [I('fig_chimaera-timetree.jpg', 'Chondrichthyan time tree')],
      side: true,
      foot: [
        { text: 'A few dozen living species' },
        { text: 'Callorhinchidae + Rhinochimaeridae + Chimaeridae', at: 1 }
      ],
      notes: [
        "The slide says 39 living species; current counts are ~55 (deep water, hard to sample; count uncertain)",
        "Three families: Callorhinchidae (plownose / elephant sharks), Rhinochimaeridae (long-nosed), Chimaeridae (shortnose, ratfish)",
        [
          "\"Rhino\" = nose (rhinoceros, rhinitis)"
        ],
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 5–6)"
      ]
    }),

    K.plate('holo-fossils', 'Chimaera fossils', {
      min: 1, mini: ch('Holocephali'),
      head: { name: 'Chimaera fossils through time' },
      panels: [I('ph_chimaera-fossil.jpg', 'Fossil holocephalan'), I('ph_chimaera-fossil-2.jpg', 'Fossil holocephalan')],
      notes: [
        "Holocephalans much more diverse in the Carboniferous than today",
        "Fossil chimaeras: mostly tooth plates and fin spines; whole bodies rare",
        L6(7)
      ]
    }),

    K.plate('chimaeras', 'Chimaeras', {
      min: 2, mini: ch('Holocephali'),
      head: { name: 'Modern diversity of chimaeras' },
      panels: [
        I('ph_ratfish.jpg', '_Hydrolagus colliei_', { label: 'Chimaeridae: ratfish' }),
        I('ph_chimaera-deep.jpg', 'Deep-water chimaera'),
        I('ph_Callorhinchus.jpg', '_Callorhinchus_', { label: 'Callorhinchidae: elephant shark', at: 1 }),
        I('ph_Rhinochimaera.jpg', 'Long-nosed chimaera', { label: 'Rhinochimaeridae: long nose', at: 1 }),
        I('fig_ratfish-labelled.jpg', 'Ratfish, labelled', { at: 2 })
      ],
      foot: [
        { text: 'Operculum over the gills', at: 2 },
        { text: 'Rat-like tail', at: 2 }
      ],
      notes: [
        "Fleshy operculum covers the gills: one external opening per side",
        "_Callorhinchus milii_ (elephant shark): first chondrichthyan genome",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 8–9); sources not recorded"
      ]
    }),

    K.plate('chimaera-spine', 'Poisonous spine', {
      min: 1, mini: ch('Holocephali'),
      head: { name: 'Modern diversity of chimaeras', facts: 'poisonous spine' },
      panels: [I('fig_ratfish-dissection.jpg', 'Female rabbit fish (_Chimaera monstrosa_), dissected')],
      side: true,
      notes: [
        "Mobile dorsal spine (m.d.s.) in front of the first dorsal fin, with a venom gland",
        "Labels: a anus, d.f dorsal fins, k kidney, l liver, p pancreas, p.f pelvic fins, s spleen, s.c spiral colon, s.l sensory line, st stomach",
        "Stomach absent in chimaeras in the functional sense: no gastric glands",
        L6(10)
      ]
    }),

    K.plate('chimaera-heads', 'Head shape', {
      min: 1.5, mini: ch('Holocephali'),
      head: { name: 'Head shape varies…', facts: '…as a function of sense' },
      panels: [
        I('fig_chimaera-heads.jpg', 'Chimaera heads'),
        I('fig_chimaera-head-canals.jpg', 'Lateral line canals and electrosensing pits', { at: 1 })
      ],
      foot: [{ text: 'Lateral line canals', at: 1 }, { text: 'Electrosensing pits', at: 1 }],
      notes: [
        "Snout length and shape differ among the three families",
        "Long snouts carry more lateral-line canal and more ampullary pores: a bigger sensory surface",
        "Source: _J Fish Biol_ (doi 10.1111/jfb.14068)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 11–12)"
      ]
    }),

    K.plate('chimaera-brain', 'Chimaera brain', {
      min: 1.5, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Brain' },
      panels: [I('fig_chimaera-brain.jpg', 'Chimaera brain'), I('fig_chimaera-brain-2.jpg', 'Chimaera brain', { at: 1 })],
      foot: [
        { text: 'T = telencephalon · Cbl = cerebellum' },
        { text: 'nll = lateral line nerve center · nV = trigeminal · Ms = medulla', at: 1 }
      ],
      notes: [
        "Long, stretched brain: telencephalon far forward, separated by long olfactory tracts and a long diencephalon",
        "Big lateral-line area: matches the canals and pits on the head",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 13, 16)"
      ]
    }),

    K.plate('chimaera-endocast', 'Braincases', {
      min: 1, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Brain', facts: 'fossil and living' },
      panels: [I('fig_chimaera-endocasts.jpg', '_Dwykaselachus_ (left) and _Callorhinchus_ (right)')],
      side: true,
      notes: [
        "_Dwykaselachus oosthuizeni_: Permian (~280 Ma), South Africa; braincase CT-scanned (Coates et al. 2017, _Nature_)",
        "Its braincase matches modern chimaeras: early member of the holocephalan line",
        L6(14)
      ]
    }),

    K.plate('chimaera-nerves', 'Cranial nerves', {
      min: 1, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Cranial nerves' },
      panels: [I('fig_chimaera-cranial-nerves.jpg', 'Chimaera cranial nerves')],
      side: true,
      notes: [
        "Same cranial nerves as a shark: I–X plus anterior and posterior lateral-line nerves",
        "Special senses: I, II, VIII, lateral lines · eye movers: III, IV, VI · arch nerves: V, VII, IX, X",
        L6(15)
      ]
    }),

    K.plate('chimaera-skull', 'Chimaera jaws', {
      min: 2, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Skull anatomy' },
      panels: [
        I('ph_chimaera-toothplates.jpg', 'Grant Museum of Zoology', { label: 'vomerine, palatine, mandibular plates' }),
        I('fig_chimaera-skull-drawing.jpg', 'Chimaera skull', { at: 1 }),
        I('ph_chimaera-skull.jpg', 'Chimaera skull', { at: 1 }),
        M('722c63ce099a4632888bfdb23562befc', SF('Chimaera, Callorhinchidae', 'Florida Museum'), { label: 'skeleton', short: '_Callorhinchus_', at: 2, aspect: 2 })
      ],
      foot: [
        { text: 'Tooth plates' },
        { text: 'Palatoquadrate fused', at: 1 },
        { text: '("holo-cephali": whole head)', at: 2 }
      ],
      notes: [
        "Six ever-growing tooth plates: two pairs upper (vomerine, palatine), one pair lower (mandibular); no tooth replacement",
        "Durophagous: crabs, clams, snails",
        "Holostylic suspension: palatoquadrate fused to the neurocranium (as in tetrapods, convergently)",
        "Holocephali = \"whole head\"",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 17–19)",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('tentaculum', 'Tentaculum', {
      min: 1, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Tentaculum in males' },
      panels: [I('ph_chimaera-heads-mf.jpg', 'Chimaera heads'), I('ph_chimaera-tentaculum.jpg', 'Male ratfish', { label: 'tentaculum on the head', at: 1 })],
      notes: [
        "Males: frontal tentaculum (clasping organ on the forehead) holds the female during mating",
        "Also prepelvic tenacula and pelvic claspers",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 20–21)"
      ]
    }),

    K.plate('chimaera-muscles', 'Chimaera jaw muscles', {
      min: 2, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Jaw muscles', facts: '_Hydrolagus_' },
      panels: [
        I('fig_Hydrolagus-jaw-muscles.jpg', 'Didier 1987'),
        I('fig_Hydrolagus-jaw-deep.jpg', 'Deep muscle layer', { at: 1 }),
        I('fig_Hydrolagus-tendon.jpg', 'Twist in tendon', { at: 2 })
      ],
      foot: [{ text: 'Adductor mandibulae: closes' }, { text: 'Deep layer', at: 1 }, { text: 'Twist in the tendon', at: 2 }],
      notes: [
        "Didier 1987: _Hydrolagus colliei_ cranial muscles",
        "AMA: anterior adductor mandibulae (posterior division); AMP: adductor mandibulae posterior",
        "Tendon twists on its way to the lower jaw",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 22–24)"
      ]
    }),

    K.plate('chimaera-ventral', 'Opening the jaw', {
      min: 2, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Jaw muscles', facts: 'chimaeroids: primitive jaws?' },
      panels: [
        I('fig_Hydrolagus-ventral.jpg', 'Superficial ventral muscles'),
        I('fig_Hydrolagus-ventral-deep.jpg', 'Deep ventral muscles', { at: 1 }),
        I('fig_jaw-depression-schemes.jpg', 'Jaw depression schemes', { at: 2 })
      ],
      foot: [
        { text: 'Coracomandibularis: jaw to chest' },
        { text: 'Mandibulohyoideus: jaw to hyoid', at: 1 },
        { text: 'Chimaeras keep both', at: 2 }
      ],
      notes: [
        "Ventral view of _Hydrolagus colliei_: CM coracomandibularis, MH mandibulohyoideus, CH coracohyoideus; COV constrictor opercular ventralis removed",
        "Osteichthyans lose the jaw–chest connection; elasmobranchs lose the jaw–hyoid connection",
        "Chimaeras keep both: likely the ancestral set of jaw openers",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 25–27)"
      ]
    }),

    K.plate('chimaera-fins', 'Fin muscles', {
      min: 1, mini: ch('Holocephali'),
      head: { name: 'Holocephali: Fin muscles' },
      panels: [I('fig_Hydrolagus-fin-muscles.jpg', 'Pectoral girdle and fin muscles'), I('fig_Hydrolagus-pelvic-muscles.jpg', 'Pelvic fin muscles', { at: 1 })],
      notes: [
        "Pectoral fin: protractor, retractor, adductor and abductor superficialis muscles; big for a fish",
        "Pelvic fin: protractor, abductor and adductor; claspers worked by their own muscles in males",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 28–29)"
      ]
    }),

    K.plate('ratfish-swim', 'Ratfish swim weird', {
      min: 1.5, mini: ch('Holocephali'),
      head: { name: 'Ratfish swim weird' },
      panels: [
        I('fig_ratfish-muscle-ratio.jpg', 'Foster & Higham 2010', { label: 'abductor : adductor mass ratio' }),
        I('fig_ratfish-swimming.jpg', 'Swimming modes', { at: 1 })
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
        "Swimming modes: anguilliform (whole body) → subcarangiform → thunniform (tail only); appendage propulsors (undulatory or oscillatory fins)",
        "Video (slide 31): youtube.com/watch?v=yCsa-YLTQVQ",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 30); comparativebiomechanics.com"
      ]
    }),

    /* ============================================================ elasmobranchs and organ systems */
    K.part('p-elasmo', 'Elasmobranchii'),

    K.plate('gill-rays', 'Gill rays', {
      min: 1.5, mini: ch('Elasmobranchii'),
      head: { name: 'Elasmobranchs', facts: '"plate gill"' },
      panels: [I('fig_branchial-rays.jpg', 'Evolution of branchial rays')],
      side: true,
      foot: [{ text: 'Gill rays on hyoid + gill arches' }, { text: 'Named for what they kept', at: 1 }],
      notes: [
        "Branchial rays (red) primitively on the hyoid and gill arches of chondrichthyans",
        "Kept in elasmobranchs; lost in living holocephalans",
        "Elasmobranchii named for a trait they did not lose, as Osteichthyes is for bone",
        L6(34)
      ]
    }),

    K.plate('elasmo-tree', 'Elasmobranch tree', {
      min: 1.5, mini: ch('Elasmobranchii'),
      head: { name: 'Elasmobranchs: Galeomorphii' },
      panels: [I('fig_elasmo-tree.jpg', 'Elasmobranch tree with feeding traits')],
      side: true,
      notes: [
        "Sharks and batoids reciprocally monophyletic",
        "Galeomorphii: Heterodontiformes sister to Lamniformes + Orectolobiformes + Carcharhiniformes",
        "Upper jaw fused in holocephalans; ventilatory hyoid arch; jaws mobile in elasmobranchs; dexterous jaws and duplicated muscles in batoids",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 35–36)"
      ]
    }),

    K.plate('jaws', 'Shark jaws', {
      min: 2.5, mini: shark('Selachii'),
      head: { name: 'Shark jaw muscles', facts: 'neither jaw attached to the braincase' },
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
        "Figure: 2026 BIOL 440 slides (Lec06, slide 37)",
        "Model: 3danatomystudios (Sketchfab)"
      ]
    }),

    K.plate('extraocular', 'Extraocular muscles', {
      min: 2,
      head: { name: 'Extraocular Muscles' },
      panels: [I('fig_extraocular.jpg', 'Extraocular muscles'), I('ph_frog-eye.jpg', 'Retractor bulbi: eye pulled in', { at: 2 })],
      foot: [
        { text: 'Rectus: MR, IR, SR (III) · LR (VI)' },
        { text: 'Oblique: IO (III) · SO (IV)', at: 1 },
        { text: 'Hagfish 0 · lamprey 6 · fish 6 · tetrapods 7', at: 2 }
      ],
      notes: [
        "MR/AR medial (anterior) rectus, III · IO inferior oblique, III · IR inferior rectus, III · SR superior rectus, III · SO superior oblique, IV · LR/PR lateral (posterior) rectus, VI",
        "Hagfish: no extraocular muscles; lampreys, chondrichthyans, actinopterygians, lungfish: six",
        "Tetrapods: seventh, the retractor bulbi, pulls the eye into the skull (frogs use it to help swallow)",
        "Older than jaws; dorsal = superior, ventral = inferior",
        "Source: _Anat Rec_ (doi 10.1002/ar.23976)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 38–39)"
      ]
    }),

    K.plate('fin-muscles', 'Limb muscles', {
      min: 2,
      head: { name: 'Limb muscles' },
      panels: [
        I('fig_fin-radials.jpg', 'Fin skeleton'),
        I('fig_pterygoideus.jpg', 'Pterygoideus muscles', { at: 1 }),
        I('fig_aplesodic.jpg', 'Aplesodic vs. plesodic', { at: 2 })
      ],
      foot: [
        { text: 'Dorsal pterygoideus: abduct + retract', at: 1 },
        { text: 'Ventral pterygoideus: adduct + retract', at: 1 },
        { text: 'Cranial pterygoideus: protract', at: 1 },
        { text: 'Muscle into the fin or not', at: 2 }
      ],
      notes: [
        "Fin: basal cartilages (pro-, meso-, metapterygium), radials, then ceratotrichia",
        "All limb muscles: hypaxial",
        "Dorsal + ventral together: abduction and adduction cancel, leaving pure retraction",
        "Aplesodic: radials stop near the base, muscle >60% of the fin; plesodic: radials reach the edge, muscle <60%",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 40–42)"
      ]
    }),

    K.plate('nervous', 'Nervous system', {
      min: 1.5,
      head: { name: 'The Nervous & Sensory Systems!' },
      panels: [I('fig_brain-evolution.jpg', 'Nervous and sensory system evolution')],
      side: true,
      foot: [{ text: 'Forebrain · midbrain · hindbrain' }, { text: 'Same parts, different sizes', at: 1 }],
      notes: [
        "Forebrain: telencephalon (cerebrum), diencephalon (thalamus) · midbrain: tectum, runs the eyes · hindbrain: cerebellum, medulla",
        "Dorsal root: sensory (afferent) · ventral root: motor (efferent)",
        "Across vertebrates: same parts in the same order; relative sizes differ",
        "Big optic lobes → vision matters",
        "Source: _Nat Ecol Evol_ (doi 10.1038/s41559-023-02170-1)",
        L6(43)
      ]
    }),

    K.plate('circulation', 'Circulation', {
      min: 2,
      head: { name: 'Circulatory & Respiratory Systems!' },
      panels: [I('fig_circulation-types.jpg', 'Arthropods, fish, reptiles, mammals'), I('fig_hearts.jpg', 'Hearts', { at: 1 })],
      foot: [
        { text: 'Fish: one circuit' },
        { text: 'Two chambers: atrium + ventricle', at: 1 },
        { text: 'All the blood in the heart is deoxygenated', at: 1 }
      ],
      notes: [
        "Fish circuit: heart → gills → body → heart",
        "Fish heart in series: sinus venosus → atrium → ventricle → conus arteriosus → ventral aorta → afferent branchial arteries → gills → efferent arteries → dorsal aorta",
        "Pressure lost at each capillary bed: gills, then body",
        "Tetrapods: lungs added as a second circuit; partial to full separation of chambers",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 44–45)"
      ]
    }),

    K.plate('circ-amphioxus', 'Early circulation', {
      min: 2,
      head: { name: 'Cephalochordate circulation + liver origin!' },
      panels: [
        I('fig_amphioxus-circ.jpg', 'Amphioxus'),
        I('fig_amphioxus-circ-2.jpg', 'Amphioxus circulation'),
        I('fig_hagfish-circulation.jpg', 'Hagfish circulation', { at: 1 })
      ],
      foot: [
        { text: 'No heart: pumping vessels' },
        { text: 'Hagfish: accessory hearts', at: 1 },
        { text: 'Gut blood → liver first', at: 1 }
      ],
      notes: [
        "Amphioxus: contractile vessels (bulbilli) instead of a single heart; hepatic caecum where the liver will be",
        "Hepatic portal system: blood from the gut goes to the liver before the rest of the body",
        "Hagfish: low pressure; accessory hearts (portal heart, cardinal hearts, caudal hearts)",
        "Ancestral heart: its own pacemaker; vagus attached later in gnathostomes",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 46–47); hagfish figure from a ResearchGate paper on air-breathing evolution"
      ]
    }),

    K.plate('warm', 'Warm-blooded fish', {
      min: 1.5,
      head: { name: '"Fish" circulation', facts: 'warm-blooded!' },
      panels: [I('fig_fish-circ-rete.jpg', 'Fish circulation with a rete'), I('fig_endothermy.jpg', 'Endothermy in fishes', { at: 1 })],
      foot: [{ text: 'Rete: countercurrent heat exchanger' }, { text: 'Warm muscle, eyes, brain', at: 1 }],
      notes: [
        "Regional endothermy: lamnid sharks, threshers, tuna, billfish (eye and brain heaters); opah whole-body",
        "Counter-current retia mirabilia keep heat made by red muscle from leaving at the gills",
        "Warm-bloodedness has evolved many times, not only in birds and mammals",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 48–49); retia figures from ResearchGate"
      ]
    }),

    K.plate('breathing', 'Breathing', {
      min: 2,
      head: { name: 'Breathing' },
      panels: [
        I('fig_buccal-pump.jpg', 'Buccal pump'),
        I('whitetip-pumping.gif', 'Whitetip reef shark', { at: 1 }),
        I('ph_epaulette.jpg', 'Epaulette shark', { at: 2 })
      ],
      foot: [
        { text: 'Buccal pump: suck in, push out the gills' },
        { text: 'Rest on the bottom and still breathe', at: 1 },
        { text: 'Ram ventilation: swim to breathe', at: 2 }
      ],
      notes: [
        "Buccal pumping: expand the mouth and pharynx to draw water in, close the mouth, compress to push it out the gill slits",
        "Spiracle lets water in from the top when the mouth is on the bottom",
        "Ram ventilation: open mouth while swimming; obligate in some pelagic sharks (mako, white)",
        "Whitetip reef shark: rests on the bottom while buccal pumping",
        "Epaulette shark (_Hemiscyllium_, carpet shark): tolerates very low oxygen; walks on its fins; video youtube.com/watch?v=ndbw7SQMCcQ (from 0:43)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 51–53)"
      ]
    }),

    K.plate('urea', 'Salt balance', {
      min: 2,
      head: { name: 'Urogenital system of sharks' },
      panels: [I('fig_osmosis.jpg', 'Hypotonic · isotonic · hypertonic'), I('fig_shark-osmoregulation.jpg', 'Elasmobranch osmoregulation in seawater', { at: 1 })],
      foot: [
        { text: 'Osmoconformers' },
        { text: 'Keep urea + TMAO in the blood', at: 1 },
        { text: 'Rectal gland dumps salt', at: 1 }
      ],
      notes: [
        "Osmoconformers: body fluids ~1,000–1,100 mOsm/kg, about seawater",
        "Urea: easy to make, works osmotically; destabilizes enzymes, countered by TMAO (trimethylamine oxide)",
        "Urea retained by kidney and gills; rectal gland excretes NaCl",
        "After death urea breaks down to ammonia: the smell of a dead shark",
        "Freshwater elasmobranchs (river stingrays, bull sharks in rivers): less urea",
        "Kidneys: pronephros (hagfish), mesonephros (lampreys, chondrichthyans, actinopterygians, amphibians), metanephros (amniotes)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 55–56)"
      ]
    }),

    K.plate('olfaction', 'Smell', {
      min: 1.5,
      head: { name: 'Sensory systems: Olfaction' },
      panels: [I('fig_olfactory-glomeruli.jpg', 'Receptor neurons to glomeruli'), I('fig_olfactory-genes.jpg', 'Olfactory receptor genes', { at: 1 })],
      foot: [
        { text: 'How many types = how many different smells' },
        { text: 'How many of each = how sensitive', at: 1 }
      ],
      notes: [
        "Each olfactory receptor neuron expresses one receptor; fires if its chemical binds",
        "Neurons of one type converge on one glomerulus in the olfactory bulb → mitral cells",
        "Receptor gene counts: functional genes vs. pseudogenes across mammals",
        "Sources: ResearchGate (computational modelling of early olfactory processing; model organisms review)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 57–58)"
      ]
    }),

    K.plate('sight', 'Sight', {
      min: 2,
      head: { name: 'Sensory systems: Sight' },
      panels: [
        I('fig_eye-development.jpg', 'Eye development'),
        I('fig_retina.jpg', 'Retina layers', { at: 1 }),
        I('fig_blind-spot.jpg', 'Blind spot', { at: 2 })
      ],
      foot: [
        { text: 'Eye grows out of the brain', at: 0 },
        { text: 'Retina is backward: light passes the nerves first', at: 1 },
        { text: 'Blind spot!', at: 2 }
      ],
      notes: [
        "Optic vesicle (brain outgrowth) → optic cup; lens from surface ectoderm",
        "Photoreceptors at the back; ganglion cells and vessels in front of them",
        "Optic nerve and vessels exit through the retina: blind spot",
        "Retina held to the back of the eye mainly by vitreous pressure: retinal detachment",
        "Source: ResearchGate (self-organization of the retina)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 59–61)"
      ]
    }),

    K.plate('opsins', 'Opsins', {
      min: 2,
      head: { name: 'Sensory systems: Sight', facts: 'opsins' },
      panels: [I('fig_photoreceptors-opsins.jpg', 'Photoreceptors and opsin absorbance'), I('fig_opsin-history.jpg', 'Opsins gained and lost', { at: 1 })],
      foot: [
        { text: 'Rods: light or no light' },
        { text: 'Cones: a wavelength each', at: 0 },
        { text: 'Mammals lost cones', at: 1 }
      ],
      notes: [
        "Opsin: protein that changes shape at a given wavelength",
        "Four cone opsins ancestral for vertebrates (LWS, RH2, SWS2, SWS1) plus rod opsin (RH1); oil droplets filter light in many",
        "Ancestral mammal nocturnal: lost two cone opsins; primates regained trichromacy by duplication",
        "Sources: badenlab.org/colour-vision; _Nat Rev Neurosci_ (nrn2283)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 62–63)"
      ]
    }),

    K.plate('electroreception', 'Electroreception', {
      min: 2,
      head: { name: 'Sensory systems: Electroreception', facts: 'derived from lateral line (except monotremes)' },
      panels: [
        I('fig_electro-paddlefish.jpg', 'Ampulla and paddlefish receptive field'),
        I('fig_electro-gradient.jpg', 'Marine vs. freshwater', { at: 1 }),
        I('fig_electroreceptor-types.jpg', 'Receptor types', { at: 2 }),
        I('fig_electroreceptor-key.jpg', 'Key', { at: 2 })
      ],
      foot: [
        { text: 'Hair cell + conductive gel' },
        { text: 'Salt water: short canals · fresh: long', at: 1 }
      ],
      notes: [
        "Electroreceptor: modified lateral-line hair cell at the base of a canal filled with conductive gel",
        "Freshwater (resistive): short canals; seawater (conductive): long canals",
        "Monotremes: electroreceptors from skin glands, innervated by the trigeminal",
        "Sources: Crampton 2019, _Biol Rev_ (doi 10.1111/brv.12804); _Palaeontology_ (pala.12346)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 64–65)"
      ]
    }),

    K.plate('ampullary', 'Cathodal and anodal', {
      min: 1.5,
      head: { name: 'Sensory systems: Electroreception' },
      panels: [I('fig_ampullary-organs.jpg', 'Ampullary and tuberous organs')],
      side: true,
      foot: [
        { text: 'Cathodal: non-teleosts' },
        { text: 'Anodal: teleosts', at: 1 },
        { text: 'Teleosts re-evolved it', at: 2 }
      ],
      notes: [
        "Cathodal: excited by a negative potential relative to the animal (non-teleosts)",
        "Anodal: excited by a positive potential (teleosts)",
        "Teleost electroreception re-evolved separately, so it works the other way",
        "Tuberous organs: high-frequency, for the fish's own discharges (mormyrids, gymnotiforms)",
        "Source: PMC4988487",
        L6(66)
      ]
    }),

    K.plate('electro-tree', 'Electroreception on the tree', {
      min: 1.5,
      head: { name: 'Electroreception: gained and lost' },
      panels: [I('fig_electroreception-tree.jpg', 'Electroreception across vertebrates')],
      side: true,
      notes: [
        "Blue: present; red: lost",
        "Present ancestrally (lampreys, chondrichthyans, bichirs, sturgeons, lungfish, coelacanth, salamanders, caecilians)",
        "Lost in Neopterygii and amniotes; regained in some teleosts (catfish, knifefish, mormyrids) and monotremes",
        "Frogs lose it as adults",
        "Figure: 2026 BIOL 440 slides (Lec06, slide 67), from Crampton 2019"
      ]
    }),

    K.plate('gut', 'Digestive system', {
      min: 2,
      head: { name: 'Digestive System!' },
      panels: [
        I('fig_gut-development.jpg', 'Gut development'),
        I('fig_human-gut.jpg', 'Foregut, midgut, hindgut'),
        I('fig_guts-compared.jpg', 'Shark · salamander · lizard · pigeon · cow', { at: 1 })
      ],
      foot: [
        { text: 'Foregut · midgut · hindgut' },
        { text: 'Longer gut → more plants', at: 1 },
        { text: 'Spiral valve: double the length', at: 1 }
      ],
      notes: [
        "Foregut, midgut open to the yolk, hindgut; gills and many organs are outpocketings (diverticula) of the gut",
        "Longer intestine: more surface and time; plants need bacterial fermentation (no animal cellulase)",
        "Tendency: bigger stomach and longer intestine → more plant food",
        "Spiral valve (sharks, rays, chimaeras, many non-teleosts): a spiralling septum roughly doubles absorptive length without lengthening the gut",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 68–69)"
      ]
    }),

    K.plate('liver', 'Floating', {
      min: 1.5,
      head: { name: 'Superlight squalene oil in liver' },
      panels: [
        I('ph_shark-liver.jpg', 'Canadian Shark Research Lab 2003'),
        I('ph_squalene-jar.jpg', 'Shark liver oil', { at: 1 }),
        I('ph_deep-dogfish.jpg', 'Deep-sea dogfish', { at: 1 })
      ],
      foot: [{ text: 'No swim bladder' }, { text: 'Huge, oily liver', at: 1 }, { text: 'Squalene: light + smelly', at: 1 }],
      notes: [
        "No gas bladder; lift from an oil-filled liver and fins",
        "Liver up to ~25% of body mass in some species (basking shark)",
        "Squalene: hydrocarbon, density ~0.86 g/cm³; non-polar, hard to clean up",
        "Deep-sea squaliforms: most squalene-rich livers; fished for liver oil",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 70–71)"
      ]
    }),

    K.plate('endocrine', 'Endocrine system', {
      min: 2,
      head: { name: 'Endocrine System!' },
      panels: [I('fig_endocrine-human.jpg', 'Human endocrine glands'), I('fig_endocrine-fish.jpg', 'Fish endocrine organs', { at: 1 })],
      foot: [
        { text: 'Pineal · hypothalamus · pituitary' },
        { text: 'Thyroid · thymus · adrenal · kidneys · gonads', at: 1 },
        { text: 'Fish: more diffuse', at: 1 }
      ],
      notes: [
        "Pineal: melatonin; blue light inhibits release; a light-sensing third eye in many non-mammals",
        "Hypothalamus → pituitary: anterior (adenohypophysis, glandular) and posterior (neurohypophysis, nerve endings)",
        "Fish extras: corpuscles of Stannius (calcium), urophysis (caudal neurosecretory organ), ultimobranchial bodies",
        "Gnathostome genome duplication: gonadotropin → LH + FSH",
        "Many hormones from diffuse cells (gut, liver); organs centralize them to different degrees",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 72); human figure Encyclopaedia Britannica"
      ]
    }),

    K.plate('thyroid', 'Thyroid', {
      min: 1.5,
      head: { name: 'Endocrine organs', facts: 'parathyroid · thyroid / endostyle' },
      panels: [I('fig_thyroid-shapes.jpg', 'Thyroid shapes across vertebrates')],
      side: true,
      foot: [
        { text: 'Thyroid = old endostyle' },
        { text: 'Sits where food comes in', at: 1 },
        { text: 'Shark, turtle, pig: one midline lobe', at: 2 }
      ],
      notes: [
        "Thyroid: iodine-based T3/T4; sets metabolic rate",
        "Larval lamprey endostyle becomes the adult thyroid: seen in development",
        "Ancestral spot below the pharynx: food arriving → raise metabolism",
        "Shape: single midline (sharks, turtles, pigs) vs. paired or butterfly (lizards, mammals, birds, frogs)",
        "Parathyroid (tetrapods): raises blood calcium by pulling it from bone; ultimobranchial bodies in fish",
        "Source: Nilsson & Fagman, thyroid development (Semantic Scholar); _Crocodylus porosus_ thyroid (ResearchGate)",
        L6(73)
      ]
    }),

    K.plate('thymus', 'Thymus and adrenal', {
      min: 1.5,
      head: { name: 'Endocrine organs', facts: 'thymus · adrenal / chromaffin' },
      panels: [
        I('ph_fish-thymus.jpg', 'Fish thymus (arrow)'),
        I('fig_thymus-human.jpg', 'Human thymus'),
        I('fig_adrenal-structure.jpg', 'Adrenal structure across vertebrates', { at: 1 })
      ],
      foot: [{ text: 'Thymus at the gills: screen the blood' }, { text: 'Adrenal: cortex + chromaffin, mixed or wrapped', at: 1 }],
      notes: [
        "Thymus: T-cell maturation; in fish at the top of the gill chamber, where blood has just met the water",
        "Adrenal: interrenal (cortex: corticosteroids) and chromaffin (medulla: adrenaline) tissue",
        [
          "Fish: scattered along the kidney; mammals: cortex wrapped around medulla"
        ],
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 74–75)"
      ]
    }),

    K.plate('repro', 'Reproduction', {
      min: 2.5,
      head: { name: 'Reproduction', facts: 'external vs. internal · egg vs. live birth · static vs. dynamic' },
      panels: [
        I('fig_chond-reproduction.jpg', 'Reproductive modes on the shark tree'),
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
        "Figure: 2026 BIOL 440 slides (Lec06, slides 76, 83, 101)",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('fertilization', 'Fertilization', {
      min: 1.5,
      head: { name: 'Fertilization', facts: 'inside a body or outside?' },
      panels: [
        I('fig_external-fertilization.jpg', 'External fertilization'),
        I('fig_fish-egg.jpg', 'Classic chordate egg', { at: 1 }),
        I('eggs-developing.gif', 'Eggs developing', { at: 1 })
      ],
      foot: [{ text: 'External fertilization is ancestral' }, { text: 'Classic chordate egg', at: 1 }],
      notes: [
        "Does the sperm meet the egg inside a body or outside? External is the ancestral condition",
        "Classic egg: chorion, perivitelline space, yolk, oil globule, embryo",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 77–78)"
      ]
    }),

    K.plate('pickup', 'Picked up by a parent', {
      min: 1.5,
      head: { name: 'External fertilization + live birth', facts: 'a rare combination… but it happens!' },
      panels: [
        I('ph_jawfish.jpg', 'Mouthbrooding jawfish'),
        I('ph_brooding-frog.jpg', 'Brooding frog'),
        I('ph_seahorse-pregnant.jpg', 'Pregnant male seahorse'),
        I('frog-eggs-back.gif', 'Eggs carried in the back', { at: 1 })
      ],
      foot: [{ text: 'Fertilized eggs get "picked up" by a parent' }],
      notes: [
        "Mouthbrooders (jawfish, many cichlids): eggs fertilized outside, then carried in the mouth",
        "Seahorses: eggs placed in the male's pouch and fertilized there",
        "Surinam toad (_Pipa_): eggs pressed into the skin of the female's back; young emerge as froglets",
        "Gastric-brooding frogs (_Rheobatrachus_, extinct): eggs swallowed, young born from the mouth",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 79–80); sources not recorded"
      ]
    }),

    K.plate('internal', 'Internal fertilization', {
      min: 1.5,
      head: { name: 'Who uses internal fertilization?' },
      panels: [I('fig_salamander-care.jpg', 'Parental care in salamanders')],
      side: true,
      foot: [
        { text: 'All chondrichthyans · all amniotes · all caecilians' },
        { text: 'Most salamanders · a few frogs · a few teleosts', at: 1 },
        { text: 'Coelacanths, but not lungfish!', at: 2 }
      ],
      notes: [
        "Internal fertilization: all chondrichthyans, all amniotes, all caecilians, most salamanders (spermatophores), a few frogs (tailed frog), a few teleosts (guppies, halfbeaks), coelacanths",
        "Lungfish: external",
        "Source: ResearchGate, evolution of parental care in salamanders",
        L6(81)
      ]
    }),

    K.plate('vivi', 'Live birth', {
      min: 1,
      head: { name: 'Live birth is common' },
      panels: [I('fig_viviparity-origins.jpg', 'Origins of viviparity')],
      side: true,
      notes: [
        "Independent origins of viviparity: chondrichthyans ~9, ray-finned fishes ~14, amphibians ~8, squamates ~115, mammals 1",
        "Figure: 2026 BIOL 440 slides (Lec06, slide 82), from _Nature Ecology & Evolution_ 2017 (s41559-017-0072)"
      ]
    }),

    K.plate('placentas', 'Placentas', {
      min: 1.5,
      head: { name: 'The curious case(s) of placentas' },
      panels: [I('fig_uterine-cannibalism.jpg', 'Shark uteri: siblings, eggs, placenta')],
      side: true,
      foot: [{ text: 'Placentas from different tissues' }, { text: 'Eat your siblings · eat eggs · placenta', at: 1 }],
      notes: [
        "Placentas evolved from different tissues: squamates (uterus + chorioallantois / yolk sac), seahorses (male brood-pouch skin), poeciliids (follicle wall + yolk sac and pericardial sac)",
        "Sharks: yolk-sac placenta (hammerheads, requiem sharks)",
        "Sand tiger: embryophagy, the largest embryo in each uterus eats its siblings",
        L6(84)
      ]
    }),

    /* ============================================================ sharks */
    K.part('p-sharks', 'Kinds of sharks!'),

    K.plate('shark-orders', 'Kinds of sharks', {
      min: 1,
      head: { name: 'Kinds of sharks!' },
      panels: [I('fig_shark-orders.jpg', 'Extant shark orders')],
      side: true,
      notes: ["Eight or nine living shark orders, told apart by fins, gill slits, mouth position, nictitating membrane", L6(85)]
    }),

    K.tree('shark-tree', 'Sharks (~550 sp)', {
      min: 2, src: SHARKS, subs: true,
      steps: [{}, { hi: ['Squalomorphi'] }, { hi: ['Galeomorphi'] }, { hi: ['Carcharhiniformes'] }],
      notes: [
        "Squalomorphi (dogfish sharks): the spiny dogfish in lab; \"weird\" sharks",
        "Galeomorphi: most of what people picture as a shark",
        "Carcharhiniformes: a little over half of all sharks (\"shark-shaped sharks\"); nictitating membrane",
        "Order counts: 2026 BIOL 440 slides (Lec06, slide 144); Echinorhiniformes (bramble sharks) omitted"
      ]
    }),

    K.plate('horn', 'Bullhead sharks', {
      min: 1, mini: shark('Heterodontiformes'),
      head: { name: 'Heterodontiforms: Bullhead Sharks (9 sp)', facts: 'all _Heterodontus_' },
      panels: [I('ph_horn-shark.jpg', '_Heterodontus_'), I('ph_horn-shark-egg.jpg', 'Spiral egg case', { at: 1 })],
      foot: [{ text: 'Spines before both dorsals' }, { text: 'Corkscrew egg case', at: 1 }],
      notes: [
        "Heterodontiformes (9 _Heterodontus_): spines before both dorsals; molar-like back teeth for shellfish",
        "Corkscrew egg cases wedged into rock crevices",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 86)"
      ]
    }),

    K.plate('carpet', 'Carpet sharks', {
      min: 1.5, mini: shark('Orectolobiformes'),
      head: { name: 'Orectolobiforms: Carpet Sharks' },
      panels: [
        I('ph_wobbegong.jpg', 'Wobbegong', { label: 'wobbegong' }),
        I('ph_whale-shark.jpg', '_Rhincodon_', { label: 'whale shark' }),
        I('ph_nurse-shark.jpg', 'Nurse shark', { label: 'nurse shark' })
      ],
      foot: [{ text: 'Carpet patterns · suction' }, { text: 'Whale shark: largest fish', at: 1 }],
      notes: [
        "Orectolobiformes (~45): nurse sharks, wobbegongs (ambush on the bottom), whale shark, epaulette sharks",
        "Barbels; small mouths; many suction feeders",
        "Whale shark: largest fish (~18 m); filter feeder, the ancestral chordate way of life at giant size",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 87); sources not recorded"
      ]
    }),

    K.plate('lamniforms', 'Mackerel sharks', {
      min: 2, mini: shark('Lamniformes'),
      head: { name: 'Lamniforms: Mackerel Sharks (16 sp)', facts: 'great white sharks & many weird relatives' },
      panels: [
        I('ph_white-shark.jpg', '_Carcharodon_', { label: 'great white' }),
        I('ph_goblin-shark.jpg', '_Mitsukurina_', { label: 'goblin shark', at: 1 }),
        I('goblin-strike.gif', 'Goblin shark strike', { at: 1 }),
        I('ph_basking-shark.jpg', '_Cetorhinus_', { label: 'basking shark', at: 2 }),
        I('ph_megamouth.jpg', '_Megachasma_', { label: 'megamouth', at: 3 })
      ],
      foot: [
        { text: 'Limited homeothermy' },
        { text: 'Jaws thrown far forward', at: 1 },
        { text: 'Filter feeders', at: 2 }
      ],
      notes: [
        "Lamniformes (~16): white, mako, thresher, basking, megamouth, goblin, sand tiger",
        "Regional endothermy: retia keep muscle, eyes and brain warm (white, mako, salmon shark)",
        "Goblin shark: jaws protrude far beyond the snout in a strike",
        "Basking shark: filter feeder; megamouth: known mostly from stranded or bycaught specimens",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 88–92); sources not recorded"
      ]
    }),

    K.plate('ground', 'Ground sharks', {
      min: 1.5, mini: shark('Carcharhiniformes'),
      head: { name: 'Carcharhiniforms: Ground sharks (270 sp)' },
      panels: [
        I('ph_carcharhinid.jpg', 'Requiem shark'),
        I('ph_catshark.jpg', 'Catshark'),
        I('ph_shark-snout.jpg', 'Snout pores', { label: 'ampullae of Lorenzini', at: 1 })
      ],
      foot: [{ text: 'Nictitating membranes' }, { text: 'Ampullae of Lorenzini = electrosensing organs', at: 1 }],
      notes: [
        "Carcharhiniformes (~290): requiem, tiger, catsharks, hammerheads",
        "Nictitating membrane: lower eyelid drawn up over the eye during a strike",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 93–94); sources not recorded"
      ]
    }),

    K.plate('ampullae', 'Ampullae', {
      min: 2, mini: shark('Carcharhiniformes'),
      head: { name: 'Electrosensing ampullae', facts: 'why hammerheads?' },
      panels: [
        I('fig_ampulla.jpg', 'Ampulla of Lorenzini', { label: 'pore → jelly canal → ampulla' }),
        I('fig_hammerhead-ampullae.jpg', 'Pore distribution', { at: 1 }),
        I('ph_hammerhead.jpg', 'Hammerhead', { at: 2 }),
        M('4648f3584da840b3bfd6b1c317891462', SF('Great Hammerhead Skull, Sphyrnidae', 'Florida Museum'), { label: 'cephalofoil', short: 'Hammerhead skull', at: 2 })
      ],
      foot: [
        { text: 'Electroreceptors: all sharks' },
        { text: 'Wide head: spread out the pores', at: 1 },
        { text: 'Triangulate the source', at: 2 }
      ],
      notes: [
        "Ampullae of Lorenzini: skin pore → canal of conductive jelly → ampulla of several bulbous diverticula lined with hundreds to thousands of hair-cell receptors; lateral-line nerves",
        "Detect weak fields from muscle and gill activity of prey buried in sand",
        "All sharks have them; hammerheads (Sphyrnidae, ~9 sp) spread them over a cephalofoil",
        [
          "Kajiura & Holland 2002: per-pore sensitivity like other sharks; wider search swath and better turning onto prey"
        ],
        "Eyes at the tips: wider binocular overlap in front",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 95–96); _J Fish Biol_ (jfb.14068)",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('squalo', 'Squalomorphs', {
      min: 1.5, mini: shark('Squalomorphi'),
      head: { name: 'Squalomorphii', facts: 'squalomorphs are weird' },
      panels: [
        I('ph_cookiecutter.jpg', '_Isistius_', { label: 'cookiecutter shark' }),
        I('ph_squalomorph.jpg', 'Squalomorph'),
        I('ph_squalomorph-2.jpg', 'Squalomorph')
      ],
      notes: [
        "Squalomorphi: Hexanchiformes, Squaliformes (spiny dogfish in lab, lanternsharks, sleeper sharks, cookiecutter), Squatiniformes, Pristiophoriformes",
        "Mostly deep water; anal fin absent in all but hexanchiforms",
        L6(97)
      ]
    }),

    K.plate('sevengill', 'Sevengill sharks', {
      min: 1.5, mini: shark('Hexanchiformes'),
      head: { name: 'Squalomorphii (Hexanchiforms)', facts: 'sevengill sharks!' },
      panels: [I('ph_sevengill.jpg', '_Notorynchus_'), I('ph_sixgill.jpg', 'Sixgill')],
      foot: [{ text: 'Six or seven gill slits!' }, { text: 'One dorsal fin', at: 1 }],
      notes: [
        "Ancestral vertebrate: 7 arches; jaw (1) + hyoid (2) leave 5 gill arches in gnathostomes",
        "Hexanchiformes: 6 (_Hexanchus_, _Chlamydoselachus_) or 7 (_Heptranchias_, _Notorynchus_) gill slits; one dorsal fin",
        "Extra arches are rare; the group is named for it",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 98); sources not recorded"
      ]
    }),

    K.plate('angel', 'Angel sharks', {
      min: 1, mini: shark('Squatiniformes'),
      head: { name: 'Squalomorphii (Squatiniforms)', facts: 'angel sharks!' },
      panels: [I('ph_angel-shark.jpg', '_Squatina_')],
      side: true,
      foot: [{ text: 'A shark doing a ray impression' }, { text: 'Gills still on the side', at: 1 }],
      notes: [
        "_Squatina_: flattened ambush predators buried in sand",
        "Lower lobe of the caudal fin longer than the upper; dorsal fins far back",
        "Gills lateral: a shark, not a ray",
        L6(99)
      ]
    }),

    K.plate('sawshark', 'Sawsharks', {
      min: 1, mini: shark('Pristiophoriformes'),
      head: { name: 'Squalomorphii (Pristiophoriforms)', facts: 'sawsharks!' },
      panels: [I('ph_sawshark.jpg', '_Pristiophorus_')],
      side: true,
      foot: [{ text: 'NOT a sawfish! Those are rays!' }, { text: 'Gills on the side · barbels on the saw', at: 1 }],
      notes: [
        "Vertical (lateral) gills, barbels on the rostrum",
        "Deep-sea and relatively small",
        L6(100)
      ]
    }),

    K.plate('teeth', 'Teeth', {
      min: 2, mini: shark('Selachii'),
      head: { name: 'Teeth!', facts: 'tooth whorls' },
      panels: [
        I('fig_tooth-replacement.jpg', 'Tooth replacement in the lower jaw'),
        I('fig_tooth-whorl.jpg', 'Joshua K. Moyer', { label: 'functional + replacement teeth' }),
        I('ph_shark-tooth-weapon.jpg', 'Weapon edged with shark teeth', { at: 1 }),
        I('ph_megalodon-tooth.jpg', 'Fossil megatooth', { at: 2 }),
        M('a74fb3f4ea3c494db02617dab5fbd3ef', SF('White Shark Jaw', 'Auckland Museum', 'CC BY 4.0'), { label: 'white shark jaw', short: 'White shark jaw', at: 2 })
      ],
      foot: [
        { text: 'Rows of replacements behind each tooth' },
        { text: 'A conveyor belt: shed constantly', at: 1 },
        { text: 'Teeth ≈ placoid scales', at: 2 }
      ],
      rows: [2, 3],
      notes: [
        "Teeth form in a groove inside the jaw and move outward: tooth files",
        "Replacement every few days to weeks; thousands in a lifetime; fossil teeth abundant",
        "Teeth and placoid scales: same tissues (dentine, enameloid, pulp)",
        "Polyphyodont (unlimited replacement); mammals diphyodont",
        "Pacific islanders (Kiribati): weapons edged with shark teeth",
        "_Otodus megalodon_: teeth to ~18 cm",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 102–104)",
        "Model: Auckland Museum (Sketchfab), CC BY 4.0"
      ]
    }),

    K.plate('bite', 'How a shark bites', {
      min: 2, mini: shark('Selachii'),
      head: { name: 'Jaw muscles', facts: 'bite vs. suction' },
      panels: [
        I('fig_bite-suction.jpg', 'Wilga et al. 2007'),
        I('fig_shark-feeding-phases.jpg', 'Wilga et al. 2007', { at: 1 }),
        I('fig_squalus-muscles.jpg', 'Dogfish head muscles', { at: 2 })
      ],
      foot: [
        { text: 'Open big' },
        { text: 'Throw the jaws forward', at: 1 },
        { text: 'Snap, water pushes prey in', at: 1 },
        { text: 'Retract', at: 2 }
      ],
      notes: [
        "Wilga et al. 2007: biters (long jaws, short labial cartilage) vs. suction feeders (short jaws, large labial cartilages; nurse shark, wobbegong)",
        "Phases: resting → expansive (coracomandibularis, coracohyoideus open; epaxials lift the head) → compressive (adductors close; preorbitalis protrudes)",
        "CA coracoarcualis, CH coracohyoideus, CM coracomandibularis, EP epaxialis, LH levator hyomandibularis, LP levator palatoquadrati, PO preorbitalis, QM quadratomandibularis (Wilga & Motta 1998)",
        "Protrusion: jaws close around the prey so water is pushed past it into the mouth",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 105–107)"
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

    K.plate('viper', 'Viper shark', {
      min: 2, mini: shark('Squaliformes'),
      head: { name: 'Squaliformes: Viper shark', facts: 'jaws thrown far forward' },
      panels: [
        I('ph_viper-shark.jpg', '_Trigonognathus_'),
        I('fig_hyoid-relaxed.jpg', 'Hyoid relaxed vs. rotated', { at: 1 }),
        I('fig_eye-hump.jpg', 'Eye hump when protruded', { at: 1 }),
        I('fig_shark-skull-muscles.jpg', 'Chondrocranium and jaw muscles', { at: 2 })
      ],
      foot: [
        { text: 'Hyoid rotates to brace the jaws', at: 1 },
        { text: 'Skin behind the eye pulled tight: eye hump', at: 1 }
      ],
      notes: [
        "_Trigonognathus kabeyai_: small deep-sea squaliform; extreme jaw protrusion; long fang-like teeth",
        "Hyoid arch 'relaxed' when the jaws are retracted, 'rotated' to brace the jaws when protruded",
        "Palatoquadrate protruded: skin behind the eye, attached to underlying muscle, pulled over the postorbital process → eye hump",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 108–110)"
      ]
    }),

    K.plate('cookie', 'Cookiecutter', {
      min: 1.5, mini: shark('Squaliformes'),
      head: { name: 'Ecology: Cookiecutter shark' },
      panels: [
        I('ph_cookiecutter-mouth.jpg', '_Isistius_', { label: 'lower teeth: one row' }),
        I('ph_shark-mouth.jpg', 'Cookiecutter teeth', { at: 1 }),
        I('ph_cookiecutter-bite.jpg', 'Seal with cookiecutter wounds', { at: 1 })
      ],
      foot: [{ text: 'Whole lower row shed at once' }, { text: 'Takes a plug and swims off', at: 1 }],
      notes: [
        "_Isistius brasiliensis_: ~50 cm; bites plugs from whales, seals, tuna, submarines' sonar domes",
        "Lower teeth fused into a single saw-like row, shed and swallowed as a block",
        "Bioluminescent belly with a dark collar",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 111–112)"
      ]
    }),

    K.plate('frilled', 'Frilled shark', {
      min: 1, mini: shark('Hexanchiformes'),
      head: { name: 'Ecology: Frilled shark' },
      panels: [I('ph_frilled-shark.jpg', '_Chlamydoselachus anguineus_'), I('ph_frilled-mouth.jpg', 'Frilled shark mouth', { at: 1 })],
      notes: [
        "_Chlamydoselachus anguineus_: six frilly gill slits; deep sea; eats squid",
        "Trident-shaped teeth in many rows; long jaws reaching the back of the head",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 113)"
      ]
    }),

    K.plate('filter', 'Filter feeders', {
      min: 1,
      head: { name: 'Ecology: Filter feeders' },
      panels: [I('fig_filter-feeders.jpg', 'Filter-feeding sharks to scale'), I('ph_basking-feeding.jpg', 'Basking shark feeding (Colin Munro)', { at: 1 })],
      notes: [
        "Filter feeders: whale, basking, megamouth sharks; manta rays (convergent)",
        "Basking shark: ram filter feeding, mouth open; gill rakers strain plankton",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 114)"
      ]
    }),

    /* ============================================================ batoids */
    K.part('p-rays', 'Batoids!'),

    K.plate('batoid', 'Batoid groups', {
      min: 2, mini: ch('Batoidea'),
      head: { name: 'Batoidea (~650 sp)', facts: 'skates! torpedos! sawfish! guitarfish! rays!' },
      panels: [
        I('fig_batoid-tree.jpg', 'Batoid tree'),
        I('fig_batoid-drawings.jpg', 'Batoid diversity', { at: 1 })
      ],
      foot: [
        { text: 'Rajidae = skates · Myliobatidae = rays' },
        { text: 'Torpediniforms = electric rays · guitarfish, sawfish', at: 1 }
      ],
      notes: [
        "Batoids: about half of all chondrichthyans (~600–650 species)",
        "Rajidae and relatives = skates; Myliobatiformes = stingrays, eagle rays, mantas; Torpediniformes = electric rays; guitarfish and sawfish",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 116–118)"
      ]
    }),

    K.plate('batoid-body', 'Batoid anatomy', {
      min: 2, mini: ch('Batoidea'),
      head: { name: 'Batoid anatomy' },
      panels: [
        I('ph_stingray-dv.jpg', 'Stingray, dorsal and ventral'),
        I('fig_stingray-labelled.jpg', 'Stingray, labelled', { at: 1 }),
        I('fig_ray-skeleton.jpg', 'Ray skeleton', { at: 2 })
      ],
      foot: [
        { text: 'Pectoral fins fused to the head', at: 1 },
        { text: 'Gills + mouth ventral', at: 1 },
        { text: 'Spiracle + eyes on top', at: 2 }
      ],
      notes: [
        "Shark → ray: gills to the bottom, pectorals widened and fused to the head, tail reduced",
        "Spiracle on top draws water in; out through the ventral gills; no mud in the mouth",
        "Propulsion by the pectorals (undulating or flapping); tail used mostly by guitarfish and sawfish",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 119–121)"
      ]
    }),

    K.plate('rays-crush', 'Crushers and filterers', {
      min: 2, mini: ch('Batoidea'),
      head: { name: 'Crushing dentition' },
      panels: [
        I('ph_eagle-ray-jaws.jpg', 'Eagle ray jaws', { label: 'crushing tooth pavement' }),
        I('ph_manta-feeding.jpg', 'Manta feeding', { at: 1 }),
        I('ph_gill-rakers.jpg', 'Manta gill rakers', { at: 1 })
      ],
      foot: [
        { text: 'Durophagy: blunt, packed teeth' },
        { text: 'Mantas: self-cleaning gill filters', at: 1 }
      ],
      notes: [
        "Duro = hard: eating shelled prey (clams, crabs)",
        "Eagle and cownose rays: flat tooth plates in a pavement; calcified jaws braced",
        "Chimaeras crush with tooth plates too; crushing dentition evolves many times",
        "Divi et al. 2018: gill-raker lobes create vortices that ricochet particles toward the oesophagus; the filter does not clog (_The Atlantic_, Sept 2018)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 122–123)"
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
        { text: 'Lay eggs. Weird for chondrichthyans!' },
        { text: 'Walk on the pelvic fins!', at: 1 }
      ],
      notes: [
        "Skate vs. stingray: two small dorsal fins on a thick tail; no stinging spine",
        "Oviparous: egg cases (mermaid's purses)",
        "Bipedal walking: alternating \"punting\" with a modified pelvic fin lobe; first bipedal vertebrates in the course",
        [
          "Propulsive phase pushes off the bottom; recovery phase swings forward",
          "Jung et al. 2018 (_Leucoraja erinacea_): same motor-neuron genetic program as tetrapod limbs (NYT, 8 Feb 2018)"
        ],
        "Video: youtube.com/watch?v=ExUpb8chYHs (about 1:10)",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 124–126)"
      ]
    }),

    K.plate('skate-organ', 'Skate electric organ', {
      min: 1, mini: ch('Batoidea'),
      head: { name: 'Rajidae: The Skates', facts: 'a zappy tail' },
      panels: [I('ph_skate-tail.jpg', 'Skate tail, section'), I('fig_skate-electric-organ.jpg', 'Electric organ in the tail', { at: 1 })],
      foot: [{ text: 'Modified hypaxial muscle', m: 'hypax' }, { text: 'Weak: communication?', at: 1 }],
      notes: [
        "Tail electric organ: modified hypaxial muscle cells",
        "Discharges weakly and variably (cells poorly synchronized); not for defense or prey capture; maybe communication",
        "Pictures: 2026 BIOL 440 slides (Lec06, slide 127)"
      ]
    }),

    K.plate('electric', 'Electric rays', {
      min: 2.5, mini: ch('Batoidea'),
      head: { name: 'Torpediniformes' },
      panels: [
        I('ph_torpedo-ct.jpg', 'Electric ray skeleton'),
        I('fig_torpedo-range.jpg', 'Distribution'),
        I('fig_torpedo-diversity.jpg', 'Torpedo rays', { at: 1 }),
        I('fig_torpedo-organ.jpg', '_Torpedo_ and _Raja_ electric organs', { at: 2 }),
        M('6d7ef423f34b4f18a5bf89865378a52b', SF('Eyed Electric Ray CT Scan, Torpedinidae', 'Florida Museum'), { label: 'organs beside the head', short: 'Electric ray CT', at: 2 })
      ],
      foot: [
        { text: 'Jumps over prey, zaps', at: 1 },
        { text: 'Stacks of electrocytes = batteries in series', at: 2 },
        { text: 'From gill-arch muscle: CN VII, IX, X', m: 'a3', at: 3 }
      ],
      notes: [
        "\"In a predatory context, the piscivorous _Torpedo californica_ jumps over its prey, and simultaneously begins emitting several trains of hundreds of EODs\" (Bray & Hixon 1978; Lowe et al. 1994)",
        "_Torpedo_: paired kidney-shaped organs beside the head; columns of electrocytes; up to ~200 V (_Tetronarce nobiliana_)",
        "Electrocytes: shortened, modified muscle fibres; no contraction; one smooth innervated face and one infolded face",
        "Derived from branchial muscles of arches 2–5; innervated by VII, IX and X (two vagal branches share a root)",
        "Torpedo: the name of the underwater missile comes from these rays",
        "Electric fish zap things much smaller than themselves",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 128–130)",
        "Model: Florida Museum (Sketchfab)"
      ]
    }),

    K.plate('saw', 'Sawfish', {
      min: 2, mini: ch('Batoidea'),
      head: { name: 'Pristidae (Sawfish)', facts: 'not a sawshark' },
      panels: [
        I('ph_sawfish.jpg', '_Pristis_', { label: 'sawfish: a ray' }),
        I('fig_sawfish-ranges.jpg', 'Sawfish species ranges'),
        I('ph_sawfish-rostrum.jpg', 'Sawfish rostrum', { at: 1 }),
        I('ph_sawfish-2.jpg', 'Rostrum', { at: 1 }),
        I('sawfish-swim.gif', 'Sawfish (B.E. Wueringer)', { at: 2 }),
        I('ph_sawshark-vs-sawfish.jpg', 'Sawfish vs. sawshark', { at: 3 }),
        I('ph_sawfish-3.jpg', 'Sawfish', { at: 3 })
      ],
      foot: [
        { text: 'Gills on the bottom → ray' },
        { text: 'Slash and sense with the saw', at: 2 },
        { text: 'No barbels, much bigger: saw evolved twice', at: 3 }
      ],
      notes: [
        "Pristidae: 5 species, to ~7 m; coastal and estuarine; critically endangered; ranges shrunk",
        "Saw: rostrum with tooth-like denticles; slashes fish, senses prey (ampullae on the saw; Wueringer et al. 2011)",
        "Sawshark (Pristiophoridae): small, deep, rostral barbels, lateral gills",
        "Convergent saws in sharks and rays",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 131–134)"
      ]
    }),

    K.plate('guitar', 'Guitarfish', {
      min: 1, mini: ch('Batoidea'),
      head: { name: 'Rhinobatidae: Guitarfish', facts: 'rays doing a shark impression' },
      panels: [I('ph_guitarfish.jpg', 'Guitarfish'), I('ph_guitarfish-dv.jpg', 'Dorsal and ventral', { at: 1 }), I('ph_guitarfish-2.jpg', 'Guitarfish', { at: 1 })],
      foot: [{ text: 'Bottom dwelling, shallow, sometimes brackish', at: 1 }, { text: 'Swim with the tail; gills ventral', at: 1 }],
      notes: ["Bottom-dwelling, shallow, sometimes brackish", "Tail-powered like a shark; ventral gills mark it a ray", "Pictures: 2026 BIOL 440 slides (Lec06, slides 135–136)"]
    }),

    K.plate('rays', 'Rays', {
      min: 1.5, mini: ch('Batoidea'),
      head: { name: 'Myliobatidae: Rays' },
      panels: [
        I('ph_ray-1.jpg', 'Ray'),
        I('ph_ray-2.jpg', 'Ray'),
        I('ph_ray-3.jpg', 'Ray'),
        I('ph_ray-4.jpg', 'Ray'),
        I('ph_giant-stingray.jpg', 'Giant freshwater stingray, Thailand', { at: 1 })
      ],
      foot: [{ text: 'Venomous tail spine' }, { text: '530 lb, in a river', at: 1 }],
      notes: [
        "Stingrays: venomous tail spine",
        "Freshwater stingrays (Potamotrygonidae) in South America",
        "Giant freshwater stingray (_Urogymnus polylepis_): ~240 kg (530 lb) specimen, Thailand",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 137–138); sources not recorded"
      ]
    }),

    K.plate('manta', 'Mantas', {
      min: 1.5, mini: ch('Batoidea'),
      head: { name: 'Myliobatidae: Genus _Manta_' },
      panels: [
        I('ph_manta.jpg', 'Manta'),
        I('ph_mobula-jump.jpg', 'Jumping mobula', { at: 1 }),
        I('fig_ray-sizes.jpg', 'Sizes compared to a human', { at: 2 }),
        I('ph_manta-landed.jpg', 'Landed manta', { at: 2 })
      ],
      foot: [{ text: 'Flying mantas: 25′ "wing" spans' }, { text: 'Jumping mantas', at: 1 }],
      notes: [
        "Mantas (_Mobula_, formerly _Manta_; to ~7 m wide): filter-feed plankton",
        "Mobulas leap clear of the water, often in groups; function debated (signalling, parasite removal)",
        "Video (slide 143): youtube.com/watch?v=6oD_L2KPg_E",
        "Pictures: 2026 BIOL 440 slides (Lec06, slides 139–142)"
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

  window.DECK = { title: 'Chondrichthyes', session: 50, minutes: 130, segments };
})();
