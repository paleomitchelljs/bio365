/* Lecture 2 of 5: Amniota, then Testudines, Crocodylia, Sphenodon. One class (~50 min) at level 1.
 * From lectures/outlines/L2_Turtles_Crocodylians_Sphenodon.md, the BIO 440 turtle, Sphenodon/croc and
 * Permian-amniote lectures and notes, the 2018–2022 exams, and the lec25 (Caudata) delivery.
 * Level 1 is what the exams ask: the egg membranes and other amniote traits, what temporal openings
 * are for and who has them, the shell and where it came from, breathing in a box and with a liver,
 * the crocodylian heart, Sphenodon's skull and teeth, smallest-clade pairs, and the tree.
 * Level 2 keeps the rest. On screen: clade names, anatomy, a few numbers. Everything else is in notes (S). */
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
      Testudinoidea | tortoises, pond and box turtles
      Americhelydia | snappers, mud and musk, sea turtles`;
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
        'One class. Level 1 runs ~50 min; level 2 (L) adds the extras, which then spill into a second day on the clock.',
        'Plan: amniotes (~13 min) → turtles (~15) → crocodylians (~11) → _Sphenodon_ (~6) → pairs, clues, tree (~6).',
        'Lesson from Caudata (lec25): the deck was built for 75 min and the class ran out at the tongues. If you are behind at the croc heart, say the hepatic piston in one sentence and go to _Sphenodon_; the clues and practice tree are what the exam looks like.',
        'Three survivors of big Mesozoic radiations, each with one odd system: turtles the trunk, crocodylians the heart and lungs, _Sphenodon_ the skull and teeth.'
      ]
    }),

    K.plate('hook', 'Two diapsids', {
      min: 1,
      head: { name: 'Two diapsids', facts: '_Sphenodon_ · _Chelydra_' },
      panels: [I('WerneburgPreuschoft2024_Fig1_Sphenodon-Chelydra-temporal-terms.jpg', 'Werneburg & Preuschoft 2024')],
      foot: [{ text: 'two temporal openings' }, { text: 'no temporal openings', at: 1 }, { text: 'both diapsids?', at: 2 }],
      side: true,
      notes: [
        'Same bones named on both skulls. The tuatara has two complete arches; the snapping turtle has no openings at all.',
        'Ask: how can a turtle be a diapsid with *zero* holes? Answer at the fenestrae slide.',
        'Callback to Caudata: you saw the newt\'s frontosquamosal arch and were told amniotes have temporal openings "a couple of different ways". Today is that.',
        'Exam use: 2018 exam 1 had students label ten bones on a sea-turtle skull. This figure names them: premaxilla, maxilla, jugal, quadratojugal, squamosal, postorbital, parietal, frontal, prefrontal, quadrate.'
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Diapsida',
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Diapsida'] }],
      notes: ['The branch we skipped at the frogs and salamanders: Amniota. Diapsida = Sauria for living taxa.']
    }),

    /* ============================================================ amniotes */
    K.part('p-amniota', 'Amniota'),

    K.tree('amniotes', 'Amniota', {
      min: 2, src: AMNIOTA, subs: true,
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Synapsida', 'Diapsida'] }, { hi: ['Testudines', 'Crocodylia', 'Sphenodon'] }],
      marks: [
        { on: 'Amniota', text: 'amnion · chorion · allantois', at: 1 },
        { on: 'Synapsida', text: 'one temporal opening', at: 2 },
        { on: 'Diapsida', text: 'two temporal openings', at: 2 }
      ],
      notes: [
        'Two living amniote lines: Synapsida (mammals, and _Dimetrodon_, which is *not* a dinosaur) and Diapsida (everything else, birds included). Mammals get their own lecture.',
        'Build 3: today\'s three, one from each part of Diapsida. Squamata and Aves are lectures 3 and 4.',
        'Turtles as sister to archosaurs (Archelosauria) has the most evidence. Turtles + lepidosaurs was also accepted on past tests.',
        'Exam style, every year: smallest clade for a pair. Kangaroo + crocodile = Amniota; crocodile + _Dimetrodon_ = Amniota; _Sphenodon_ + eagle = Diapsida; frog + turtle = Tetrapoda.'
      ]
    }),

    K.plate('egg', 'The amniote egg', {
      min: 2.5,
      head: { name: 'The amniote egg', facts: 'three new membranes' },
      panels: [
        I('amniote-egg-yolk.svg', 'Drawn for this deck', { swap: [{ src: 'amniote-egg-amnion.svg', at: 1 }, { src: 'amniote-egg-allantois.svg', at: 2 }, { src: 'amniote-egg-chorion.svg', at: 3 }] })
      ],
      foot: [{ text: 'shell goes on before laying → internal fertilization', at: 3 }],
      notes: [
        'Build 0: embryo and yolk sac, which every vertebrate egg has. Fish and amphibian eggs stop there, so they must be laid in water or somewhere wet.',
        'Amnion (build 1): a fluid-filled sac around the embryo. The embryo carries its own pond. It names the clade.',
        'Allantois (build 2): grows out of the hindgut; stores nitrogen waste (uric acid in most reptiles and birds) and, fused with the chorion, does the gas exchange.',
        'Chorion (build 3): the outermost membrane, under the shell; gas exchange. In therians the chorion + allantois become the placenta (lecture 5).',
        '⚠ Commonest exam error: amnion vs. chorion. Amnion hugs the embryo; chorion wraps everything.',
        'Shell is laid down in the oviduct, so sperm have to get there first: amniotes all fertilize internally.',
        'Not "how vertebrates got onto land": tetrapods were already on land, and plethodontids lay eggs on land with no amnion (Caudata). The membranes let the egg be big, laid in dry places, and skip the aquatic larva.',
        'Exam: 2020 exam 2, "Name one of the embryonic membranes amniotes make; name three other traits" (next slide).'
      ]
    }),

    K.grid('amniote-traits', 'What else makes an amniote', {
      min: 2, reveal: 'row',
      head: ['', 'amniotes', 'lissamphibians'],
      rows: [
        ['egg', 'amnion · chorion · allantois', 'jelly, no membranes'],
        ['fertilization', 'internal', 'mostly external'],
        ['skin', 'keratinized, waterproof', 'thin, glandular, breathes'],
        ['digits', 'claws', 'no claws'],
        ['lungs filled by', 'ribs (aspiration)', 'mouth floor (buccal pump)'],
        ['young', 'no larva', 'aquatic larva, mostly']
      ],
      notes: [
        'Callbacks from Caudata: newts thicken the keratin layer but lack the keratin-binding proteins of cornified amniote skin; salamandroids are internal fertilizers without a penis (spermatophore); plethodontids skip the larva. Each is a partial convergence, not the full set.',
        'Aspiration: trunk muscles move the ribs to pull air in, instead of the buccal pump of frogs and salamanders. Turtles will break this rule, crocodylians add a liver piston.',
        'Claws: keratin again (claw sheath).',
        'Any three of these answer the 2020 exam question.'
      ]
    }),

    K.plate('fenestrae', 'Temporal openings', {
      min: 2,
      head: { name: 'Temporal openings', facts: 'room for the jaw closers' },
      panels: [I('WerneburgPreuschoft2024_Fig18_temporal-openings-on-amniote-tree.jpg', 'Werneburg & Preuschoft 2024')],
      foot: [
        { text: 'holes where the bite puts no stress', m: 'a1' },
        { text: 'synapsids: 1 · diapsids: 2', at: 1 },
        { text: 'turtles: closed again', at: 2 },
        { text: 'evolved more than once', at: 3 }
      ],
      side: true,
      notes: [
        'Function: the adductor mandibulae (arch 1, V) bulges through and anchors on the rim, so the opening buys a bigger, stronger jaw closer.',
        'Why there: bone stays where the bite loads it. A strong front bite keeps a lower bar; a strong back bite keeps an upper arch; between them are windows with nothing to carry. A weak or generalized bite leaves the skull closed. So homology is in the bones around the hole, not in the hole.',
        'Figure (top to bottom): closed early tetrapod skulls; synapsids open one low hole (d, e); reptiles try several (f–l), ending in the two-hole diapsid skull (l); turtles (i, k) close the openings and instead carve the skull roof from behind (emarginations), a shape set by pulling the head into the shell.',
        'Exam (2018 exam 4): (a) function of the temporal fenestra; (b, c) two lineages that evolved them independently: synapsids, diapsids (and, from Caudata, newts; the horned-frog case in lec23 is unverified); (d) one that lost them: turtles.',
        'Level 2 has the next slide on front vs. back bites, if a student asks why.'
      ]
    }),

    K.plate('fenestrae2', 'Where the holes come from', {
      tier: 2, min: 2,
      head: { name: 'Front bite, back bite' },
      panels: [
        I('WerneburgPreuschoft2024_Fig5_anterior-vs-posterior-bite-arcades.jpg', 'Werneburg & Preuschoft 2024'),
        I('WerneburgPreuschoft2024_Fig14_force-inputs-summary.jpg', 'Werneburg & Preuschoft 2024', { at: 2 })
      ],
      foot: [{ text: 'front bite → lower bar' }, { text: 'back bite → upper arch', at: 1 }, { text: 'both → two windows', at: 2 }],
      side: true,
      notes: ['Bone is laid down where stress flows run and becomes redundant where they don\'t. That is why turtles can close the openings and _Sphenodon_ can regain a lower bar.']
    }),

    /* ============================================================ turtles */
    K.part('p-turtles', 'Testudines'),

    K.tree('turtle-tree', 'Testudines', {
      min: 1.5, src: TESTUDINES, subs: true,
      steps: [{}, { hi: ['Pleurodira'] }, { hi: ['Cryptodira'] }],
      marks: [{ on: 'Pleurodira', text: 'neck folds sideways', at: 1 }, { on: 'Cryptodira', text: 'neck pulls straight back', at: 2 }],
      notes: [
        '~360 species. Two hotspots: the southeastern US and Southeast Asia.',
        'Pleurodira on the southern continents: chelids (matamata), podocnemidids, pelomedusids.',
        'Trionychia: softshells + _Carettochelys_ (pig-nose). Americhelydia: snappers, mud and musk turtles, sea turtles including the leatherback.',
        'Past exam tips: "river turtle", "box turtle", "sea turtle".'
      ]
    }),

    K.plate('shell', 'The shell', {
      min: 2.5, mini: turtle('Testudines'),
      head: { name: 'A ribcage turned inside out' },
      panels: [
        M('0b0d55197757487f80176ff8a312d537', SF('Esqueleto Trachemys scripta elegans', 'Museo [UV] Historia Natural'), { label: '_Trachemys_ skeleton', short: '_Trachemys_ skeleton', aspect: 16 / 10 }),
        M('064bb3110a5d4eae83419eeb7a3a311d', '_Chelydra serpentina_ MSB:Herp:73436 · Biodiversity · Sketchfab', { label: '_Chelydra_: bones colored', short: '_Chelydra_ skeleton', at: 2, aspect: 16 / 10 })
      ],
      foot: [
        { text: 'carapace: ribs + vertebrae + dermal bone' },
        { text: 'scute seams ≠ bone sutures', at: 1 },
        { text: 'plastron: gastralia + clavicles + interclavicle', at: 2 },
        { text: 'shoulder girdle inside the ribs', at: 3 },
        { text: 'no intercostals: ribs can\'t move', m: 'hypax', at: 4 }
      ],
      notes: [
        'Carapace: broadened dorsal ribs + neural plates fused to the vertebrae + peripheral dermal bones, under keratin scutes whose seams do *not* line up with the sutures.',
        '⚠ The 440 notes say "fused to the spinal cord". It is fused to the *vertebrae*.',
        'Plastron: gastralia plus the clavicles (epiplastra) and interclavicle (entoplastron), so it holds part of the shoulder girdle. (2020 exam 2: four pectoral-girdle bones in diapsids: clavicle, interclavicle, scapula, coracoid.)',
        'Girdle inside the ribs: in the embryo the ribs grow out into the carapacial ridge, over the scapula. "Folding, not adding" at its most extreme.',
        'Callback to Caudata\'s standing wave: a turtle cannot bend its trunk at all. All the walking is in the limbs.'
      ]
    }),

    K.plate('origin', 'Where the shell came from', {
      min: 2.5, mini: turtle('Testudines'),
      head: { name: 'Stem turtles', facts: 'Permian–Triassic' },
      panels: [I('Lyson2014_Fig7_turtle-trunk-rigidity-scenario.jpg', 'Lyson et al. 2014')],
      foot: [
        { text: '_Eunotosaurus_ 260 Ma: broad T-ribs, no intercostals', m: 'hypax', at: 1 },
        { text: '_Odontochelys_ 220 Ma: plastron, teeth', at: 2 },
        { text: '_Proganochelys_ 210 Ma: full shell, beak', at: 3 },
        { text: 'stiff trunk first, for digging?', at: 4 }
      ],
      side: true,
      notes: [
        'Read the figure left to right: the trunk gets stiffer. Basal amniote → _Eunotosaurus_ (9 broad, overlapping T-shaped ribs; fewer trunk vertebrae) → _Odontochelys_ (plastron, no full carapace, still toothed) → _Proganochelys_ (complete shell, toothless) → _Chelydra_.',
        'Right side: in a basal amniote the ribs and hypaxials do two jobs, stiffen the trunk and breathe. Turtles split the jobs: ribs/shell stiffen, the transversus sling breathes.',
        '_Eunotosaurus_ already lacks intercostals (no Sharpey\'s fibers on the rib edges) but has the transversus sling, so abdominal breathing came ~50 Myr before a complete shell. Big claws and a strong forelimb suggest a digger: the stiff trunk may have started as a brace for digging, not as armour.',
        'Exam (2022 exam 2): "a fossil ~250 Ma with large wide claws, a pronounced olecranon, broad flat overlapping ribs, bony plates, small teeth not in sockets, diapsid skull features but no temporal openings": an early turtle, cf. _Eunotosaurus_.',
        'Level 2: the next slide shows the _Eunotosaurus_ ribs themselves.'
      ]
    }),

    K.plate('eunotosaurus', '_Eunotosaurus_', {
      tier: 2, min: 1.5,
      head: { name: '_Eunotosaurus_', facts: 'Middle Permian, ~260 Ma' },
      panels: [I('Lyson2014_Fig3_Eunotosaurus-T-ribs.jpg', 'Lyson et al. 2014')],
      foot: [{ text: '9 T-shaped ribs' }, { text: 'no intercostals', m: 'hypax', at: 1 }],
      side: true,
      notes: ['Nine broad, overlapping, stiff ribs. No Sharpey\'s fibers on the cranial rib edges, so no intercostal muscles pulled on them.']
    }),

    K.plate('breathe', 'Breathing in a box', {
      min: 2.5,
      head: { name: 'Breathing in a box' },
      panels: [
        I('turtle-breathing-rest.svg', 'Schematic after Lyson et al. 2014', { swap: [{ src: 'turtle-breathing-out.svg', at: 1 }, { src: 'turtle-breathing-in.svg', at: 2 }, { src: 'turtle-breathing-pulm.svg', at: 3 }] })
      ],
      foot: [
        { text: 'out: transversus squeezes', m: 'hypax', at: 1 },
        { text: 'in: oblique pulls the flank out', m: 'hypax', at: 2 },
        { text: 'in: serratus swings the girdle', m: 'limb', at: 2 },
        { text: '+ a sheet on the lung, job unknown', at: 3 }
      ],
      notes: [
        'Ribs are fused into the carapace, so the ribs cannot pump: the amniote rule from three slides ago, broken. The only walls that move are the soft limb pockets and the shoulder girdle inside the shell.',
        'Exhale (build 1): transversus thoracis + transversus abdominis, a sling pressing the viscera up against the lungs. Inhale (build 2): obliquus abdominis pulls the flank skin out and serratus swings the shoulder girdle forward, a cup that lets the viscera drop.',
        'Plus the pulmonalis (build 3), a sheet around the lung of uncertain function. Name not needed.',
        'Aquatic turtles add gas exchange across vascular cloacal bursae (level 2, softshells).',
        'Exam (2018 exam 4): "compare how two vertebrates obtain oxygen; cite a muscle, a structure, and a nerve". Turtle and crocodile are both options; this slide and the hepatic piston are the answers.',
        'The schematic is drawn for this deck (tools/draw_turtle_breathing.py). Red = muscle working.'
      ]
    }),

    K.plate('breathe-ct', 'Ventilation muscles', {
      tier: 2, min: 1,
      head: { name: 'Ventilation muscles' },
      panels: [I('Lyson2014_Fig1_turtle-ventilation-muscles-CT.jpg', 'Lyson et al. 2014')],
      notes: ['Contrast-stained CT: lungs blue, the abdominal muscles pink.']
    }),

    K.plate('diaphragmaticus', '"Diaphragmaticus"', {
      tier: 2, min: 1.5,
      head: { name: 'Turtle and _Sphenodon_ hypaxials' },
      panels: [I('Lyson2014_Fig2_turtle-vs-Sphenodon-hypaxials.jpg', 'Lyson et al. 2014')],
      foot: [{ text: '"diaphragmaticus" = transversus, not a diaphragm', m: 'hypax' }],
      notes: ['The turtle "diaphragmaticus" is not a diaphragm: it is the transversus thoracis of other amniotes. The crocodylian diaphragmaticus is a different muscle again: same name, not homologous.']
    }),

    K.plate('zhu', 'Shell reduction', {
      tier: 2, min: 2, mini: turtle('Americhelydia'),
      head: { name: 'Shell reduction' },
      panels: [
        I('ph_Chelydra.jpg', '_Chelydra serpentina_ · Joey Santore · iNaturalist · CC BY', { label: 'snapper on land' }),
        I('Zhu2011_Fig1_Chelydra-vs-Trachemys-plastron.jpg', '_Chelydra_ vs. _Trachemys_ · Zhu 2011')
      ],
      foot: [{ text: 'cross-shaped plastron' }, { text: 'room for bigger ventral limb muscles', m: 'limb', at: 1 }, { text: 'more upright stance', at: 2 }],
      notes: [
        'Shell reduction is reversible. The snapper\'s cruciform plastron frees room for the ventral thigh muscles and a more parasagittal stance; the pectoralis gains an abduction role.',
        'Payoff: female snappers walk over 1 km overland to nest. The exposed belly is also why snappers bite at anything.'
      ]
    }),

    K.plate('accessory', 'Softshells', {
      tier: 2, min: 1.5, mini: turtle('Trionychia'),
      head: { name: 'Breathing and peeing, oddly' },
      panels: [
        I('ph_Apalone.jpg', '_Apalone spinifera_ · salamanderdance · iNaturalist · CC BY-NC', { label: 'snorkel nose' }),
        M('da950fecaa77479984c0bb2e37aa9a7d', '_Apalone spinifera_ · Michigan Herpetology (UMMZ) · Sketchfab', { label: 'soft shell, bony disc', short: '_Apalone_ skeleton', aspect: 16 / 10 })
      ],
      foot: [{ text: 'cloacal bursae: breathe by the rear' }, { text: 'urea out the mouth', at: 1 }],
      notes: [
        'Aquatic turtles exchange gas across vascular cloacal bursae. _Rheodytes_ (Fitzroy River turtle) gets a large share of its O₂ this way while resting.',
        '⚠ Not "nearly entirely dependent". Say "a large fraction while resting".',
        'Chinese softshell excretes urea through its mouth, rinsing the buccal cavity while submerged (Ip et al. 2012; verify).',
        'Softshells and the pig-nosed turtle breathe with only the nostril tip out of the water.'
      ]
    }),

    K.plate('neck', 'Neck retraction', {
      min: 2,
      head: { name: 'Hiding the head' },
      panels: [
        I('D02_turtle_neck_retraction.gif', 'Schematic after Werneburg & Maier 2019'),
        I('ph_Chelodina.jpg', '_Chelodina_ · Dominic Williams · iNaturalist · CC BY', { label: 'pleurodire: neck to the side', at: 1 })
      ],
      foot: [
        { text: 'stiff skull, braced two ways', at: 2 },
        { text: 'jaw-muscle pulley: two different bones', m: 'a1', at: 2 }
      ],
      notes: [
        'Pleurodires fold the neck sideways under the shell rim; cryptodires pull it straight back in a vertical S.',
        'Both have a rigid (akinetic) skull, built two ways: cryptodires brace the braincase wall with the epipterygoid, pleurodires with a flange of the parietal. The jaw-muscle pulley (trochlea) is on the otic region in cryptodires, on the pterygoid in pleurodires. Same function, different bone: not homologous.',
        'Hypothesis: how the embryo tucks its neck loads the palatoquadrate differently, and that sets which route the skull takes.'
      ]
    }),

    K.plate('neck2', 'Akinetic skulls', {
      tier: 2, min: 1.5,
      head: { name: 'Akinesis on the turtle tree' },
      panels: [I('WerneburgMaier2019_Fig2_akinesis-on-turtle-tree.jpg', 'Werneburg & Maier 2019')],
      notes: ['Arrow: increasing quadrate size and neck mobility, decreasing kinesis.']
    }),

    K.plate('matamata', 'Matamata', {
      min: 1.5, mini: turtle('Pleurodira'),
      head: { name: '_Chelus_', facts: 'matamata' },
      panels: [
        I('ph_Chelus.jpg', '_Chelus fimbriata_ · Maël Dewynter · iNaturalist · CC BY-NC', { label: 'matamata' }),
        I('D03_matamata_suction.gif', 'Schematic after Lemell et al. 2002', { at: 1 })
      ],
      foot: [{ text: 'mouth open in 20 ms', at: 1 }, { text: 'suction, like a fish', at: 1 }, { text: 'huge hyoid, vestigial tongue', at: 2 }],
      notes: [
        'Called in Caudata: a tetrapod that went back to suction feeding. Slow stalk, then a head thrust, maximum gape in ~20 ms; the suction is the last ~10 ms.',
        'The hyoid covers the whole floor of the mouth and the tongue is vestigial, so it takes up no volume. Callback: a huge hyoid was the salamander ID cue; the matamata is the exception.',
        'Contrast: alligator snapping turtle, a jaw-snapper with a pink worm-like tongue lure.'
      ]
    }),

    K.plate('matamata2', 'Matamata hyoid', {
      tier: 2, min: 2, mini: turtle('Pleurodira'),
      head: { name: '_Chelus_ hyoid and neck' },
      panels: [
        I('Lemell2002_Fig2_matamata-skull-hyoid-CT.jpg', 'Lemell et al. 2002', { label: 'hyoid = mouth floor' }),
        I('Lemell2002_Fig5_matamata-strike-sequence.jpg', 'Lemell et al. 2002', { at: 1 })
      ],
      notes: ['Head thrust at ~178 cm/s; full gape cycle ~83 ms. Neck folded C3–C7 like a spring.']
    }),

    K.plate('life', 'Life history', {
      min: 1.5,
      head: { name: 'Sex and age' },
      panels: [I('ph_Aldabrachelys.jpg', '_Aldabrachelys gigantea_ · Rafi Amar · iNaturalist · CC BY-NC', { label: 'giant tortoise' })],
      foot: [{ text: 'single phallus' }, { text: 'TSD: turtles · crocodylians · tuatara', at: 1 }, { text: 'slow senescence', at: 2 }],
      notes: [
        'A single, large phallus stored in the cloaca; the shell keeps the cloacae apart. Contrast _Sphenodon_ (none) and squamates (paired hemipenes), coming up.',
        'Temperature-dependent sex determination in many turtles, all crocodylians, and the tuatara: one thread through today.',
        'Negligible or slow senescence in many turtles (da Silva et al. 2022; Reinke et al. 2022). Jonathan, Seychelles giant tortoise on St Helena, 190+.',
        '⚠ Drop the "Civil War musket balls dated by lead isotopes" story (no source found) and "functionally immortal".'
      ]
    }),

    K.plate('leatherback', 'Leatherback', {
      tier: 2, min: 1, mini: turtle('Americhelydia'),
      head: { name: 'Leatherback', facts: '_Dermochelys_' },
      panels: [
        I('ph_Dermochelys.jpg', '_Dermochelys coriacea_ · azure27014 · iNaturalist · CC BY-NC'),
        M('4974c93644a24da280fde68cba74a12d', SF('Model 95A - Adult Leatherback Sea Turtle', 'DigitalLife3D', 'CC BY-NC 4.0'), { short: 'Leatherback', aspect: 16 / 10 })
      ],
      foot: [{ text: 'warm by bulk' }, { text: 'countercurrent flippers' }, { text: 'insulating fat' }, { text: 'carapace of ossicles' }],
      notes: ['Countercurrent retia in the flippers (as in tunas and lamnid sharks); a carapace reduced to a mosaic of ossicles in leathery skin.']
    }),

    /* ============================================================ crocodylians */
    K.part('p-crocs', 'Crocodylia'),

    K.tree('croc-tree', 'Crocodylia', {
      min: 1.5, src: CROCODYLIA,
      steps: [{}, { hi: ['Alligatoridae'] }, { hi: ['Gavialidae'] }],
      notes: [
        '~27–28 species: the last of the crocodile line (Pseudosuchia/Crurotarsi). Aves is the bird line, lecture 4.',
        '_Alligator_: US + China, the same disjunct pattern as cryptobranchids (Caudata).',
        '⚠ The 440 notes call _Tomistoma_ "convergently narrow". Molecular data put _Tomistoma_ with _Gavialis_, so the narrow snout is probably shared.',
        'Narrower snouts eat more fish; the gharial is the extreme (level 2: the snouts slide).'
      ]
    }),

    K.plate('croc-skull', 'Archosaur skull', {
      min: 2,
      head: { name: 'An archosaur skull', facts: '_Alligator_' },
      panels: [
        M('3c393dba840b4c03b7ce1da205a08df3', SF('Alligator Skull', 'Eric Bauer'), { label: 'turn it: see the palate', short: '_Alligator_ skull, palate', aspect: 16 / 10 })
      ],
      foot: [
        { text: 'two temporal openings' },
        { text: 'antorbital + mandibular openings', at: 1 },
        { text: 'teeth in sockets (thecodont)', at: 2 },
        { text: 'secondary palate', at: 3 },
        { text: 'osteoderms in the skin', at: 4 }
      ],
      notes: [
        'Archosaur marks: an antorbital opening in front of the eye (in crocodylians closed over, a fossa at most) and a mandibular fenestra in the lower jaw. Teeth sit in sockets, as in mammals; replaced continuously.',
        'Secondary palate: the nasal passage runs back over a bony shelf to open far behind, with a palatal (gular) valve, so the mouth can be open underwater while the nostrils breathe.',
        'Callback to the fenestrae slide: the upper temporal openings are small in crocodylians; the lower one is bounded by a complete bar.',
        'Osteoderms (build 4): bony plates in the dermis under the back scutes, not fused to the skeleton (contrast the turtle shell, which is). Birds, the other archosaurs, have none.',
        'Pretest Q2: roadkill in the USA with two temporal openings, a mandibular fenestra and osteoderms = an American alligator (Crocodylia; _Alligator mississippiensis_, or the American crocodile in south Florida). Two openings = diapsid; mandibular fenestra = archosaur; osteoderms rule out a bird.'
      ]
    }),

    K.plate('croc-teeth', 'Alligator or crocodile?', {
      min: 1,
      head: { name: 'Alligator or crocodile?' },
      panels: [
        I('ph_Alligator.jpg', '_Alligator mississippiensis_ · Josiah Smith · iNaturalist · CC BY-NC', { label: '_Alligator_: lower teeth hidden' }),
        I('ph_Crocodylus-niloticus.jpg', '_Crocodylus niloticus_ · Josef Stulz · iNaturalist · CC BY-NC', { label: '_Crocodylus_: 4th tooth shows', at: 1 })
      ],
      foot: [{ text: '4th dentary tooth', at: 1 }],
      notes: ['Alligators hide the lower teeth when the mouth is shut: the broad upper jaw overlaps them. Crocodiles show the 4th dentary tooth, which sits in a notch on the side of the snout.']
    }),

    K.plate('croc-id', 'Snouts', {
      tier: 2, min: 1,
      head: { name: 'Snouts' },
      panels: [
        M('47e21ba8ab594048a5e6174938a46665', SF('Alligator Skull', 'RISD Nature Lab'), { label: '_Alligator_', short: '_Alligator_ skull', aspect: 16 / 10 }),
        M('607ff43ac31a44a1b3d474965631f7d9', SF('Gharial Skull (NHMW-ZOO-HS-40.835)', 'Natural History Museum Vienna', 'CC BY-NC 4.0'), { label: '_Gavialis_', short: 'Gharial skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'broad snout' }, { text: 'narrow snout → more fish', at: 1 }],
      notes: ['Narrower snouts eat more fish. The gharial is the extreme; _Tomistoma_ is close behind.']
    }),

    K.plate('heart', 'Heart', {
      min: 3,
      head: { name: 'Four chambers that can act like three' },
      panels: [
        I('Cook2017_Fig13_three-arterial-trunks.jpg', 'Cook et al. 2017', { label: 'two aortas' }),
        I('Cook2017_Fig10_foramen-of-Panizza.jpg', 'Cook et al. 2017', { label: 'foramen of Panizza', at: 1 })
      ],
      foot: [{ text: 'left aorta ← right ventricle' }, { text: 'cog-teeth', at: 2 }, { text: 'right-to-left shunt', at: 2 }],
      notes: [
        '_Crocodylus niloticus_. Fully divided ventricles, as in birds and mammals.',
        'But two aortas: the left aorta arises from the *right* ventricle, the right aorta from the left. They connect through the foramen of Panizza, a small window at their bases found in no other vertebrate.',
        'Toothed connective-tissue nodules ("cog-teeth") in the pulmonary outflow can partly close it, sending right-ventricle blood out the left aorta and bypassing the lungs in dives and during digestion. (The gastric-acid hypothesis is contested.)',
        'So: a four-chambered heart that can choose to run like a three-chambered one. Exam ID: foramen of Panizza = Crocodylia.',
        'No oval fossa (as in birds, monotremes, other reptiles). Your `alligator_xsec.png` fits here.'
      ]
    }),

    K.plate('heart2', 'Outflow cartilages', {
      tier: 2, min: 1.5,
      head: { name: 'Outflow cartilages' },
      panels: [I('Cook2017_Fig15_outflow-cartilages.jpg', 'Cook et al. 2017')],
      foot: [{ text: 'two cartilages, not one' }],
      side: true,
      notes: ['Corrects White 1956\'s one-cartilage account to two.']
    }),

    K.plate('piston', 'Hepatic piston', {
      min: 3,
      head: { name: 'Breathing with the liver' },
      panels: [I('D04_croc_hepatic_piston.gif', 'Schematic after Farmer & Carrier 2000', { label: 'diaphragmaticus' })],
      foot: [{ text: 'pubis + gastralia → liver', at: 1 }, { text: 'one-way airflow in the lung', at: 2 }],
      legend: SHORTEN,
      side: true,
      notes: [
        'Crocodylians still breathe with ribs (the amniote rule), and add a piston: the diaphragmaticus runs from the pubis and gastralia to the liver and pulls it back, drawing air into the lungs.',
        'Contrast the turtle "diaphragmaticus" (= transversus): same name, different muscle. "Two names, not homologous" moment of the day.',
        'Unidirectional airflow in alligator lungs, as in birds, with no air sacs (Farmer & Sanders 2010). Sets up lecture 4: one-way flow is probably archosaurian.',
        'Nerve for the exam question: the rib and trunk muscles are spinal nerves; the larynx/glottis is X.'
      ]
    }),

    K.plate('gut', 'Stomach', {
      tier: 2, min: 2,
      head: { name: 'Stomach', facts: '_Crocodylus niloticus_' },
      panels: [
        I('Shaker2021_Fig1_croc-GI-in-situ.jpg', 'Shaker & Ibrahium 2021'),
        I('Shaker2021_Fig2_croc-two-sac-stomach.jpg', 'Shaker & Ibrahium 2021', { at: 1 })
      ],
      foot: [{ text: 'muscular fundic sac', at: 1 }, { text: 'gastroliths', at: 2 }, { text: 'no caecum', at: 2 }],
      notes: [
        'Two-sac stomach: a large fundic sac with three muscle layers (gizzard-like, as in birds) and a small pyloric sac. Caimans have a single sac.',
        'Double duodenal loop with the pancreas on it (_Alligator_ single).'
      ]
    }),

    K.plate('jaw', 'Crocodylian jaw', {
      tier: 2, min: 2,
      head: { name: 'Jaw', facts: 'the retroarticular lever' },
      panels: [
        I('J5_alligator_jaw.gif', '_Alligator mississippiensis_ · OUVC 10389 · Witmer Lab · MorphoSource 000542268'),
        M('3d87992f50434bfb8d762bd2a3d41994', SF('3D Jaw muscles of Crocodylus moreletii', 'Holliday Lab'), { label: 'adductors: close the jaw', m: 'a1', short: 'Crocodile jaw muscles', at: 1 })
      ],
      legend: SHORTEN,
      notes: ['Depressor mandibulae (arch 2, VII) pulls up on the retroarticular process behind the joint; the adductors (arch 1, V) close. Same rule as salamanders.']
    }),

    K.plate('limbs', 'Gallop or grip', {
      tier: 2, min: 2,
      head: { name: 'Crocodylids vs. alligatorids' },
      panels: [I('Allen2014_Fig1_croc-limb-muscles.jpg', 'Allen et al. 2014')],
      foot: [{ text: 'crocodylids: long fibers → gallop', m: 'limb' }, { text: 'alligatorids: thick muscles → force', m: 'limb', at: 1 }, { text: 'caudofemoralis: tail pulls the femur', m: 'limb', at: 2 }],
      side: true,
      notes: [
        'Long fibers = long fascicles (speed, displacement); thick = big cross-section (force). Crocodylids gallop; alligatorids rarely do.',
        'Caudofemoralis longus, tail to femur: the largest locomotor muscle, and the one you reconstruct in theropods (lecture 4).'
      ]
    }),

    K.plate('forelimb', 'Forelimb', {
      tier: 2, min: 1.5,
      head: { name: 'Forelimb' },
      panels: [
        I('F3_alligator_forelimb.gif', '_Alligator mississippiensis_ · UF Herp 21461 · oVert · MorphoSource 000600642'),
        I('Meers2003_Fig2_alligator-brachial-plexus.jpg', 'Meers 2003', { label: 'brachial plexus: spinal nerves 7–11', at: 1 })
      ],
      legend: SHORTEN,
      notes: ['Forelimb muscles are conservative across all crocodylians. Brachial plexus from spinal nerves 7–11 (lizards ~6–10, lecture 3).']
    }),

    K.plate('klink', 'Croc limbs in 3D', {
      tier: 2, min: 1,
      head: { name: '_Crocodylus porosus_' },
      panels: [
        I('Klinkhamer2017_Fig5_croc-forelimb-3D.jpg', 'Klinkhamer et al. 2017'),
        I('Klinkhamer2017_Fig12_croc-hindlimb-3D.jpg', 'Klinkhamer et al. 2017', { at: 1 })
      ],
      foot: [{ text: 'hindlimb varies most', m: 'limb', at: 1 }],
      notes: ['Digital dissection. The hindlimb carries most of the variation among crocodylians.']
    }),

    K.plate('iso', 'ISOs', {
      tier: 2, min: 1,
      head: { name: 'Integumentary sensory organs' },
      panels: [I('ph_Crocodylus-acutus.jpg', '_Crocodylus acutus_ · jimdaniels · iNaturalist · CC BY-NC', { label: 'ISOs: the dots on the jaws' })],
      foot: [{ text: 'dome pressure receptors' }, { text: 'nerve V' }, { text: 'more sensitive than a fingertip', at: 1 }],
      notes: ['On the jaws (all over the body in crocodylids), innervated by V. How a croc carries hatchlings in its mouth (Leitch & Catania 2012).']
    }),

    /* ============================================================ Sphenodon */
    K.part('p-sphen', '_Sphenodon_'),

    K.plate('tuatara', 'Tuatara', {
      min: 1,
      head: { name: '_Sphenodon punctatus_', facts: 'tuatara' },
      panels: [
        I('ph_Sphenodon-body.jpg', '_Sphenodon punctatus_ · Emma Rowell · iNaturalist · CC BY-NC'),
        M('13e036e489d34dae94a08ea16d7b6fe8', SF('Tuatara (NHMW-ZOO-HS-32311)', 'Natural History Museum Vienna', 'CC BY-NC 4.0'), { short: 'Tuatara', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: '1 species' }, { text: 'New Zealand islands', at: 1 }, { text: 'active at 5–12 °C', at: 1 }],
      notes: [
        'One species, the last rhynchocephalian; the group was diverse and global in the Mesozoic. "_S. guntheri_" was sunk in 2010 on genetic data. ⚠ The 440 notes list two.',
        'Sister to Squamata (Lepidosauria), so it is the comparison that tells you what is new in lizards and snakes (lecture 3).',
        '_sphēn_ wedge + _odōn_ tooth. Tuatara is Māori for "peaks on the back".'
      ]
    }),

    K.plate('sph-skull', '_Sphenodon_ skull', {
      min: 2,
      head: { name: 'The textbook diapsid skull' },
      panels: [
        M('2d4a344ba82546b0973a8e51894c172a', '"Tuatara Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'bones colored', short: 'Tuatara skull', aspect: 16 / 10 })
      ],
      foot: [{ text: 'two complete arches' }, { text: 'lower bar: re-evolved', at: 1 }, { text: 'parietal eye', at: 2 }, { text: 'no eardrum', at: 2 }],
      notes: [
        'Complete lower temporal bar: the jugal meets the quadratojugal and squamosal. Two openings, two arches: the skull from the hook slide.',
        '⚠ Not "the most primitive diapsid skull". Most Mesozoic rhynchocephalians had an open lower bar; _Sphenodon_ re-evolved it, which is what the strong-front-bite idea predicts.',
        'Squamates lose the lower bar (lecture 3: the quadrate swings).',
        'Parietal ("third") eye with lens and retina under the skin, most visible in hatchlings. No tympanum, no external ear opening.'
      ]
    }),

    K.plate('teeth', 'Saw and groove', {
      min: 2,
      head: { name: 'Saw and groove' },
      panels: [I('J3_Sphenodon_propalinal_shear.gif', '_Sphenodon punctatus_ · UF Herp 14110 · oVert · MorphoSource 000011010')],
      foot: [{ text: 'acrodont' }, { text: 'maxillary + palatine rows', at: 1 }, { text: 'jaw slides forward', at: 2 }],
      side: true,
      legend: SHORTEN,
      notes: [
        'Acrodont teeth: fused on top of the jaw crest, not replaced in adults. Contrast thecodont (sockets: crocodylians, mammals) and pleurodont (on the inner side of the jaw: most lizards, lecture 3).',
        'Two upper rows: maxillary + palatine. ⚠ The 440 notes say the second row is pterygoid. It is the *palatine*.',
        'The dentary row closes into the groove between them, then the lower jaw slides forward: a fore-aft sawing stroke. Old adults wear the teeth flat.'
      ]
    }),

    K.grid('gastralia', 'Gastralia', {
      min: 1, reveal: 'col',
      head: ['', 'kept', 'in the plastron', 'lost'],
      rows: [['gastralia', 'crocodylians · _Sphenodon_', 'turtles', 'squamates · birds · mammals']],
      notes: [
        'Belly ribs: dermal bones in the ventral body wall. Three of today\'s four keep them in some form.',
        '_Sphenodon_ also has uncinate processes on the ribs, as in birds; and no intromittent organ (cloacal apposition), so hemipenes are a squamate novelty. Tables of who has what organ: turtles and crocodylians one phallus, _Sphenodon_ none, squamates two.'
      ]
    }),

    K.plate('sph-repro', 'No hemipenes', {
      tier: 2, min: 1,
      head: { name: '_Sphenodon_ trunk' },
      panels: [M('d4c51970dac94f39bceb47916b73c717', '_Sphenodon punctatus_ UF 14110 · Blackburn Lab · Sketchfab', { label: 'ribs, uncinates, gastralia', short: '_Sphenodon_ skeleton', aspect: 16 / 9 })],
      foot: [{ text: 'uncinate processes' }, { text: 'gastralia', at: 1 }, { text: 'no hemipenes', at: 1 }],
      notes: ['The _Sphenodon_ hypaxials are the comparison set for the turtle breathing muscles.']
    }),

    K.plate('scales', 'Scales', {
      tier: 2, min: 1,
      head: { name: 'Scales' },
      panels: [I('Chang2009_Fig1_reptile-scale-types.jpg', 'Chang et al. 2009')],
      foot: [{ text: 'β-keratin' }, { text: 'no follicle', at: 1 }],
      side: true,
      notes: ['Reptile scales are β-keratin over a dermal core with no follicle: the key difference from feathers and hair (lectures 4 and 5). Callback to the amniote keratin row.']
    }),

    /* ============================================================ review */
    K.clues('pairs', 'Smallest clade', {
      min: 1.5,
      rows: [
        { c: ['kangaroo + crocodile'], a: 'Amniota' },
        { c: ['crocodile + _Dimetrodon_'], a: 'Amniota' },
        { c: ['_Sphenodon_ + eagle'], a: 'Diapsida' },
        { c: ['lizard + turtle'], a: 'Diapsida' },
        { c: ['frog + turtle'], a: 'Tetrapoda' }
      ],
      notes: ['All five are from past exams (2018 exam 2, 2020 exam 2). Turtle + pigeon would be Archelosauria; turtle + lizard is Diapsida whichever way turtles go.']
    }),

    K.clues('test', 'If I tell you on a test…', {
      min: 2.5,
      rows: [
        { c: ['amnion · chorion · allantois', 'keratinized skin, claws', 'ribs fill the lungs'], a: 'Amniota' },
        { c: ['one temporal opening'], a: 'Synapsida', more: true },
        { c: ['diapsid with no temporal openings', 'girdles inside the ribs', 'beak, no teeth'], a: 'Testudines' },
        { c: ['broad overlapping ribs, no intercostals, ~260 Ma'], a: 'stem turtle (_Eunotosaurus_)', more: true },
        { c: ['neck folds sideways'], a: 'Pleurodira', more: true },
        { c: ['antorbital + mandibular openings', 'osteoderms', 'thecodont', 'secondary palate', 'foramen of Panizza'], a: 'Crocodylia' },
        { c: ['lower temporal bar', 'acrodont', 'palatine tooth row', 'gastralia', 'no hemipenes'], a: '_Sphenodon_' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['box turtle', 'sea turtle', 'softshell', 'matamata', 'snapping turtle', 'alligator', 'gharial', 'Nile crocodile', 'tuatara', 'iguana', 'pigeon'].map((text) => ({ text })),
      notes: ['Pretest Q5 asks shark, tuna, salamander, turtle, human, sparrow: turtle goes with the sparrow (Archelosauria), not with the salamander. 2018 exam 2 asked "river turtle, sea turtle"; 2022 exam 2 asked alligator with aetosaur and sphenosuchian (crocodile-line fossils, not taught this year).']
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Testudines'] }, { hi: ['Archosauria'] }, { hi: ['Lepidosauria'] }],
      notes: ['Turtles + lepidosaurs was also accepted on past tests.']
    }),

    K.models('models', '3D models', { notes: ['Every model from the deck. Click one to turn and zoom it live (needs the network). For students afterwards; skip in class.'] }),

    K.practiceTips({ lines: ['Turtles: sister to archosaurs'] })
  ];

  window.DECK = { title: 'Diapsida', session: 50, minutes: 50, segments };
})();
