/* Lecture 2 of 5: Amniota, then Testudines, Crocodylia, Sphenodon. One class (~50 min) at level 1.
 * From lectures/outlines/L2_Turtles_Crocodylians_Sphenodon.md, the BIO 440 turtle, Sphenodon/croc and
 * Permian-amniote lectures and notes, the 2018–2022 exams, the 2026 pretest, and the lec25 (Caudata) delivery.
 * Level 1 is what the exams ask: the egg membranes and other amniote traits, what temporal fenestrae
 * are for and who has them, the shell and where it came from, breathing in a box and with a liver,
 * the crocodylian heart, Sphenodon's skull and teeth, smallest-clade pairs, and the tree.
 * Level 2 keeps the rest.
 * Words on slides and in notes follow the instructor's own phrasing (440 and 365 transcripts, the old
 * PowerPoints): plain words first and the term after ("bones in the skin", "belly ribs", "socket teeth"),
 * short fragments, and notes written the way he says it in class. */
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
        'One class. Level 1 is ~50 min; level 2 (L) adds extras, and then the clock spills into a second day.',
        'Rough plan: amniotes ~13 min, turtles ~15, crocodylians ~11, _Sphenodon_ ~6, pairs/clues/tree ~6.',
        'Caudata ran out at the tongues. If we\'re behind at the croc heart, say the liver piston in one sentence and go to _Sphenodon_. The clues and the tree are what the test looks like, so don\'t skip those.',
        'Three groups, each the last of a big Mesozoic radiation, each weird in one system: turtles the trunk, crocodylians the heart and lungs, _Sphenodon_ the skull and teeth.'
      ]
    }),

    K.plate('hook', 'Two diapsids', {
      min: 1,
      head: { name: 'Two diapsids', facts: '_Sphenodon_ · _Chelydra_' },
      panels: [I('WerneburgPreuschoft2024_Fig1_Sphenodon-Chelydra-temporal-terms.jpg', 'Werneburg & Preuschoft 2024')],
      foot: [{ text: 'two temporal fenestrae' }, { text: 'no fenestrae at all', at: 1 }, { text: 'so how is it a diapsid?', at: 2 }],
      side: true,
      notes: [
        'Same bones on both skulls. The tuatara has two holes, two complete bars. The snapping turtle? No holes at all.',
        'So how is a turtle a diapsid with zero holes? Hold that; we answer it at the fenestrae slide.',
        'This goes back to newts: the hole in the top of a newt skull, and "amniotes do this a couple of different ways". Today is that.',
        'Exam: 2018 exam 1 had a sea-turtle skull, label ten bones. They\'re all on this figure: premaxilla, maxilla, jugal, quadratojugal, squamosal, postorbital, parietal, frontal, prefrontal, quadrate.'
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Diapsida',
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Diapsida'] }],
      notes: ['The branch we skipped when we did frogs and salamanders: Amniota. Diapsida = Sauria, for the living ones.']
    }),

    /* ============================================================ amniotes */
    K.part('p-amniota', 'Amniota'),

    K.tree('amniotes', 'Amniota', {
      min: 2, src: AMNIOTA, subs: true,
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Synapsida', 'Diapsida'] }, { hi: ['Testudines', 'Crocodylia', 'Sphenodon'] }],
      marks: [
        { on: 'Amniota', text: 'three sacs around the embryo', at: 1 },
        { on: 'Synapsida', text: 'one hole', at: 2 },
        { on: 'Diapsida', text: 'two holes', at: 2 }
      ],
      notes: [
        'Two groups of amniotes alive today. Synapsids: that\'s us, mammals, plus things like _Dimetrodon_, which is not a dinosaur. It\'s closer to you than to any dinosaur. Diapsids: everything else, birds included. Mammals get their own day.',
        'Build 3: today we do three of them, one from each part of Diapsida. Squamates and birds get their own lectures.',
        'Turtles sister to archosaurs has the most evidence. Turtles with lepidosaurs, I\'ve accepted that on past tests too.',
        'This is the "smallest clade" question, every year: kangaroo + crocodile = Amniota; crocodile + _Dimetrodon_ = Amniota; _Sphenodon_ + eagle = Diapsida; frog + turtle = Tetrapoda.'
      ]
    }),

    K.plate('egg', 'The amniote egg', {
      min: 2.5,
      head: { name: 'The amniote egg', facts: 'the embryo makes three sacs' },
      panels: [
        I('amniote-egg-yolk.svg', 'Drawn for this deck', { swap: [{ src: 'amniote-egg-amnion.svg', at: 1 }, { src: 'amniote-egg-allantois.svg', at: 2 }, { src: 'amniote-egg-chorion.svg', at: 3 }] })
      ],
      foot: [{ text: 'the trade-off: internal fertilization', at: 3 }],
      notes: [
        'Build 0: an embryo and a yolk. Every vertebrate egg has that. A fish egg or a frog egg stops there, and it trades water and waste freely with whatever\'s around it, so it has to be somewhere wet.',
        'The trick: the yolk comes from mom, but the three sacs come from the embryo itself. A chicken egg doesn\'t have a chorion when it\'s laid. The embryo builds them.',
        'Amnion (build 1): a sac around just the embryo, full of fluid. It names the group.',
        'Allantois (build 2): basically a waste sack, off the hindgut. Stores the nitrogen waste (uric acid in most reptiles and birds), and helps with gas exchange.',
        'Chorion (build 3): goes around the whole thing, yolk included, right under the shell. Gas exchange, and it helps the egg not dry out. In placental mammals, chorion + allantois make the placenta.',
        '⚠ The one people mix up on tests: amnion vs. chorion. Amnion = just the embryo. Chorion = everything.',
        'Trade-off: the shell goes on before the egg is laid, so the sperm have to get there first. All amniotes fertilize internally.',
        'Not "how we got onto land": tetrapods were already on land, and plethodontids lay eggs on land with no amnion. What it buys you is not having to go back to the water, and skipping the larva.',
        'Exam: 2020 exam 2, "name one membrane amniotes make, and three other traits". Next slide is the three other traits.'
      ]
    }),

    K.grid('amniote-traits', 'Amniotes: more than the egg', {
      min: 2, reveal: 'row',
      head: ['', 'amniotes', 'frogs & salamanders'],
      rows: [
        ['eggs', 'three embryo sacs', 'no sacs: keep it wet'],
        ['fertilization', 'internal', 'mostly external'],
        ['skin', 'keratin in the skin', 'thin, breathes'],
        ['fingers & toes', 'claws', 'no claws'],
        ['breathing', 'ribs used to breathe', 'pump with the throat'],
        ['babies', 'no larva', 'larva in the water, mostly']
      ],
      notes: [
        'This goes back to Caudata: newts thicken up the keratin, but don\'t have the proteins that glue it into our kind of skin. Salamandroids fertilize internally with a spermatophore. Plethodontids skip the larva. Each one gets part of the way there; amniotes have the whole set.',
        'Claws: keratin wrapped around the last bone of the finger. Look at a frog or a salamander: no claws. You have them; they\'re your fingernails.',
        'Ribs used to breathe: muscles swing the ribs out and that pulls air in. Frogs and salamanders push air in with the floor of the mouth. Turtles are about to break this rule, and crocodylians add a liver piston.',
        'Any three of these answers the 2020 exam question.'
      ]
    }),

    K.plate('fenestrae', 'Temporal fenestrae', {
      min: 2,
      head: { name: 'Temporal fenestrae', facts: 'holes for the jaw muscles' },
      panels: [I('WerneburgPreuschoft2024_Fig18_temporal-openings-on-amniote-tree.jpg', 'Werneburg & Preuschoft 2024')],
      foot: [
        { text: 'no stress, no bone', m: 'a1' },
        { text: 'synapsids: one hole · diapsids: two', at: 1 },
        { text: 'turtles: closed back up', at: 2 },
        { text: 'evolved more than once', at: 3 }
      ],
      side: true,
      notes: [
        'What are they for? The jaw closers, adductor mandibulae (arch 1, V), bulge through the hole and anchor around the edge. Bigger muscle, stronger bite.',
        'Why there? Bone stays where the bite puts stress on it. Strong bite at the front: you keep a bar on the bottom. Strong bite at the back: you keep an arch on top. In between, nothing is carrying any load, so you lose the bone and get a window. So the homology is in the bones around the hole, not the hole itself.',
        'The figure, top to bottom: closed skulls in early tetrapods. Synapsids open one low hole (d, e). Reptiles try a bunch of things (f–l) and end up with the two-hole diapsid skull at the bottom (l). Turtles (i, k) close the holes back up and instead carve the skull away from behind, shaped by pulling the head into the shell.',
        'Exam (2018 exam 4): (a) what\'s the temporal fenestra for, (b, c) two groups that evolved them separately: synapsids, diapsids (newts too, from Caudata; the horned frog one I haven\'t been able to verify), (d) one that lost them: turtles.',
        'If someone asks why front vs. back bite matters, level 2 has the next slide.'
      ]
    }),

    K.plate('fenestrae2', 'Where the holes come from', {
      tier: 2, min: 2,
      head: { name: 'Front bite, back bite' },
      panels: [
        I('WerneburgPreuschoft2024_Fig5_anterior-vs-posterior-bite-arcades.jpg', 'Werneburg & Preuschoft 2024'),
        I('WerneburgPreuschoft2024_Fig14_force-inputs-summary.jpg', 'Werneburg & Preuschoft 2024', { at: 2 })
      ],
      foot: [{ text: 'front bite → bar on the bottom' }, { text: 'back bite → arch on top', at: 1 }, { text: 'both → two holes', at: 2 }],
      side: true,
      notes: ['Bone goes where the stress runs, and goes away where it doesn\'t. That\'s how turtles can close the holes back up and _Sphenodon_ can get its lower bar back.']
    }),

    /* ============================================================ turtles */
    K.part('p-turtles', 'Testudines'),

    K.tree('turtle-tree', 'Testudines (~360 sp)', {
      min: 1.5, src: TESTUDINES, subs: true,
      steps: [{}, { hi: ['Pleurodira'] }, { hi: ['Cryptodira'] }],
      marks: [{ on: 'Pleurodira', text: 'neck bends sideways', at: 1 }, { on: 'Cryptodira', text: 'neck pulls straight back', at: 2 }],
      notes: [
        'Not very many turtles: under 400 species. Fewer than sharks. Two hotspots, the southeastern US and Southeast Asia, and almost none anywhere that freezes.',
        'Side-necked turtles are southern: South America, Africa, Australia. Chelids (matamata), podocnemidids, pelomedusids.',
        'Hidden-necked turtles are everywhere. Softshells + the pig-nosed turtle are sister to the rest. Then tortoises, box and river turtles; and the snappers, mud and musk turtles, and sea turtles.',
        'Past tests have asked "river turtle", "box turtle", "sea turtle".'
      ]
    }),

    K.plate('shell', 'The shell', {
      min: 2.5, mini: turtle('Testudines'),
      head: { name: 'The shell is the ribcage' },
      panels: [
        M('0b0d55197757487f80176ff8a312d537', SF('Esqueleto Trachemys scripta elegans', 'Museo [UV] Historia Natural'), { label: '_Trachemys_ skeleton', short: '_Trachemys_ skeleton', aspect: 16 / 10 }),
        M('064bb3110a5d4eae83419eeb7a3a311d', '_Chelydra serpentina_ MSB:Herp:73436 · Biodiversity · Sketchfab', { label: '_Chelydra_: bones colored', short: '_Chelydra_ skeleton', at: 2, aspect: 16 / 10 })
      ],
      foot: [
        { text: 'carapace: ribs + vertebrae + bones in the skin' },
        { text: 'scutes don\'t line up with the bones', at: 1 },
        { text: 'plastron: belly ribs + clavicles + interclavicle', at: 2 },
        { text: 'shoulder girdle inside the ribs', at: 3 },
        { text: 'no intercostals: ribs can\'t move', m: 'hypax', at: 4 }
      ],
      notes: [
        'Bones in the skin aren\'t the weird thing. Osteoderms (osteo, bone; derm, skin) evolved over and over: crocodylians, armadillos, ankylosaurs. The weird thing is what turtles do with them.',
        'They fuse the ribs to the vertebrae (frogs do that too, not that weird). The ribs broaden out until each one touches the next, and then they fuse rib to rib. Then they fuse the skin bone onto the ribs. That\'s the carapace.',
        '⚠ The 440 notes say the carapace is "fused to the spinal cord". It\'s fused to the vertebrae.',
        'Plastron: the belly ribs, fused together and to the carapace, plus the clavicles and interclavicle. So the bottom shell holds part of the shoulder girdle. (2020 exam 2: name four pectoral girdle bones in diapsids. Clavicle, interclavicle, scapula, coracoid.)',
        'Shoulder girdle inside the ribs: in the embryo the ribs grow out and over the scapula. Same parts, folded differently, about as far as it goes.',
        'This goes back to Caudata, the standing wave: a turtle can\'t bend its trunk at all. All the walking is in the legs.'
      ]
    }),

    K.plate('origin', 'Where the shell came from', {
      min: 2.5, mini: turtle('Testudines'),
      head: { name: 'Stem turtles', facts: 'Permian–Triassic' },
      panels: [I('Lyson2014_Fig7_turtle-trunk-rigidity-scenario.jpg', 'Lyson et al. 2014')],
      foot: [
        { text: '_Eunotosaurus_ 260 Ma: wide ribs, no intercostals', m: 'hypax', at: 1 },
        { text: '_Odontochelys_ 220 Ma: plastron, still has teeth', at: 2 },
        { text: '_Proganochelys_ 210 Ma: full shell, beak', at: 3 },
        { text: 'stiff body first, for digging?', at: 4 }
      ],
      side: true,
      notes: [
        'Left to right, the body gets stiffer. Basal amniote. _Eunotosaurus_: nine wide, overlapping, T-shaped ribs, fewer vertebrae in the trunk. _Odontochelys_: a plastron, no full carapace, still has teeth. _Proganochelys_: the whole shell, no teeth. Then a snapping turtle.',
        'Right side: in a normal amniote the ribs and the belly muscles do two jobs, hold the body stiff and breathe. Turtles split the jobs. The shell holds you stiff; a sling of belly muscle breathes.',
        '_Eunotosaurus_ has already lost its intercostals (no scars on the rib edges where they\'d attach), but it already has the breathing sling. So belly breathing shows up about 50 million years before the shell does. Big claws, a big forelimb: it was probably digging, and the stiff body started as a brace for digging, not as armor.',
        'Exam (2022 exam 2): "~250 Ma, large wide claws, a pronounced olecranon, broad flat overlapping ribs, bony plates in the skin, small teeth not in sockets, diapsid skull but no temporal fenestrae. What is it?" An early turtle, something like _Eunotosaurus_.',
        'Level 2 has the _Eunotosaurus_ ribs themselves.'
      ]
    }),

    K.plate('eunotosaurus', '_Eunotosaurus_', {
      tier: 2, min: 1.5,
      head: { name: '_Eunotosaurus_', facts: 'Middle Permian, ~260 Ma' },
      panels: [I('Lyson2014_Fig3_Eunotosaurus-T-ribs.jpg', 'Lyson et al. 2014')],
      foot: [{ text: '9 T-shaped ribs' }, { text: 'no intercostals', m: 'hypax', at: 1 }],
      side: true,
      notes: ['Nine wide, overlapping, stiff ribs. No scars on the front edges of the ribs where intercostals would pull, so no intercostals.']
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
        { text: '+ a sheet on the lung: nobody\'s sure', at: 3 }
      ],
      notes: [
        'Remember "ribs used to breathe"? The ribs are fused into the shell. They can\'t move. So how do you breathe in a box? The only parts that move are the soft skin in the leg pockets, and the shoulder girdle inside the shell.',
        'Out (build 1): the transversus, a sling under the guts, squeezes them up against the lungs.',
        'In (build 2): the oblique pulls the flank skin out, and the serratus swings the shoulder girdle forward. Body cavity gets bigger, guts drop, air comes in.',
        'Build 3: a sheet of muscle around the lung, the pulmonalis. Nobody\'s really sure what it does. Don\'t need the name.',
        'Water turtles also breathe through the butt (cloacal bursae). Level 2, the softshells.',
        'Exam (2018 exam 4): "compare how two vertebrates get oxygen; name a muscle, a structure and a nerve". Turtle and crocodile were both options. This slide and the liver piston are the answers.',
        'Cartoon drawn for this deck (tools/draw_turtle_breathing.py). Red = working.'
      ]
    }),

    K.plate('breathe-ct', 'Ventilation muscles', {
      tier: 2, min: 1,
      head: { name: 'Ventilation muscles' },
      panels: [I('Lyson2014_Fig1_turtle-ventilation-muscles-CT.jpg', 'Lyson et al. 2014')],
      notes: ['Stained CT: lungs blue, belly muscles pink.']
    }),

    K.plate('diaphragmaticus', '"Diaphragmaticus"', {
      tier: 2, min: 1.5,
      head: { name: 'Turtle and _Sphenodon_ belly muscles' },
      panels: [I('Lyson2014_Fig2_turtle-vs-Sphenodon-hypaxials.jpg', 'Lyson et al. 2014')],
      foot: [{ text: '"diaphragmaticus" is just the transversus', m: 'hypax' }],
      notes: ['The turtle "diaphragmaticus" isn\'t a diaphragm. It\'s the transversus everybody else has. And the crocodile diaphragmaticus is a different muscle again. Same name, not homologous.']
    }),

    K.plate('zhu', 'Shell reduction', {
      tier: 2, min: 2, mini: turtle('Americhelydia'),
      head: { name: 'Shrinking the shell' },
      panels: [
        I('ph_Chelydra.jpg', '_Chelydra serpentina_ · Joey Santore · iNaturalist · CC BY', { label: 'snapper on land' }),
        I('Zhu2011_Fig1_Chelydra-vs-Trachemys-plastron.jpg', '_Chelydra_ vs. _Trachemys_ · Zhu 2011')
      ],
      foot: [{ text: 'cross-shaped plastron' }, { text: 'room for bigger leg muscles', m: 'limb', at: 1 }, { text: 'stands more upright', at: 2 }],
      notes: [
        'You can shrink the shell back down. The snapper\'s little cross-shaped plastron makes room for bigger thigh muscles, and it stands up straighter. The pectoralis picks up a new job.',
        'Payoff: female snappers walk over a kilometer overland to nest. The downside: a soft exposed belly, which is why snappers bite at everything.'
      ]
    }),

    K.plate('accessory', 'Softshells', {
      tier: 2, min: 1.5, mini: turtle('Trionychia'),
      head: { name: 'Breathing and peeing, weirdly' },
      panels: [
        I('ph_Apalone.jpg', '_Apalone spinifera_ · salamanderdance · iNaturalist · CC BY-NC', { label: 'snorkel nose' }),
        M('da950fecaa77479984c0bb2e37aa9a7d', '_Apalone spinifera_ · Michigan Herpetology (UMMZ) · Sketchfab', { label: 'soft shell, bony disc', short: '_Apalone_ skeleton', aspect: 16 / 10 })
      ],
      foot: [{ text: 'breathe through the butt' }, { text: 'pee out the mouth', at: 1 }],
      notes: [
        'Water turtles can pump water over blood-filled sacs in the cloaca (cloacal bursae) and get oxygen that way. The Fitzroy River turtle, _Rheodytes_, gets a big chunk of its oxygen like this when it\'s resting.',
        '⚠ Not "almost entirely". Say "a big chunk, at rest".',
        'Chinese softshell gets rid of urea through its mouth, rinsing it out underwater (Ip et al. 2012; check this).',
        'Pig noses: the one thing that reliably eats adult turtles is crocodylians, and you\'re most at risk when you come up for air. So stick just the tip of the nose out, breathe, go back down.'
      ]
    }),

    K.plate('neck', 'Neck retraction', {
      min: 2,
      head: { name: 'Hiding the head' },
      panels: [
        I('D02_turtle_neck_retraction.gif', 'Schematic after Werneburg & Maier 2019'),
        I('ph_Chelodina.jpg', '_Chelodina_ · Dominic Williams · iNaturalist · CC BY', { label: 'side-neck: tucks it sideways', at: 1 })
      ],
      foot: [
        { text: 'skull locked stiff, two different ways', at: 2 },
        { text: 'jaw-muscle pulley on two different bones', m: 'a1', at: 2 }
      ],
      notes: [
        'Side-necked turtles bend the neck sideways, into an S, and tuck the head under the edge of the shell. Hidden-necked turtles pull it straight back, which gives the spine a truly atrocious angle. Bend most spines like that and you\'re paralyzed. How they don\'t? Nobody\'s really sure.',
        'And think about where the head goes: inside the ribcage, down by the heart.',
        'Both lock the skull stiff, but they build it two ways: hidden-necks brace the braincase with the epipterygoid, side-necks with a flange of the parietal. The pulley the jaw muscle wraps over is on a different bone too. Same job, different bone: not homologous.',
        'Neither is the primitive one. Stem turtles bent the neck sideways, but a lot less.'
      ]
    }),

    K.plate('neck2', 'Akinetic skulls', {
      tier: 2, min: 1.5,
      head: { name: 'Stiff skulls on the turtle tree' },
      panels: [I('WerneburgMaier2019_Fig2_akinesis-on-turtle-tree.jpg', 'Werneburg & Maier 2019')],
      notes: ['The arrow: bigger quadrate and a more mobile neck, less movement in the skull.']
    }),

    K.plate('matamata', 'Matamata', {
      min: 1.5, mini: turtle('Pleurodira'),
      head: { name: '_Chelus_', facts: 'matamata' },
      panels: [
        I('ph_Chelus.jpg', '_Chelus fimbriata_ · Maël Dewynter · iNaturalist · CC BY-NC', { label: 'matamata' }),
        I('D03_matamata_suction.gif', 'Schematic after Lemell et al. 2002', { at: 1 })
      ],
      foot: [{ text: 'mouth open in 20 ms', at: 1 }, { text: 'sucks prey in, like a fish', at: 1 }, { text: 'humongous hyoid, tiny tongue', at: 2 }],
      notes: [
        'I promised this one at the salamanders. The matamata is South America\'s version of a snapping turtle, but it does sort of the opposite. It sits on the bottom looking like a pile of leaves; something swims by; it throws its mouth open and sucks it in. Gape in about 20 ms.',
        'A snapping turtle bites down, like a gar. The matamata went back to the better way to eat in the water.',
        'How: a humongous hyoid, covering the whole floor of the mouth, and the tongue is basically gone so it doesn\'t take up room. This goes back to salamanders: a huge hyoid was the salamander clue. The matamata is the exception.',
        'Alligator snapping turtle, for contrast: snaps, with a pink worm-shaped lure on the tongue.'
      ]
    }),

    K.plate('matamata2', 'Matamata hyoid', {
      tier: 2, min: 2, mini: turtle('Pleurodira'),
      head: { name: '_Chelus_ hyoid and strike' },
      panels: [
        I('Lemell2002_Fig2_matamata-skull-hyoid-CT.jpg', 'Lemell et al. 2002', { label: 'hyoid = floor of the mouth' }),
        I('Lemell2002_Fig5_matamata-strike-sequence.jpg', 'Lemell et al. 2002', { at: 1 })
      ],
      notes: ['Head shoots out at ~178 cm/s; the whole gape cycle is ~83 ms. The neck folds up like a spring, C3–C7. The geniohyoid is split in two.']
    }),

    K.plate('life', 'Life history', {
      min: 1.5,
      head: { name: 'Sex and age' },
      panels: [I('ph_Aldabrachelys.jpg', '_Aldabrachelys gigantea_ · Rafi Amar · iNaturalist · CC BY-NC', { label: 'giant tortoise' })],
      foot: [{ text: 'one big phallus' }, { text: 'temperature sets sex: turtles · crocs · tuatara', at: 1 }, { text: 'they barely age', at: 2 }],
      notes: [
        'One phallus, and a big one, stored in the cloaca. The shells keep the two cloacae apart, so it has to reach. Compare _Sphenodon_ (none) and squamates (two hemipenes), coming up.',
        'Temperature of the nest sets the sex in a lot of turtles, all crocodylians, and the tuatara. That\'s a thread through today.',
        'Lots of turtles barely age: death rate doesn\'t climb with age the way it does in us (da Silva et al. 2022; Reinke et al. 2022). Jonathan, the giant tortoise on St Helena, is 190-something.',
        '⚠ Skip the Civil War musket-ball snapper story (I couldn\'t find a source) and "functionally immortal".'
      ]
    }),

    K.plate('leatherback', 'Leatherback', {
      tier: 2, min: 1, mini: turtle('Americhelydia'),
      head: { name: 'Leatherback', facts: '_Dermochelys_' },
      panels: [
        I('ph_Dermochelys.jpg', '_Dermochelys coriacea_ · azure27014 · iNaturalist · CC BY-NC'),
        M('4974c93644a24da280fde68cba74a12d', SF('Model 95A - Adult Leatherback Sea Turtle', 'DigitalLife3D', 'CC BY-NC 4.0'), { short: 'Leatherback', aspect: 16 / 10 })
      ],
      foot: [{ text: 'warm because it\'s huge' }, { text: 'countercurrent flippers' }, { text: 'fat for insulation' }, { text: 'shell: little bones in the skin' }],
      notes: ['Countercurrent exchangers in the flippers, same trick as tunas and lamnid sharks. The shell is down to a mosaic of little bones in leathery skin. Goes into cold water no other turtle can.']
    }),

    /* ============================================================ crocodylians */
    K.part('p-crocs', 'Crocodylia'),

    K.tree('croc-tree', 'Crocodylia (~27 sp)', {
      min: 1.5, src: CROCODYLIA,
      steps: [{}, { hi: ['Alligatoridae'] }, { hi: ['Gavialidae'] }],
      notes: [
        'All that\'s left of the crocodile line of archosaurs. Birds are the other line, lecture 4.',
        '_Alligator_ is in the US and China and nowhere else. Same pattern as the hellbenders and paddlefish: Asia and North America were connected in the Cretaceous.',
        'Alligatorids include the caimans down in South America. Most species are on the crocodile side, and that side gets huge: saltwater crocs over 20 ft.',
        '⚠ The 440 notes call _Tomistoma_ "convergently narrow". DNA puts _Tomistoma_ with the gharial, so the skinny snout is probably shared.',
        'Wider jaw, more turtles; skinnier jaw, more fish. But even alligators mostly eat fish. It\'s one turtle in ten vs. one in a thousand. (Level 2: snouts.)'
      ]
    }),

    K.plate('croc-skull', 'Archosaur skull', {
      min: 2,
      head: { name: 'An archosaur skull', facts: '_Alligator_' },
      panels: [
        M('3c393dba840b4c03b7ce1da205a08df3', SF('Alligator Skull', 'Eric Bauer'), { label: 'watch the underside: the palate', short: '_Alligator_ skull, palate', aspect: 16 / 10 })
      ],
      foot: [
        { text: 'two temporal fenestrae' },
        { text: 'antorbital + mandibular fenestrae', at: 1 },
        { text: 'socket teeth (thecodont)', at: 2 },
        { text: 'secondary palate', at: 3 },
        { text: 'bones in the skin (osteoderms)', at: 4 }
      ],
      notes: [
        'If I tell you on a test there\'s a mandibular fenestra, a hole in the lower jaw, that\'s an archosaur. Antorbital fenestra, a hole in front of the eye: archosaur too (in crocs it\'s closed over).',
        'Socket teeth: thecodont, theca, socket. The tooth has a root and the jaw wraps around it. Archosaurs and mammals. Replaced all their life in crocs.',
        'Secondary palate: the nose runs back over a shelf of bone and opens way at the back, with a flap that seals off the throat. So they can sit with the mouth open underwater and still breathe through the nose.',
        'Bones in the skin: under the scutes on the back. Not fused to the skeleton, which is the difference from a turtle. Birds don\'t have them.',
        'Pretest Q2: roadkill in the US with two temporal fenestrae, a mandibular fenestra and osteoderms. Two holes, diapsid; mandibular fenestra, archosaur; bones in the skin, not a bird. American alligator (or the American crocodile, way down in south Florida).'
      ]
    }),

    K.plate('croc-teeth', 'Alligator or crocodile?', {
      min: 1,
      head: { name: 'Alligator or crocodile?' },
      panels: [
        I('ph_Alligator.jpg', '_Alligator mississippiensis_ · Josiah Smith · iNaturalist · CC BY-NC', { label: '_Alligator_: lower teeth hidden' }),
        I('ph_Crocodylus-niloticus.jpg', '_Crocodylus niloticus_ · Josef Stulz · iNaturalist · CC BY-NC', { label: '_Crocodylus_: 4th tooth sticks up', at: 1 })
      ],
      foot: [{ text: '4th lower tooth', at: 1 }],
      notes: ['Alligator closes its mouth, you don\'t see the lower teeth: the wide upper jaw covers them. Crocodile closes its mouth, teeth going both directions, and that 4th lower tooth sticks up in a notch on the side of the snout. Crocs have the pointier head.']
    }),

    K.plate('croc-id', 'Snouts', {
      tier: 2, min: 1,
      head: { name: 'Snouts' },
      panels: [
        M('47e21ba8ab594048a5e6174938a46665', SF('Alligator Skull', 'RISD Nature Lab'), { label: '_Alligator_', short: '_Alligator_ skull', aspect: 16 / 10 }),
        M('607ff43ac31a44a1b3d474965631f7d9', SF('Gharial Skull (NHMW-ZOO-HS-40.835)', 'Natural History Museum Vienna', 'CC BY-NC 4.0'), { label: '_Gavialis_', short: 'Gharial skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'wide snout: more turtles' }, { text: 'skinny snout: more fish', at: 1 }],
      notes: ['The gharial is the extreme: India, mostly fish. _Tomistoma_, the false gharial, is close behind.']
    }),

    K.plate('heart', 'Heart', {
      min: 3,
      head: { name: 'Four chambers that can act like three' },
      panels: [
        I('Cook2017_Fig13_three-arterial-trunks.jpg', 'Cook et al. 2017', { label: 'two aortas' }),
        I('Cook2017_Fig10_foramen-of-Panizza.jpg', 'Cook et al. 2017', { label: 'foramen of Panizza', at: 1 })
      ],
      foot: [{ text: 'left aorta comes off the right ventricle' }, { text: 'cog-teeth', at: 2 }, { text: 'skip the lungs (shunt)', at: 2 }],
      notes: [
        '_Crocodylus niloticus_. Four chambers, ventricles fully split, like birds and like us.',
        'The weird thing: two aortas. The left aorta comes off the *right* ventricle, the right aorta off the left. And there\'s a little window between them at the base, the foramen of Panizza. No other vertebrate has it.',
        'Then little toothed knobs of tissue in the pulmonary outflow, the cog-teeth, can partly close it off. Now right-ventricle blood goes out the left aorta and skips the lungs. Useful on a dive, maybe while digesting. (The stomach-acid idea is argued about.)',
        'So: a four-chambered heart that can choose to act like a three-chambered one. If I tell you on a test "foramen of Panizza", that\'s a crocodylian.',
        'Your `alligator_xsec.png` would fit here.'
      ]
    }),

    K.plate('heart2', 'Outflow cartilages', {
      tier: 2, min: 1.5,
      head: { name: 'Outflow cartilages' },
      panels: [I('Cook2017_Fig15_outflow-cartilages.jpg', 'Cook et al. 2017')],
      foot: [{ text: 'two cartilages, not one' }],
      side: true,
      notes: ['The old account (White 1956) said one cartilage. It\'s two.']
    }),

    K.plate('piston', 'Hepatic piston', {
      min: 3,
      head: { name: 'Breathing with the liver' },
      panels: [I('D04_croc_hepatic_piston.gif', 'Schematic after Farmer & Carrier 2000', { label: 'diaphragmaticus' })],
      foot: [{ text: 'pubis + belly ribs pull the liver back', at: 1 }, { text: 'air goes one way through the lung', at: 2 }],
      legend: SHORTEN,
      side: true,
      notes: [
        'Crocodylians still use the ribs to breathe, the amniote way. Then they add a piston: a muscle from the pubis and the belly ribs to the liver. It pulls the liver back like a plunger, and air comes in.',
        'They call that muscle the diaphragmaticus. The turtle one is also "diaphragmaticus", and it\'s the transversus. Same name, different muscle, not homologous. Everything in anatomy has two names, except when two things have one.',
        'And the air goes one way through an alligator lung, like a bird, with no air sacs (Farmer & Sanders 2010). Hold that for birds: one-way airflow is probably an archosaur thing.',
        'For the oxygen question: the rib and belly muscles are spinal nerves; the larynx is X.'
      ]
    }),

    K.plate('gut', 'Stomach', {
      tier: 2, min: 2,
      head: { name: 'Stomach', facts: '_Crocodylus niloticus_' },
      panels: [
        I('Shaker2021_Fig1_croc-GI-in-situ.jpg', 'Shaker & Ibrahium 2021'),
        I('Shaker2021_Fig2_croc-two-sac-stomach.jpg', 'Shaker & Ibrahium 2021', { at: 1 })
      ],
      foot: [{ text: 'gizzard-like stomach', at: 1 }, { text: 'swallowed stones', at: 2 }, { text: 'no caecum', at: 2 }],
      notes: [
        'Two sacs: a big, thick, muscular one, basically a gizzard like a bird\'s, and a little one before the intestine. Caimans only have one.',
        'Double loop of the duodenum with the pancreas on it (_Alligator_ has one loop).'
      ]
    }),

    K.plate('jaw', 'Crocodylian jaw', {
      tier: 2, min: 2,
      head: { name: 'Jaw', facts: 'the lever behind the joint' },
      panels: [
        I('J5_alligator_jaw.gif', '_Alligator mississippiensis_ · OUVC 10389 · Witmer Lab · MorphoSource 000542268'),
        M('3d87992f50434bfb8d762bd2a3d41994', SF('3D Jaw muscles of Crocodylus moreletii', 'Holliday Lab'), { label: 'adductors: close the jaw', m: 'a1', short: 'Crocodile jaw muscles', at: 1 })
      ],
      legend: SHORTEN,
      notes: ['Depressor mandibulae (arch 2, VII) pulls up on the retroarticular process, the bit of jaw behind the joint, and the jaw drops. Adductors (arch 1, V) close it. Same deal as salamanders.']
    }),

    K.plate('limbs', 'Gallop or grip', {
      tier: 2, min: 2,
      head: { name: 'Crocodiles vs. alligators' },
      panels: [I('Allen2014_Fig1_croc-limb-muscles.jpg', 'Allen et al. 2014')],
      foot: [{ text: 'crocodiles: long fibers, they can gallop', m: 'limb' }, { text: 'alligators: thick muscles, more force', m: 'limb', at: 1 }, { text: 'caudofemoralis: tail pulls the leg back', m: 'limb', at: 2 }],
      side: true,
      notes: [
        'Long fibers = speed, distance. Thick = force. Crocodiles gallop. Alligators pretty much don\'t.',
        'Caudofemoralis: tail to femur, the biggest muscle for walking. It\'s the one we reconstruct in theropods (lecture 4).'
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
      notes: ['Arm muscles are about the same in every crocodylian. Brachial plexus from spinal nerves 7–11 (lizards about 6–10, next lecture).']
    }),

    K.plate('klink', 'Croc limbs in 3D', {
      tier: 2, min: 1,
      head: { name: '_Crocodylus porosus_' },
      panels: [
        I('Klinkhamer2017_Fig5_croc-forelimb-3D.jpg', 'Klinkhamer et al. 2017'),
        I('Klinkhamer2017_Fig12_croc-hindlimb-3D.jpg', 'Klinkhamer et al. 2017', { at: 1 })
      ],
      foot: [{ text: 'hindlimb varies the most', m: 'limb', at: 1 }],
      notes: ['Digital dissection. The leg is where crocodylians differ most.']
    }),

    K.plate('iso', 'ISOs', {
      tier: 2, min: 1,
      head: { name: 'Touch sensors on the face' },
      panels: [I('ph_Crocodylus-acutus.jpg', '_Crocodylus acutus_ · jimdaniels · iNaturalist · CC BY-NC', { label: 'the dots on the jaws' })],
      foot: [{ text: 'dome-shaped touch sensors' }, { text: 'nerve V' }, { text: 'more sensitive than your fingertip', at: 1 }],
      notes: ['Integumentary sensory organs: on the jaws in alligators, all over the body in crocodiles. Nerve V. More sensitive than your fingertip, which is how a croc carries its babies in its mouth without hurting them (Leitch & Catania 2012).']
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
        'One species, and it\'s the last one. Its group, the rhynchocephalians, was all over the world in the Mesozoic. Lives a lot colder than most lizards.',
        '⚠ The 440 notes say two species. "_S. guntheri_" got sunk in 2010 on the genetics.',
        'It\'s sister to all the squamates, so it\'s how we tell what\'s new about lizards and snakes. That\'s next lecture.',
        '_sphen_, wedge; _odon_, tooth. Tuatara is Māori for "peaks on the back".'
      ]
    }),

    K.plate('sph-skull', '_Sphenodon_ skull', {
      min: 2,
      head: { name: 'The textbook diapsid skull' },
      panels: [
        M('2d4a344ba82546b0973a8e51894c172a', '"Tuatara Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'bones colored', short: 'Tuatara skull', aspect: 16 / 10 })
      ],
      foot: [{ text: 'both bars complete' }, { text: 'lower bar came back', at: 1 }, { text: 'third eye on top of the head', at: 2 }, { text: 'no eardrum', at: 2 }],
      notes: [
        'Upper hole, lower hole, and a full bar of bone under each. The jugal comes back and meets the squamosal. That\'s the skull from the start of class.',
        '⚠ Don\'t call it "the most primitive diapsid skull". Most of its fossil relatives had the lower bar open; _Sphenodon_ got it back. Which is what you\'d predict from a strong front bite.',
        'Squamates lose that lower bar, and that\'s what frees the quadrate to swing. Next lecture.',
        'The parietal eye, the "third eye": lens and retina under the skin on top of the head, easiest to see in babies. No eardrum, no ear opening.'
      ]
    }),

    K.plate('teeth', 'Saw and groove', {
      min: 2,
      head: { name: 'Saw and groove' },
      panels: [I('J3_Sphenodon_propalinal_shear.gif', '_Sphenodon punctatus_ · UF Herp 14110 · oVert · MorphoSource 000011010')],
      foot: [{ text: 'acrodont: teeth on top of the jaw' }, { text: 'two upper rows: maxilla + palatine', at: 1 }, { text: 'jaw slides forward: it saws', at: 2 }],
      side: true,
      legend: SHORTEN,
      notes: [
        'They\'re real teeth, enamel and dentine, not a beak. The weird part is they\'re fused right onto the top of the bone, no root, no socket. Acrodont: acro like acrobat, on top. Not replaced in adults.',
        'Compare: pleurodont, pleuro means side, teeth stuck on the inside of the jaw (most lizards, all snakes). Thecodont, socket teeth (crocs, mammals). Agamid lizards are acrodont too.',
        'Two rows up top, maxilla and palatine. ⚠ The 440 notes say the second row is the pterygoid. It\'s the palatine.',
        'The lower teeth close into the groove between the two rows, then the lower jaw slides forward and saws. Old tuatara wear them down flat.'
      ]
    }),

    K.grid('gastralia', 'Gastralia (belly ribs)', {
      min: 1, reveal: 'col',
      head: ['', 'kept them', 'fused into the plastron', 'lost them'],
      rows: [['belly ribs', 'crocodylians · _Sphenodon_', 'turtles', 'squamates · birds · mammals']],
      notes: [
        'Kind of an eclectic mix. Three groups of diapsids kept belly ribs; the other two and every synapsid lost them.',
        'They\'re anchors for the belly muscles, but they make it harder to breathe while you move. A croc that only surfaces now and then: not a big deal. A turtle that can\'t breathe with its ribs anyway: not a big deal. A tuatara in the cold that barely breathes: not a big deal. The active ones, birds, mammals, squamates, lost them.',
        '_Sphenodon_ also has uncinate processes on the ribs, like birds. And no phallus at all, so hemipenes are a squamate thing. Turtles and crocs: one. Tuatara: none. Squamates: two.'
      ]
    }),

    K.plate('sph-repro', 'No hemipenes', {
      tier: 2, min: 1,
      head: { name: '_Sphenodon_ trunk' },
      panels: [M('d4c51970dac94f39bceb47916b73c717', '_Sphenodon punctatus_ UF 14110 · Blackburn Lab · Sketchfab', { label: 'ribs, uncinates, belly ribs', short: '_Sphenodon_ skeleton', aspect: 16 / 9 })],
      foot: [{ text: 'uncinate processes' }, { text: 'belly ribs', at: 1 }, { text: 'no hemipenes', at: 1 }],
      notes: ['The tuatara\'s belly muscles are what we compare the turtle breathing muscles to.']
    }),

    K.plate('scales', 'Scales', {
      tier: 2, min: 1,
      head: { name: 'Scales' },
      panels: [I('Chang2009_Fig1_reptile-scale-types.jpg', 'Chang et al. 2009')],
      foot: [{ text: 'β-keratin' }, { text: 'no follicle', at: 1 }],
      side: true,
      notes: ['Tuatara scales are just thickened keratin, like a turtle\'s or a bird\'s feet, not the folded scales of a squamate. No follicle, which is the difference from feathers and hair. Goes back to "keratin in the skin".']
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
      notes: ['All five straight off past tests (2018 exam 2, 2020 exam 2). Turtle + pigeon would be Archelosauria. Lizard + turtle is Diapsida whichever way you put the turtles. And "reptiles" is never the answer.']
    }),

    K.clues('test', 'If I tell you on a test…', {
      min: 2.5,
      rows: [
        { c: ['three sacs around the embryo', 'keratin in the skin, claws', 'ribs used to breathe'], a: 'Amniota' },
        { c: ['one temporal fenestra'], a: 'Synapsida', more: true },
        { c: ['diapsid with no holes in the skull', 'scapula sits deep to the ribs', 'beak, no teeth'], a: 'Testudines' },
        { c: ['wide overlapping ribs, big claws, ~250 Ma'], a: 'stem turtle (_Eunotosaurus_)', more: true },
        { c: ['neck bends sideways'], a: 'Pleurodira', more: true },
        { c: ['antorbital + mandibular fenestrae', 'bones in the skin', 'socket teeth', 'secondary palate', 'foramen of Panizza'], a: 'Crocodylia' },
        { c: ['complete lower temporal bar', 'teeth on top of the jaw', 'two upper tooth rows', 'belly ribs', 'no hemipenes'], a: '_Sphenodon_' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['box turtle', 'sea turtle', 'softshell', 'matamata', 'snapping turtle', 'alligator', 'gharial', 'Nile crocodile', 'tuatara', 'iguana', 'pigeon'].map((text) => ({ text })),
      notes: ['Pretest Q5 had shark, tuna, salamander, turtle, human, sparrow: the turtle goes with the sparrow, not the salamander. 2018 exam 2 asked "river turtle, sea turtle". 2022 exam 2 put the alligator with an aetosaur and a sphenosuchian (crocodile-line fossils we didn\'t do this year).']
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Testudines'] }, { hi: ['Archosauria'] }, { hi: ['Lepidosauria'] }],
      notes: ['Turtles with the lepidosaurs, I\'ve accepted that on past tests too.']
    }),

    K.models('models', '3D models', { notes: ['Every model in the deck. Click one to spin it and zoom (needs the network). For you all afterwards; skip it in class.'] }),

    K.practiceTips({ lines: ['Turtles: sister to archosaurs'] })
  ];

  window.DECK = { title: 'Diapsida', session: 50, minutes: 50, segments };
})();
