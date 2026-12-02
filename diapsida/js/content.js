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
        'One class. Level 1 is ~50 min; level 2 (L) adds extras, and then the clock spills into a second day.',
        'Rough plan: amniotes ~13 min, turtles ~15, crocodylians ~11, _Sphenodon_ ~6, pairs/clues/tree ~6.',
        'Caudata ran out at the tongues. If we\'re behind at the croc heart, say the liver piston in a sentence and go to _Sphenodon_. Don\'t skip the give-aways and the tree at the end; that\'s where it all comes together.',
        'Three groups, each basically the last of a big Mesozoic radiation, and each one does something weird with one system: turtles the trunk, crocodylians the heart and lungs, _Sphenodon_ the skull and teeth.'
      ]
    }),

    K.plate('hook', 'Two diapsids', {
      min: 1,
      head: { name: 'Two diapsids', facts: '_Sphenodon_ · _Chelydra_' },
      panels: [I('WerneburgPreuschoft2024_Fig1_Sphenodon-Chelydra-temporal-terms.jpg', 'Werneburg & Preuschoft 2024')],
      foot: [{ text: 'Two temporal fenestrae' }, { text: 'No temporal fenestrae', at: 1 }, { text: 'Both diapsids?', at: 2 }],
      side: true,
      notes: [
        'Same bones on both skulls. The tuatara has the classic diapsid skull: two holes, two bars. The snapping turtle has no holes at all.',
        'So how is a turtle a diapsid with no holes in its head? We\'ll get there.',
        'Remember the newts: a hole in the top of the skull, and I said amniotes do this a couple of different ways. Today is that.',
        'These are the bones you\'ll name on the turtle skulls in lab, and they\'re all on this figure: premaxilla, maxilla, jugal, quadratojugal, squamosal, postorbital, parietal, frontal, prefrontal, quadrate.'
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Diapsida',
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Diapsida'] }],
      notes: ['Here\'s the branch we skipped when we did frogs and salamanders: Amniota. Diapsida = Sauria, for the living ones; you can use either.']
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
        'Two groups of amniotes make it to today. Synapsida: that\'s mammals, us, plus a bunch of fossil things like _Dimetrodon_. _Dimetrodon_ is not a dinosaur; it\'s closer to you than to any dinosaur. Diapsida: basically everything else, birds included. Mammals get their own day.',
        'Build 3: today we\'re going to do three of them, kind of one from each part of the tree. Squamates and birds get their own lectures.',
        'Turtles sister to archosaurs: that\'s got the most evidence. A bunch of people still put them with the lepidosaurs, and the data aren\'t totally settled, so either is defensible. I don\'t care which one you use.',
        'Smallest clade is how you say how related two animals are. Kangaroo + crocodile: Amniota. Crocodile + _Dimetrodon_: Amniota. _Sphenodon_ + eagle: Diapsida. Frog + turtle: Tetrapoda.'
      ]
    }),

    K.plate('egg', 'Amniote egg', {
      min: 2.5,
      head: { name: 'Amniote Egg', facts: 'Chorion · Amnion · Allantois' },
      panels: [I('fig_amniote-egg.jpg', 'Chicken egg, day 9 · KDS4444 · Wikimedia Commons · CC BY-SA 4.0')],
      foot: [
        { text: 'Amnion: just the embryo', at: 1 },
        { text: 'Allantois: the waste sack', at: 2 },
        { text: 'Chorion: around everything', at: 3 },
        { text: 'Internal fertilization', at: 4 }
      ],
      side: true,
      notes: [
        'Every vertebrate egg has an embryo and a yolk ("vitellus" on the figure; same thing). A fish egg or a frog egg basically stops there, and it trades water and waste with whatever\'s around it, which means it has to be somewhere wet.',
        'The big thing: the yolk comes from mom, but these three sacs come from the embryo itself. When a chicken lays an egg there\'s no chorion in it, no amnion, no allantois. The embryo divides, gastrulates, and then makes the sacs for itself.',
        'Amnion (build 1): goes around just the embryo, full of fluid. It names the group.',
        'Allantois (build 2): kind of the opposite of the yolk. The yolk gives you food; the allantois stores the waste. Uric acid, for most reptiles and birds. It also helps with gas exchange.',
        'Chorion (build 3): goes around pretty much the whole thing, yolk included, right under the shell. Helps it not dry out, and does gas exchange. In placental mammals, chorion + allantois make the placenta.',
        'I want you to know all three, and which one is which. Amnion vs. chorion is the one people mix up: amnion is just the embryo, chorion is everything.',
        'Build 4, the trade-off: the shell goes on before the egg is laid, so the sperm have to get there first. All amniotes have internal fertilization.',
        'It\'s not how we got onto land; tetrapods were already on land, and plethodontids lay eggs on land with no amnion. What it buys you is decoupling your eggs from the water: lay them wherever you want.'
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
        ['Kidneys', 'Metanephric', 'Mesonephric']
      ],
      notes: [
        'Remember newts: they thicken up the keratin, but they don\'t have the proteins that glue it into our kind of skin. And salamandroids fertilize internally with a spermatophore. They each get part of the way there; amniotes have the whole set.',
        'Claws: keratin wrapped around the last bone of the finger. Look at a salamander or a frog: no claws. You have them; they\'re your fingernails.',
        'Ribs used to breathe: muscles swing the ribs out and that pulls air in. Frogs and salamanders push air in with the floor of the mouth. Turtles are about to break this rule, and crocs add a liver piston on top.',
        'Kidneys: a new kidney farther back (metanephros) does the work in adults. You don\'t have to worry about the details here.'
      ]
    }),

    K.plate('fenestrae', 'Temporal fenestrae', {
      min: 2,
      head: { name: 'Amniotes: Temporal Opening', facts: 'Holes in the head for bigger jaw muscles' },
      panels: [I('WerneburgPreuschoft2024_Fig18_temporal-openings-on-amniote-tree.jpg', 'Werneburg & Preuschoft 2024')],
      foot: [
        { text: 'Holes for the adductor mandibulae', m: 'a1' },
        { text: 'Synapsids: one hole · Diapsids: two', at: 1 },
        { text: 'Turtles: secondarily closed', at: 2 },
        { text: 'Some amphibians figure out this trick too', at: 3 }
      ],
      side: true,
      notes: [
        'What are they for? The jaw closer, the adductor mandibulae (arch 1, V), bulges through the hole and anchors around the edge. Bigger muscle, stronger bite.',
        'Why there? Bone stays where the bite puts stress on it. A strong bite at the front, you keep a bar on the bottom. A strong bite at the back, you keep an arch on top. In between, nothing\'s really carrying any load, so you lose the bone and get a window. Which means the homology is in the bones around the hole, not the hole.',
        'Figure, top to bottom: closed skulls in early tetrapods. Synapsids open one low hole (d, e). Reptiles try a bunch of different things (f–l) and end up with the two-hole diapsid skull at the bottom (l). Turtles (i, k) close them back up and carve the skull away from behind instead, shaped by pulling the head into the shell.',
        'So the three questions to ask about any skull: what are the holes for (bigger jaw closers); who opened them on their own (synapsids, diapsids, and newts, from salamanders; the horned frog one I haven\'t verified); who closed them back up (turtles).',
        'Level 2 has front bite vs. back bite, if somebody asks.'
      ]
    }),

    K.plate('fenestrae2', 'Where the holes come from', {
      tier: 2, min: 2,
      head: { name: 'Front bite, back bite' },
      panels: [
        I('WerneburgPreuschoft2024_Fig5_anterior-vs-posterior-bite-arcades.jpg', 'Werneburg & Preuschoft 2024'),
        I('WerneburgPreuschoft2024_Fig14_force-inputs-summary.jpg', 'Werneburg & Preuschoft 2024', { at: 2 })
      ],
      foot: [{ text: 'Front bite → lower bar' }, { text: 'Back bite → upper arch', at: 1 }, { text: 'Both → two holes', at: 2 }],
      side: true,
      notes: ['Bone goes where the stress runs and goes away where it doesn\'t. That\'s how turtles can close the holes back up, and how _Sphenodon_ gets its lower bar back.']
    }),

    /* ============================================================ turtles */
    K.part('p-turtles', 'Testudines'),

    K.tree('turtle-tree', 'Testudines (~360 sp)', {
      min: 1.5, src: TESTUDINES, subs: true,
      steps: [{}, { hi: ['Pleurodira'] }, { hi: ['Cryptodira'] }],
      marks: [{ on: 'Pleurodira', text: 'Neck: lateral flexion', at: 1 }, { on: 'Cryptodira', text: 'Neck: dorsoventral flexion', at: 2 }],
      notes: [
        'There aren\'t very many turtles: under 400 species, fewer than sharks. Two big centers of diversity, the southeastern US and Southeast Asia, and pretty much nothing anywhere that freezes.',
        'Side-necked turtles are southern hemisphere for the most part: South America, Africa, Australia. Chelids (that\'s the matamata), podocnemidids, pelomedusids.',
        'Hidden-necked turtles are basically everywhere. Softshells + the pig-nosed turtle are sister to all the others; then the tortoises, box and river turtles; then snappers, mud and musk turtles, and sea turtles.'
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
        { text: 'Scutes ≠ bones underneath', at: 1 },
        { text: 'Plastron: gastralia + clavicles + interclavicle', at: 2 },
        { text: 'Scapula sits deep to ribs', at: 3 },
        { text: 'No intercostals: ribs can\'t move', m: 'hypax', at: 4 }
      ],
      notes: [
        'Osteoderms: osteo is bone, derm is skin, so bones in the skin. That\'s not the weird part. We\'ve been building bone in our skin forever, and osteoderms evolve over and over: crocs, armadillos, ankylosaurs. The weird part is what turtles do with them.',
        'They fuse the ribs to the vertebrae (frogs do that, not that weird). The ribs broaden out until each one touches the next, and they fuse rib to rib. Then they fuse the skin bone onto the ribs. That\'s the carapace.',
        '⚠ The 440 notes say "fused to the spinal cord". It\'s fused to the vertebrae.',
        'Plastron, the bottom: the belly ribs, the gastralia, fused together and to the carapace, plus the clavicles and the interclavicle. So the bottom of the shell has part of the shoulder girdle in it. A diapsid shoulder is clavicle, interclavicle, scapula, coracoid; a turtle has two of those in its belly.',
        'Scapula sits deep to the ribs: in the embryo the ribs grow out and over the shoulder blade. Same parts, folded differently, about as far as it goes.',
        'Remember the standing wave from salamanders: a turtle can\'t bend its trunk at all. All the walking is in the legs.'
      ]
    }),

    K.plate('origin', 'Where the shell came from', {
      min: 2.5, mini: turtle('Testudines'),
      head: { name: 'Stem turtles', facts: 'Permian – Triassic' },
      panels: [I('Lyson2014_Fig7_turtle-trunk-rigidity-scenario.jpg', 'Lyson et al. 2014')],
      foot: [
        { text: '_Eunotosaurus_ 260 Ma: broad ribs, no intercostals', m: 'hypax', at: 1 },
        { text: '_Odontochelys_ 220 Ma: plastron, still has teeth', at: 2 },
        { text: '_Proganochelys_ 210 Ma: full shell, no teeth', at: 3 },
        { text: 'Stiff trunk first: digging?', at: 4 }
      ],
      side: true,
      notes: [
        'Left to right, the trunk gets stiffer. A basal amniote. _Eunotosaurus_: nine broad, overlapping, T-shaped ribs, fewer vertebrae. _Odontochelys_: a plastron but not a full carapace, and it still has teeth. _Proganochelys_: the whole shell, no teeth. Then a snapping turtle.',
        'Right side: in a regular amniote the ribs and the belly muscles do two jobs, hold the trunk stiff and breathe. Turtles split the jobs: the shell holds you stiff, and a sling of belly muscle does the breathing.',
        '_Eunotosaurus_ has already lost its intercostals (no scars on the edges of the ribs where they\'d attach), but it already has the breathing sling. Which means belly breathing shows up something like 50 million years before the shell. Big claws, a big forelimb: it was probably digging, so the stiff trunk probably started as a digging brace, not armor.',
        'This is how you\'d recognize a stem turtle in the rocks: ~250 Ma, large wide claws, a big olecranon, broad flat overlapping ribs, bony plates in the skin, small teeth not in sockets, a diapsid skull but no temporal fenestrae. Every piece of that fits an early turtle that digs.',
        'Level 2 has the _Eunotosaurus_ ribs themselves.'
      ]
    }),

    K.plate('eunotosaurus', '_Eunotosaurus_', {
      tier: 2, min: 1.5,
      head: { name: '_Eunotosaurus_', facts: 'Middle Permian, ~260 Ma' },
      panels: [I('Lyson2014_Fig3_Eunotosaurus-T-ribs.jpg', 'Lyson et al. 2014')],
      foot: [{ text: '9 T-shaped ribs' }, { text: 'No intercostals', m: 'hypax', at: 1 }],
      side: true,
      notes: ['Nine broad, overlapping, stiff ribs. No scars on the front edges of the ribs where intercostals would pull, so no intercostals.']
    }),

    K.plate('breathe', 'Breathing in a box', {
      min: 2.5,
      head: { name: 'Breathing in a box' },
      panels: [
        I('turtle-breathing-rest.svg', 'Schematic after Lyson et al. 2014', { swap: [{ src: 'turtle-breathing-out.svg', at: 1 }, { src: 'turtle-breathing-in.svg', at: 2 }, { src: 'turtle-breathing-pulm.svg', at: 3 }] })
      ],
      foot: [
        { text: 'Out: transversus squeezes', m: 'hypax', at: 1 },
        { text: 'In: oblique pulls the flank out', m: 'hypax', at: 2 },
        { text: 'In: serratus swings the girdle', m: 'limb', at: 2 },
        { text: '+ Pulmonalis (job unclear)', at: 3 }
      ],
      notes: [
        'Remember "ribs used to breathe"? The ribs are fused into the shell. They can\'t move. So how do you breathe in a box? The only parts that move are the soft skin in the leg pockets and the shoulder girdle inside the shell.',
        'Out (build 1): the transversus is a sling under the guts. It squeezes them up into the lungs.',
        'In (build 2): the oblique pulls the flank skin out, and the serratus swings the shoulder girdle forward. The body cavity gets bigger, the guts drop, air comes in.',
        'Build 3: a sheet of muscle around the lung, the pulmonalis. Nobody\'s really sure what it does. You don\'t have to worry about the name.',
        'Water turtles can also breathe through the cloaca (level 2, softshells).',
        'Worth keeping a turtle and a croc side by side: both have the amniote rib setup, and each one breathes some other way on top. For each, you can name a muscle, a structure and a nerve.',
        'Cartoon drawn for this deck (tools/draw_turtle_breathing.py). Red = working.'
      ]
    }),

    K.plate('breathe-ct', 'Ventilation muscles', {
      tier: 2, min: 1,
      head: { name: 'Turtle Lungs' },
      panels: [I('Lyson2014_Fig1_turtle-ventilation-muscles-CT.jpg', 'Lyson et al. 2014')],
      notes: ['Stained CT: lungs in blue, the belly muscles in pink.']
    }),

    K.plate('diaphragmaticus', '"Diaphragmaticus"', {
      tier: 2, min: 1.5,
      head: { name: 'Turtle & _Sphenodon_ hypaxials' },
      panels: [I('Lyson2014_Fig2_turtle-vs-Sphenodon-hypaxials.jpg', 'Lyson et al. 2014')],
      foot: [{ text: '"Diaphragmaticus" = transversus', m: 'hypax' }],
      notes: ['The turtle "diaphragmaticus" isn\'t a diaphragm. It\'s the transversus everybody else has. The croc diaphragmaticus is a different muscle again. Same name, not homologous.']
    }),

    K.plate('zhu', 'Shell reduction', {
      tier: 2, min: 2, mini: turtle('Americhelydia'),
      head: { name: 'Testudines: Cryptodira', facts: 'snapping turtles' },
      panels: [
        I('ph_Chelydra.jpg', '_Chelydra serpentina_ · Joey Santore · iNaturalist · CC BY', { label: 'snapper on land' }),
        I('Zhu2011_Fig1_Chelydra-vs-Trachemys-plastron.jpg', '_Chelydra_ vs. _Trachemys_ · Zhu 2011')
      ],
      foot: [{ text: 'Cross-shaped plastron' }, { text: 'Room for bigger limb muscles', m: 'limb', at: 1 }, { text: 'More erect stance', at: 2 }],
      notes: [
        'You can shrink the shell back down. The snapper\'s little cross-shaped plastron leaves room for bigger thigh muscles, and it stands up straighter. The pectoralis picks up a new job.',
        'Payoff: female snappers walk over a kilometer overland to nest. Downside: a soft exposed belly, which is a big part of why snappers bite at everything.'
      ]
    }),

    K.plate('accessory', 'Softshells', {
      tier: 2, min: 1.5, mini: turtle('Trionychia'),
      head: { name: 'Testudines: Cryptodira: Trionychids' },
      panels: [
        I('ph_Apalone.jpg', '_Apalone spinifera_ · salamanderdance · iNaturalist · CC BY-NC', { label: 'snorkel nose' }),
        M('da950fecaa77479984c0bb2e37aa9a7d', '_Apalone spinifera_ · Michigan Herpetology (UMMZ) · Sketchfab', { label: 'soft shell, bony disc', short: '_Apalone_ skeleton', aspect: 16 / 10 })
      ],
      foot: [{ text: 'Cloacal breathing!' }, { text: 'Urea excreted through the mouth', at: 1 }],
      notes: [
        'Water turtles pump water over a pair of blood-filled sacs off the cloaca and get oxygen that way. The Fitzroy River turtle, _Rheodytes_, gets a big chunk of its oxygen like this when it\'s resting.',
        '⚠ Not "almost entirely". Say "a big chunk, at rest".',
        'The Chinese softshell gets rid of urea out its mouth, rinsing it out underwater (Ip et al. 2012; check this one).',
        'Pig noses: the one group that reliably eats adult turtles is crocodylians, and you\'re most vulnerable when you come up for air. So stick just the tip of the nose out, take a breath, swim back down.'
      ]
    }),

    K.plate('neck', 'Neck retraction', {
      min: 2,
      head: { name: 'Pleurodira vs. Cryptodira', facts: 'hiding the head' },
      panels: [
        I('turtle-neck-out.svg', 'Drawn for this deck', { swap: [{ src: 'turtle-neck-crypto.svg', at: 1 }, { src: 'turtle-neck-both.svg', at: 2 }] })
      ],
      foot: [
        { text: 'Akinetic skull, braced two ways', at: 3 },
        { text: 'Jaw-muscle pulley on different bones', m: 'a1', at: 3 }
      ],
      notes: [
        'Build 1, hidden-necked turtles (Cryptodira): dorsoventral flexion. They pull the neck straight back into an S in the vertical plane. The base of the neck bends down, the middle folds back, and the head comes back in facing forward. That gives the spine a truly atrocious angle. Bend most spines like that and you\'re paralyzed. How do they not? Nobody\'s really sure.',
        'Build 2, side-necked turtles (Pleurodira): lateral flexion. The neck bends sideways into kind of a flat S and the head tucks in along the front edge of the shell, beside the arm.',
        'And think about where the head ends up: inside the rib cage, down by the heart.',
        'Build 3: both lock the skull stiff (akinetic), but they build it two ways: hidden-necks brace the braincase with the epipterygoid, side-necks with a flange of the parietal. The pulley the jaw muscle wraps over is on a different bone too. Same job, different bone: not homologous.',
        'Neither one is primitive. Stem turtles bent the neck sideways, but a lot less.',
        'Drawn for this deck (tools/draw_turtle_necks.py): eight neck vertebrae on one curve, so the neck keeps its length.'
      ]
    }),

    K.plate('neck2', 'Akinetic skulls', {
      tier: 2, min: 1.5,
      head: { name: 'Akinetic skulls on the turtle tree' },
      panels: [
        I('ph_Chelodina.jpg', '_Chelodina_ · Dominic Williams · iNaturalist · CC BY', { label: 'side-neck: tucks it sideways' }),
        I('WerneburgMaier2019_Fig2_akinesis-on-turtle-tree.jpg', 'Werneburg & Maier 2019', { at: 1 })
      ],
      notes: ['A snake-necked turtle, _Chelodina_, with the neck folded to the side. Then the tree: the arrow is bigger quadrate and a more mobile neck, less movement in the skull.']
    }),

    K.plate('matamata', 'Matamata', {
      min: 1.5, mini: turtle('Pleurodira'),
      head: { name: 'Testudines: Pleurodira', facts: '_Chelus_, the matamata' },
      panels: [
        I('ph_Chelus.jpg', '_Chelus fimbriata_ · Maël Dewynter · iNaturalist · CC BY-NC', { label: 'matamata' }),
        I('D03_matamata_suction.gif', 'Schematic after Lemell et al. 2002', { at: 1 })
      ],
      foot: [{ text: 'Mouth open in 20 ms', at: 1 }, { text: 'Suction feeding!', at: 1 }, { text: 'Huge hyoid, vestigial tongue', at: 2 }],
      notes: [
        'I promised this one back at salamanders. The matamata is South America\'s version of a snapping turtle, but it does sort of the opposite. It sits on the bottom looking like a pile of leaves, something swims by, and it throws its mouth open and sucks it in. Max gape in about 20 ms.',
        'A snapping turtle snaps down on its food, like a gar. The matamata has re-evolved the better way to eat in the water.',
        'How: a humongous hyoid, the whole floor of the mouth, with the geniohyoid split in two; and the tongue is basically gone, so it doesn\'t take up room. Remember, a big hyoid was the salamander clue. The matamata is the exception.',
        'Alligator snapping turtle, for contrast: snaps, with a pink worm-shaped lure on its tongue.'
      ]
    }),

    K.plate('matamata2', 'Matamata hyoid', {
      tier: 2, min: 2, mini: turtle('Pleurodira'),
      head: { name: '_Chelus_ hyoid & strike' },
      panels: [
        I('Lemell2002_Fig2_matamata-skull-hyoid-CT.jpg', 'Lemell et al. 2002', { label: 'hyoid = floor of the mouth' }),
        I('Lemell2002_Fig5_matamata-strike-sequence.jpg', 'Lemell et al. 2002', { at: 1 })
      ],
      notes: ['The head shoots out at ~178 cm/s; the whole gape cycle is ~83 ms. The neck folds up like a spring, C3–C7.']
    }),

    K.plate('life', 'Life history', {
      min: 1.5,
      head: { name: 'Turtle mating & aging' },
      panels: [I('ph_Aldabrachelys.jpg', '_Aldabrachelys gigantea_ · Rafi Amar · iNaturalist · CC BY-NC', { label: 'giant tortoise' })],
      foot: [{ text: 'One big phallus' }, { text: 'Temperature-dependent sex determination', at: 1 }, { text: 'Negligible senescence', at: 2 }],
      notes: [
        'One phallus, a really, really big one, stored in the cloaca. The shells keep the two cloacae apart, so it has to reach. Compare _Sphenodon_ (none) and squamates (two hemipenes), coming up.',
        'Nest temperature sets the sex in a lot of turtles, all crocodylians, and the tuatara. That\'s kind of a thread through today.',
        'A lot of turtles barely age: the death rate doesn\'t climb with age the way it does in us (da Silva et al. 2022; Reinke et al. 2022). Jonathan, the giant tortoise on St Helena, is 190-something.',
        '⚠ Skip the Civil War musket-ball snapper story (I couldn\'t find a source) and "functionally immortal".'
      ]
    }),

    K.plate('leatherback', 'Leatherback', {
      tier: 2, min: 1, mini: turtle('Americhelydia'),
      head: { name: 'Testudines: Cryptodira: Chelonia', facts: '_Dermochelys_, leatherback' },
      panels: [
        I('ph_Dermochelys.jpg', '_Dermochelys coriacea_ · azure27014 · iNaturalist · CC BY-NC'),
        M('4974c93644a24da280fde68cba74a12d', SF('Model 95A - Adult Leatherback Sea Turtle', 'DigitalLife3D', 'CC BY-NC 4.0'), { short: 'Leatherback', aspect: 16 / 10 })
      ],
      foot: [{ text: 'Gigantothermy' }, { text: 'Countercurrent flippers' }, { text: 'Insulating fat' }, { text: 'Carapace reduced to ossicles' }],
      notes: ['Countercurrent exchangers in the flippers, the same trick as tunas and lamnid sharks. The shell is down to a mosaic of little bones in leathery skin. It gets into cold water no other turtle can.']
    }),

    /* ============================================================ crocodylians */
    K.part('p-crocs', 'Crocodylia'),

    K.tree('croc-tree', 'Archosauria: Crocodylia (~27 sp)', {
      min: 1.5, src: CROCODYLIA,
      steps: [{}, { hi: ['Alligatoridae'] }, { hi: ['Gavialidae'] }],
      notes: [
        'This is all that\'s left of the crocodile side of the archosaurs. Birds are the other side, lecture 4.',
        '_Alligator_: one in North America, one in China, and nowhere else. Same pattern as the hellbenders and the paddlefish: Asia and North America were connected in the Cretaceous.',
        'Alligatorids include the caimans in South America. Most of the species are on the crocodile side, and that side gets huge: saltwater crocs can get over 20 feet, several tons.',
        '⚠ The 440 notes call _Tomistoma_ "convergently narrow". DNA puts _Tomistoma_ with the gharial, so the skinny snout is probably shared.',
        'Wider jaw, more turtles; skinnier jaw, more fish. But even alligators mostly eat fish. It\'s one turtle in ten vs. one in a thousand. (Level 2: snouts.)'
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
        'Living diapsids that keep the classic diapsid skull, both bars: only _Sphenodon_ and crocodylians.',
        'If you pick up a skull with a mandibular fenestra, a hole in the lower jaw, it\'s an archosaur. Same with the antorbital fenestra, the hole in front of the eye (closed over in crocs).',
        'Thecodont: socket teeth. The tooth has a root and the jaw wraps around it. Archosaurs and mammals. Crocs replace them their whole life.',
        'Hard palate: the nose runs back over a shelf of bone and opens way at the back, with a flap that closes off the throat. So they can sit with the mouth open underwater and still breathe.',
        'Osteoderms: bones in the skin, under the scutes on the back. Not fused to the skeleton, which is the difference from a turtle. Birds don\'t have them.',
        'Say a friend finds roadkill in the US and tells you: two temporal fenestrae, a mandibular fenestra, and osteoderms. Two holes, diapsid; mandibular fenestra, archosaur; bones in the skin, not a bird. American alligator (or the American crocodile, way down in south Florida).'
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
      notes: ['When an alligator closes its mouth you don\'t see the lower teeth; the wide upper jaw covers them. When a crocodile closes its mouth you see teeth going both directions, and that 4th lower tooth sticks up in a notch on the side of the snout. Crocs have the pointier head.']
    }),

    K.plate('croc-id', 'Snouts', {
      tier: 2, min: 1,
      head: { name: 'Snouts' },
      panels: [
        M('47e21ba8ab594048a5e6174938a46665', SF('Alligator Skull', 'RISD Nature Lab'), { label: '_Alligator_', short: '_Alligator_ skull', aspect: 16 / 10 }),
        M('607ff43ac31a44a1b3d474965631f7d9', SF('Gharial Skull (NHMW-ZOO-HS-40.835)', 'Natural History Museum Vienna', 'CC BY-NC 4.0'), { label: '_Gavialis_', short: 'Gharial skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'Wide snout: more turtles' }, { text: 'Skinny snout: more fish', at: 1 }],
      notes: ['The gharial is the extreme: India, eats mostly fish. _Tomistoma_, the false gharial, is close behind.']
    }),

    K.plate('heart', 'Heart', {
      min: 3,
      head: { name: 'Crocodilian heart', facts: '4 chambers (crocs are weird)' },
      panels: [
        I('Cook2017_Fig13_three-arterial-trunks.jpg', 'Cook et al. 2017', { label: 'two aortas' }),
        I('Cook2017_Fig10_foramen-of-Panizza.jpg', 'Cook et al. 2017', { label: 'foramen of Panizza', at: 1 })
      ],
      foot: [{ text: 'Right & left aortic arches' }, { text: 'Foramen of Panizza!', at: 1 }, { text: 'Cog-teeth: right-to-left shunt', at: 2 }],
      notes: [
        'Turtles, _Sphenodon_ and all the squamates have three chambers, same as a frog. Archosaurs have four. But crocs are weird.',
        'They keep both aortic arches (birds keep only the right). And the left aorta comes off the *right* ventricle, the right aorta off the left. There\'s a little window between them at the base: the foramen of Panizza. No other vertebrate has it.',
        'Then little toothed knobs of tissue in the pulmonary outflow, the cog-teeth, can partly close it off. Now right-ventricle blood goes out the left aorta and skips the lungs. Useful on a dive, maybe while digesting. (The stomach-acid idea is argued about.)',
        'So: a four-chambered heart that can act like a three-chambered one. The foramen of Panizza is only in crocodylians.',
        'Your `alligator_xsec.png` would fit here.'
      ]
    }),

    K.plate('heart2', 'Outflow cartilages', {
      tier: 2, min: 1.5,
      head: { name: 'Outflow cartilages' },
      panels: [I('Cook2017_Fig15_outflow-cartilages.jpg', 'Cook et al. 2017')],
      foot: [{ text: 'Two cartilages, not one' }],
      side: true,
      notes: ['The old account (White 1956) said one cartilage. It\'s two.']
    }),

    K.plate('piston', 'Hepatic piston', {
      min: 3,
      head: { name: 'Crocodilian lungs', facts: 'unidirectional flow + hepatic piston' },
      panels: [I('D04_croc_hepatic_piston.gif', 'Schematic after Farmer & Carrier 2000', { label: 'diaphragmaticus' })],
      foot: [{ text: 'Pubis + gastralia pull the liver back', at: 1 }, { text: 'Unidirectional flow', at: 2 }],
      legend: SHORTEN,
      side: true,
      notes: [
        'Crocs still use the ribs to breathe, the amniote way. Then they add a piston: a muscle from the pubis and the belly ribs to the liver. It pulls the liver back like a plunger, and air comes in.',
        'That muscle is called the diaphragmaticus. The turtle one is also "diaphragmaticus", and it\'s the transversus. Same name, different muscle, not homologous. Everything in anatomy has two names, except when two things share one.',
        'Remember the lungs: amphibians, big single sacs; diapsids, a series of tubes; mammals, a bunch of little sacs. In an alligator, air goes one way through the tubes, like a bird, with no air sacs (Farmer & Sanders 2010). Hold onto that for birds: one-way airflow is probably an archosaur thing.',
        'For the oxygen question: the rib and belly muscles are spinal nerves; the larynx is X.'
      ]
    }),

    K.plate('gut', 'Stomach', {
      tier: 2, min: 2,
      head: { name: 'Crocodilian stomach', facts: '_Crocodylus niloticus_' },
      panels: [
        I('Shaker2021_Fig1_croc-GI-in-situ.jpg', 'Shaker & Ibrahium 2021'),
        I('Shaker2021_Fig2_croc-two-sac-stomach.jpg', 'Shaker & Ibrahium 2021', { at: 1 })
      ],
      foot: [{ text: 'Gizzard-like stomach', at: 1 }, { text: 'Swallowed stones', at: 2 }, { text: 'No caecum', at: 2 }],
      notes: [
        'Two sacs: a big, thick, muscular one, basically a gizzard like a bird\'s, and a little one before the intestine. Caimans only have one.',
        'Double loop of the duodenum with the pancreas on it (_Alligator_ has one loop).'
      ]
    }),

    K.plate('jaw', 'Crocodylian jaw', {
      tier: 2, min: 2,
      head: { name: 'Alligator jaw muscles' },
      panels: [
        I('J5_alligator_jaw.gif', '_Alligator mississippiensis_ · OUVC 10389 · Witmer Lab · MorphoSource 000542268'),
        M('3d87992f50434bfb8d762bd2a3d41994', SF('3D Jaw muscles of Crocodylus moreletii', 'Holliday Lab'), { label: 'adductors: close the jaw', m: 'a1', short: 'Crocodile jaw muscles', at: 1 })
      ],
      legend: SHORTEN,
      notes: ['Depressor mandibulae (arch 2, VII) pulls up on the retroarticular process, the bit of jaw behind the joint, and the jaw drops. The adductors (arch 1, V) close it. Same deal as salamanders.']
    }),

    K.plate('limbs', 'Gallop or grip', {
      tier: 2, min: 2,
      head: { name: 'Crocodilian muscles', facts: 'crocodiles vs. alligators' },
      panels: [I('Allen2014_Fig1_croc-limb-muscles.jpg', 'Allen et al. 2014')],
      foot: [{ text: 'Crocodiles: long fibers → gallop', m: 'limb' }, { text: 'Alligators: thick muscles → force', m: 'limb', at: 1 }, { text: 'Caudofemoralis: hindlimb retractor', m: 'limb', at: 2 }],
      side: true,
      notes: [
        'Long fibers: speed, distance. Thick: force. Crocodiles gallop. Alligators pretty much don\'t.',
        'Caudofemoralis: tail to femur, the biggest muscle for walking. It\'s the one we reconstruct in theropods (lecture 4).'
      ]
    }),

    K.plate('forelimb', 'Forelimb', {
      tier: 2, min: 1.5,
      head: { name: 'Lizard & Alligator brachial plexus' },
      panels: [
        I('F3_alligator_forelimb.gif', '_Alligator mississippiensis_ · UF Herp 21461 · oVert · MorphoSource 000600642'),
        I('Meers2003_Fig2_alligator-brachial-plexus.jpg', 'Meers 2003', { label: 'brachial plexus: spinal nerves 7–11', at: 1 })
      ],
      legend: SHORTEN,
      notes: ['The arm muscles are about the same in every crocodylian. Brachial plexus from spinal nerves 7–11 (lizards about 6–10, next lecture).']
    }),

    K.plate('klink', 'Croc limbs in 3D', {
      tier: 2, min: 1,
      head: { name: '_Crocodylus porosus_' },
      panels: [
        I('Klinkhamer2017_Fig5_croc-forelimb-3D.jpg', 'Klinkhamer et al. 2017'),
        I('Klinkhamer2017_Fig12_croc-hindlimb-3D.jpg', 'Klinkhamer et al. 2017', { at: 1 })
      ],
      foot: [{ text: 'Hindlimb varies the most', m: 'limb', at: 1 }],
      notes: ['Digital dissection. The leg is where crocodylians differ the most.']
    }),

    K.plate('iso', 'ISOs', {
      tier: 2, min: 1,
      head: { name: 'Integumentary sensory organs' },
      panels: [I('ph_Crocodylus-acutus.jpg', '_Crocodylus acutus_ · jimdaniels · iNaturalist · CC BY-NC', { label: 'the dots on the jaws' })],
      foot: [{ text: 'Dome pressure receptors' }, { text: 'CN V' }, { text: 'More sensitive than a fingertip', at: 1 }],
      notes: ['On the jaws in alligators, pretty much all over in crocodiles. Nerve V. More sensitive than your fingertip, which is how a croc can carry its babies in its mouth (Leitch & Catania 2012).']
    }),

    /* ============================================================ Sphenodon */
    K.part('p-sphen', '_Sphenodon_'),

    K.plate('tuatara', 'Tuatara', {
      min: 1,
      head: { name: 'Lepidosaurs: Tuatara', facts: '_Sphenodon punctatus_' },
      panels: [
        I('ph_Sphenodon-body.jpg', '_Sphenodon punctatus_ · Emma Rowell · iNaturalist · CC BY-NC'),
        M('13e036e489d34dae94a08ea16d7b6fe8', SF('Tuatara (NHMW-ZOO-HS-32311)', 'Natural History Museum Vienna', 'CC BY-NC 4.0'), { short: 'Tuatara', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: '1 species' }, { text: 'New Zealand', at: 1 }, { text: 'Active at 5–12 °C', at: 1 }],
      notes: [
        'One species, and it\'s the last one. Sphenodontians do weird stuff in the Mesozoic: they were all over the world, and some went back into the water. Today, just this. It lives a lot colder than most lepidosaurs.',
        '⚠ The 440 notes say two species. "_S. guntheri_" got sunk in 2010 on the genetics.',
        'It\'s sister to all the squamates, which means it\'s how we tell what\'s new about lizards and snakes. Next lecture.',
        '_Sphen_ is wedge, _odon_ is tooth. Tuatara is Māori for "peaks on the back".'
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
        'Upper hole, lower hole, a full bar of bone under each. The upper bar is the postorbital and squamosal; the lower bar is the jugal coming back to meet the quadratojugal and squamosal. That\'s the skull from the start of class.',
        '⚠ Don\'t call it "the most primitive diapsid skull". Most of its fossil relatives had the lower bar open; _Sphenodon_ got it back. Which is kind of what you\'d predict from a strong bite at the front.',
        'Squamates lose that lower bar, and that\'s what frees up the quadrate to swing. Next lecture.',
        'The parietal eye, the "third eye": a lens and a retina under the skin on top of the head, easiest to see in babies. No eardrum, no ear opening.'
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
        'These are proper teeth, enamel and dentine, not a beak. They\'re just fused right onto the top of the bone: no root, no socket. Acrodont: acro, like acrobat, means on top. Not replaced in adults.',
        'Compare: pleurodont, pleuro means side, the tooth sits on the inside of the jaw (most lizards, all snakes). Thecodont, socket teeth (crocs, mammals). A few lizards, the agamids, are acrodont too.',
        'Two rows up top, maxillary and palatine. ⚠ The 440 notes say the second row is pterygoid. It\'s palatine.',
        'The lower teeth close into the groove between the two rows, then the lower jaw slides forward and saws. Old tuatara wear them down flat.'
      ]
    }),

    K.grid('gastralia', 'Gastralia!', {
      min: 1, reveal: 'col',
      head: ['', 'Kept', 'Fused into the plastron', 'Lost'],
      rows: [['Gastralia', 'Crocodylians · _Sphenodon_', 'Turtles', 'Squamates · birds · mammals']],
      notes: [
        'Belly ribs. Kind of a weird eclectic mix: three groups of diapsids keep them, the other two and all the synapsids lost them.',
        'They\'re anchors for the belly muscles, but they make it harder to breathe while you\'re moving. A croc that surfaces only rarely: not a big deal. A turtle that can\'t breathe with its ribs anyway: not a big deal. _Sphenodon_ in the cold, not breathing very often: not a big deal. The more active groups, birds, mammals, squamates, lost them.',
        '_Sphenodon_ also has uncinate processes on the ribs, like birds. And no phallus at all, so hemipenes are a squamate thing. Turtles and crocs: one. Tuatara: none. Squamates: two.'
      ]
    }),

    K.plate('sph-repro', 'No hemipenes', {
      tier: 2, min: 1,
      head: { name: '_Sphenodon_ trunk' },
      panels: [M('d4c51970dac94f39bceb47916b73c717', '_Sphenodon punctatus_ UF 14110 · Blackburn Lab · Sketchfab', { label: 'ribs, uncinates, gastralia', short: '_Sphenodon_ skeleton', aspect: 16 / 9 })],
      foot: [{ text: 'Uncinate processes' }, { text: 'Gastralia', at: 1 }, { text: 'No hemipenes', at: 1 }],
      notes: ['The tuatara\'s belly muscles are what we compare the turtle breathing muscles to.']
    }),

    K.plate('scales', 'Scales', {
      tier: 2, min: 1,
      head: { name: 'Scales' },
      panels: [I('Chang2009_Fig1_reptile-scale-types.jpg', 'Chang et al. 2009')],
      foot: [{ text: 'β-keratin' }, { text: 'No follicle', at: 1 }],
      side: true,
      notes: ['Tuatara scales are just thickened keratin, like a turtle\'s or a bird\'s feet, not the folded-over scales of a squamate. No follicle, which is the difference from feathers and hair.']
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
      notes: ['Smallest clade is just the most recent common ancestor, named. Turtle + pigeon would be Archelosauria. Lizard + turtle is Diapsida whichever way you put the turtles. And "reptiles" is never the answer.']
    }),

    K.clues('giveaway', 'What gives it away', {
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
      notes: ['Turtle goes with the birds and the crocs, not with the salamander, shell or no shell. Tuatara goes with the iguana.']
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Testudines'] }, { hi: ['Archosauria'] }, { hi: ['Lepidosauria'] }],
      notes: ['Turtles with the lepidosaurs is defensible too; the data aren\'t totally settled.']
    }),

    K.models('models', '3D models', { notes: ['Every model in the deck. Click one to spin it and zoom (needs the network). For you all afterwards; skip it in class.'] }),

    K.practiceTips({ lines: ['Turtles: sister to archosaurs'] })
  ];

  window.DECK = { title: 'Diapsida', session: 50, minutes: 50, segments };
})();
