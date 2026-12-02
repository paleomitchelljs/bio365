/* Dipnoi (lungfish). Taught with Actinistia in one class (lec21, 9 Nov 2026); this deck is the
 * second part of that class (~30 min at level 1).
 * From the 2026 BIOL 440 PowerPoint (Lec08_ActinistiaDipnoi), lec21 (365, 2026), the 440 lecture
 * 25–26 notes, and the paper bank (Molnar et al. 2018).
 * Level 1: the three genera and where they live, tooth plates and occlusion, estivation, the spiral
 * valve, the second circuit in the heart, fin muscles to limb muscles. Level 2: brain, kidney ducts,
 * aortic arches, head muscles.
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;

  const DIPNOI = `
Dipnoi | lungfish
  _Neoceratodus_ | Australia · 1 sp
  Lepidosireniformes
    _Lepidosiren_ | South America · 1 sp
    _Protopterus_ | Africa · 4 sp`;

  const PRACTICE = `
Osteichthyes
  Actinopterygii
    bichir
    perch
  Sarcopterygii
    coelacanth
    .
      Dipnoi
        Australian lungfish
        .
          South American lungfish
          African lungfish
      Tetrapoda
        salamander
        lizard`;

  const segments = [
    K.cover('Dipnoi', {
      pic: 'img/ph_Neoceratodus.jpg', cap: '_Neoceratodus forsteri_, the Australian lungfish',
      notes: [
        "Lungfish: the living sister group of tetrapods",
        "Level 1 ≈ 30 min; follows Actinistia in the same class",
        "Photo: 2026 BIOL 440 slides (Lec08, slide 8); source not recorded"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Vertebrata', to: 'Dipnoi',
      steps: [{}, { hi: ['Sarcopterygii'] }, { hi: ['Dipnoi'] }],
      notes: [
        "Sarcopterygii: Actinistia, then Dipnoi + tetrapodomorphs",
        "Dipnoi: sister to Tetrapoda among living animals"
      ]
    }),

    K.tree('tree', 'Dipnoi (6 sp)', {
      min: 1.5, src: DIPNOI, subs: true,
      steps: [{}, { hi: ['Neoceratodus'] }, { hi: ['Lepidosireniformes'] }],
      marks: [
        { on: 'Dipnoi', text: 'Tooth plates', at: 0 },
        { on: 'Neoceratodus', text: 'Fleshy fins, one lung', at: 1 },
        { on: 'Lepidosireniformes', text: 'Thread fins, two lungs, estivation', at: 2 }
      ],
      notes: [
        "Three genera, six species",
        [
          "_Neoceratodus forsteri_: Queensland, Australia; \"new spiked tooth\" (after the fossil _Ceratodus_)",
          "_Lepidosiren paradoxa_: Amazon and Paraná basins; \"scaled salamander\"",
          "_Protopterus_: sub-Saharan Africa, 4 species (_P. aethiopicus_, _annectens_, _amphibius_, _dolloi_); \"early fin\""
        ],
        "_Neoceratodus_: broad, paddle-like lobed fins; single lung; gills used most of the time; cannot estivate",
        "_Lepidosiren_ + _Protopterus_: thin, thread-like paired fins; paired lungs; obligate air-breathers (drown if kept from the surface); estivate",
        "Devonian lungfish: diverse, worldwide, including North America"
      ]
    }),

    K.plate('div', 'Lungfish diversity', {
      min: 1.5,
      head: { name: 'Dipnoi', facts: '3 genera' },
      panels: [
        I('fig_lungfish-drawings.jpg', 'Encyclopaedia Britannica 2011'),
        I('ph_Protopterus.jpg', '_Protopterus_', { label: 'African lungfish', at: 1 }),
        I('ph_lungfish-face.jpg', 'Lungfish', { at: 1 })
      ],
      foot: [
        { text: '_Neoceratodus_: proper lobed fins' },
        { text: '_Protopterus_ + _Lepidosiren_: creepy, tentacle-y fins', at: 1 },
        { text: 'No dorsal fin', at: 2 }
      ],
      notes: [
        "Drawings, top to bottom: Australian (_Neoceratodus forsteri_), African (_Protopterus annectens_), South American (_Lepidosiren paradoxa_), Devonian _Dipterus_",
        "_Dipterus_: separate dorsal fins and a heterocercal tail; living lungfish: continuous median fin around a pointed tail",
        "_Protopterus_: up to ~2 m (_P. aethiopicus_)",
        "Largest genomes of any animal: _Protopterus annectens_ ~40 Gb; _Neoceratodus_ ~43 Gb (human ~3 Gb)",
        "Pictures: 2026 BIOL 440 slides (Lec08, slide 8); photo source not recorded"
      ]
    }),

    K.plate('gondwana', 'Gondwanan distribution', {
      min: 2,
      head: { name: 'Dipnoi', facts: 'Gondwanan distribution' },
      panels: [I('fig_lungfish-map.jpg', 'Living lungfish')],
      foot: [
        { text: 'South America · Africa · Australia' },
        { text: 'Gondwana: the southern half of Pangaea', at: 1 },
        { text: 'Also: ratites, marsupials, many plants', at: 2 }
      ],
      side: true,
      notes: [
        "Pangaea (Permian–Triassic): last time all major continents were joined",
        "Split into Laurasia (north: North America, Eurasia) and Gondwana (south)",
        "Gondwana broke up through the Jurassic–Cretaceous: Africa, South America, India, Madagascar, Antarctica, Australia",
        "Gondwanan distribution: found only on the southern continents",
        [
          "Group spread across Gondwana before it split, or went extinct in the north",
          "Fossil lungfish occur in North America and Europe; extinct there"
        ],
        "Other examples: ratites (ostriches, rheas, emus, kiwi, extinct moas and elephant birds), marsupials, penguins, many plants",
        "Map: 2026 BIOL 440 slides (Lec08, slide 9); source not recorded"
      ]
    }),

    /* ============================================================ teeth */
    K.part('p-teeth', 'Teeth'),

    K.plate('dentine', 'Dentine', {
      min: 2,
      head: { name: 'Dipnoi: Dentine!', facts: 'teeth that grow forever' },
      panels: [
        I('fig_tooth-histology.jpg', 'Developing tooth, section', { label: 'enamel + dentine' }),
        I('fig_toothplate-growth.jpg', 'Lungfish tooth plate', { label: 'tooth plate: ridges of fused teeth', at: 1 })
      ],
      foot: [
        { text: 'Enamel: inorganic, doesn\'t grow' },
        { text: 'Dentine: living, keeps growing', at: 1 },
        { text: 'Grow, don\'t replace', at: 2 }
      ],
      notes: [
        "Enamel: from ameloblasts (ectoderm); mineral, acellular; cannot grow or repair after it forms",
        "Dentine: from odontoblasts (neural crest); living tissue close to bone; no Haversian canals",
        "Lungfish tooth plates: mostly dentine, thin enamel",
        [
          "New teeth added at the lateral ends of radiating ridges (initiator tooth position)",
          "Dentine laid down continuously as the surface wears"
        ],
        "Mammals: two sets of teeth (diphyodont); worn-out molars cap lifespan",
        "Pictures: 2026 BIOL 440 slides (Lec08, slide 10); sources not recorded"
      ]
    }),

    K.plate('occlusion', 'Occlusion', {
      min: 2,
      head: { name: 'Dipnoi: Occlusion!' },
      panels: [
        I('ph_toothplate.jpg', 'Lungfish tooth plate', { label: 'upper tooth plate' }),
        I('fig_toothplates-SEM.jpg', 'Dentary and prearticular tooth plates', { label: 'two up, two down', at: 1 })
      ],
      foot: [
        { text: 'Four tooth plates' },
        { text: 'Ridges fit into valleys', at: 1 },
        { text: 'Like a salad chopper', at: 2 }
      ],
      notes: [
        "Four tooth plates: two upper (on the pterygoids), two lower (on the prearticulars)",
        "Occlusion: upper and lower tooth surfaces meet; ridges interlock",
        [
          "Most vertebrates: teeth grip or pierce and never meet",
          "Mammals: occluding molars"
        ],
        "Diet: snails, crustaceans, insects, fish, plants; shells crushed between the plates",
        "Pictures: 2026 BIOL 440 slides (Lec08, slide 11); sources not recorded"
      ]
    }),

    K.plate('jaws', 'Lungfish jaws', {
      min: 1,
      head: { name: 'Dipnoi: Lower jaws' },
      panels: [I('fig_lungfish-jaws.jpg', 'Lungfish lower jaws')],
      foot: [{ text: 'Tooth plates on the prearticulars' }],
      side: true,
      notes: ["Two lower jaws in dorsal view; tooth plates on each side, ridges radiating outward", "Picture: 2026 BIOL 440 slides (Lec08, slide 11); source not recorded"]
    }),

    /* ============================================================ estivation */
    K.part('p-est', 'Estivation'),

    K.plate('estivation', 'Estivation', {
      min: 2.5,
      head: { name: 'Dipnoi: Estivation', facts: 'sleeping through the dry season' },
      panels: [
        I('fig_estivation-burrow.jpg', 'Lungfish in its burrow'),
        I('fig_estivation-phases.jpg', '_Protopterus annectens_ in a mucus cocoon', { at: 1 })
      ],
      foot: [
        { text: 'Dig in, mud + mucus cocoon' },
        { text: 'Induction: prolactin + growth hormone', at: 1 },
        { text: 'Ammonia → glutamine', at: 2 },
        { text: 'Lock mRNAs in place', at: 3 }
      ],
      notes: [
        "Hibernation: through winter (hibernum); estivation: through summer (aestas), the dry season",
        "_Protopterus_ and _Lepidosiren_: burrow into mud as the water drops; mucus dries into a cocoon; breathing hole to the surface",
        [
          "Months to years; _Protopterus_ up to ~4 years in the lab",
          "Fossil estivation burrows: Permian"
        ],
        "Induction phase",
        [
          "Signaling up: prolactin, growth hormone",
          "Metabolism and neural activity down",
          "Cytoprotection: cold-inducible RNA-binding protein",
          "Ammonia detoxification: glutamine synthetase (ammonia → glutamine)"
        ],
        "Maintenance phase",
        [
          "Antioxidants up (superoxide dismutase)",
          "Prolactin signaling down",
          "Carbohydrate metabolism"
        ],
        "Prolactin: ancestral role in salt and water balance across epithelia; milk production in mammals is a later use",
        "Video: youtube.com/watch?v=IkM6xgCz6ng",
        "Figure: 2026 BIOL 440 slides (Lec08, slide 14), from PMC4977174"
      ]
    }),

    /* ============================================================ organs */
    K.part('p-organs', 'Organs'),

    K.plate('gut', 'Spiral valve', {
      min: 2,
      head: { name: 'Dipnoi: Spiral valve!' },
      panels: [
        I('fig_Protopterus-gut.jpg', '_Protopterus_ digestive system'),
        I('ph_spiral-valve.jpg', 'Lungfish intestine, opened', { at: 1 })
      ],
      foot: [
        { text: 'Short, straight gut' },
        { text: 'Spiral valve: food moves in a corkscrew', at: 1 },
        { text: 'Also: sharks, skates, gars', at: 2 }
      ],
      notes: [
        "Spiral valve: helical fold inside the intestine; more surface without a longer gut",
        [
          "Ancestral for gnathostomes: chondrichthyans, lungfish, coelacanth, bichirs, sturgeons, gars, bowfin",
          "Lost in teleosts and tetrapods: long, coiled intestines instead"
        ],
        "Carnivores need shorter guts than herbivores",
        "_Protopterus_: oesophagus → small stomach → intestine with spiral valve → rectum → cloaca",
        "Figures: 2026 BIOL 440 slides (Lec08, slide 17); textbook figure (Fig. 6.39); photo source not recorded"
      ]
    }),

    K.plate('heart', 'Two circuits', {
      min: 2.5,
      head: { name: 'Dipnoi: Heart', facts: 'gills and lungs, one heart' },
      panels: [
        I('fig_lungfish-circulation.jpg', 'Lungfish circulation'),
        I('fig_teleost-circulation.jpg', 'Water-breathing teleost', { at: 0 })
      ],
      foot: [
        { text: 'Fish: one loop, through the gills' },
        { text: 'Lungfish: a second loop, through the lung', at: 1 },
        { text: 'Squeeze the vessels you don\'t need', at: 2 },
        { text: 'Pulmonary vein!', at: 3 }
      ],
      notes: [
        "Teleosts, chondrichthyans, cyclostomes: heart → gills → body → heart; all blood in the heart deoxygenated",
        "Lungfish: lung adds a second circuit; same heart pumps blood from the body and from the lung",
        "Shunting by vessel constriction",
        [
          "Smooth muscle on afferent branchial arteries and the ductus arteriosus; pulmonary vasomotor segment",
          "Air-breathing: oxygenated blood sent forward to the head; less to the gills",
          "Underwater: more blood to the gills, less to the lung"
        ],
        "Partial separation in the heart",
        [
          "Pulmonary vein returns to the left side of a partly divided atrium",
          "Spiral fold in the bulbus cordis (conus arteriosus) keeps the streams partly apart",
          "Partial ventricular septum"
        ],
        "Slow metabolism; inefficiency tolerated",
        "Figures: 2026 BIOL 440 slides (Lec08, slide 21); source not recorded"
      ]
    }),

    K.plate('hearts-tree', 'Hearts on the tree', {
      min: 1.5,
      head: { name: 'Heart and circuits on the tree' },
      panels: [
        I('fig_hearts-on-tree.jpg', 'Circulation across vertebrates'),
        I('fig_lungfish-heart.jpg', '_Protopterus_ and _Neoceratodus_ hearts, after Jollie 1962', { at: 1 })
      ],
      notes: [
        "Ray-finned fish: single circuit",
        "Lungfish, amphibians, turtles, squamates: partial mixing",
        "Crocodylians: fully divided ventricle with a shunt (foramen of Panizza)",
        "Birds and mammals: full separation",
        "_Protopterus_ heart: spiral valve in the conus, partial interventricular septum",
        "Figures: 2026 BIOL 440 slides (Lec08, slides 19–21)"
      ]
    }),

    K.plate('arches', 'Aortic arches', {
      min: 1,
      head: { name: 'Dipnoi: Aortic arches' },
      panels: [I('fig_lungfish-aortic-arches.jpg', '_Protopterus_ and _Neoceratodus_, after Jollie 1962'), I('fig_Protopterus-veins.jpg', '_Protopterus_ veins, after Parker & Haswell', { at: 1 })],
      foot: [{ text: 'Pulmonary artery from the 6th arch' }, { text: 'Pulmonary vein back to the heart', at: 1 }],
      notes: [
        "Afferent branchial arteries from the ventral aorta to each arch",
        "Pulmonary artery: from the 6th arch, as in tetrapods",
        "_Protopterus_: gills reduced on arches 3–4; blood bypasses them",
        "Veins: inferior vena cava (new in lungfish and tetrapods) alongside posterior cardinals; hepatic portal and renal portal systems",
        "Figures: 2026 BIOL 440 slides (Lec08, slide 22), Figs. 6.41–6.42"
      ]
    }),

    K.plate('kidney', 'Kidney and ducts', {
      min: 1.5,
      head: { name: 'Dipnoi: Urogenital', facts: '_Protopterus_' },
      panels: [I('fig_Protopterus-urogenital.jpg', '_Protopterus_ female (A), male (B)')],
      foot: [
        { text: 'Mesonephric kidney' },
        { text: 'Females: oviduct (Müllerian)', at: 1 },
        { text: 'Males: mesonephric duct (vas deferens)', at: 1 }
      ],
      side: true,
      notes: [
        "Mesonephric kidney: tubules filtering the blood and, ancestrally, the body cavity",
        [
          "Cyclostomes: pronephros, mostly filtering body fluid",
          "Amniotes: metanephros; mesonephric duct kept as the vas deferens"
        ],
        "Female: oviduct (Müllerian duct) with an oviducal funnel; eggs shed into the coelom",
        "Male: sperm out through the kidney and mesonephric duct; vestigial Müllerian duct",
        "Cloacal bladder; one cloaca",
        "Figure: 2026 BIOL 440 slides (Lec08, slide 18), Fig. 6.44"
      ]
    }),

    K.plate('brain', 'Brain', {
      min: 1,
      head: { name: 'Dipnoi: Brain' },
      panels: [
        I('fig_Neoceratodus-brain.jpg', '_Neoceratodus_ brain', { label: 'forebrain · midbrain · hindbrain' }),
        I('fig_Protopterus-brain.jpg', '_Protopterus_ brain, after Jollie 1962', { at: 1 })
      ],
      foot: [{ text: 'Big forebrain' }, { text: 'Narrow midbrain', at: 1 }],
      notes: [
        "Large telencephalon and olfactory bulbs; small optic lobes; small cerebellum",
        "Pituitary: large in _Protopterus_, smaller in _Neoceratodus_ (estivation hormones in _Protopterus_)",
        "Colours: telencephalon green, diencephalon red, mesencephalon blue, metencephalon and myelencephalon yellow",
        "Figures: 2026 BIOL 440 slides (Lec08, slides 15–16)"
      ]
    }),

    K.plate('head-muscles', 'Head muscles', {
      min: 1.5,
      head: { name: 'Head muscles', facts: 'bichir · lungfish' },
      panels: [
        I('fig_head-muscles-Polypterus.jpg', '_Polypterus senegalus_'),
        I('fig_head-muscles-Polypterus-Lepidosiren.jpg', 'Diogo 2008, after Lauder 1980 and Bemis & Lauder 1986', { at: 1 })
      ],
      foot: [
        { text: 'Adductor mandibulae closes', m: 'a1' },
        { text: 'Depressor mandibulae opens', m: 'a2', at: 1 },
        { text: 'Sternohyoideus pulls the hyoid back', m: 'hb', at: 2 }
      ],
      notes: [
        "Left: _Polypterus senegalus_; right: _Lepidosiren paradoxa_",
        "Lungfish: depressor mandibulae (arch 2, CN VII) opens the jaw, as in tetrapods",
        [
          "Actinopterygians: levator operculi + hyoid linkage open the jaw"
        ],
        "Adductor mandibulae (arch 1, CN V): closes",
        "Intermandibularis (arch 1), interhyoideus (arch 2)",
        "Sternohyoideus, coracomandibularis: hypobranchial (spinal nerves)",
        "Figure: 2026 BIOL 440 slides (Lec08, slide 23)"
      ]
    }),

    K.plate('head-muscles-2', 'Head muscles from below', {
      min: 1.5,
      head: { name: 'Head muscles', facts: 'zebrafish · coelacanth' },
      panels: [I('fig_head-muscles-Danio.jpg', '_Danio rerio_, ventral'), I('fig_head-muscles-Latimeria.jpg', '_Latimeria chalumnae_, ventral', { at: 1 })],
      foot: [{ text: 'Sternohyoideus pulls the hyoid back', m: 'hb' }, { text: 'Coracomandibularis: jaw to chest', m: 'hb', at: 1 }],
      notes: [
        "_Danio_: hyohyoidei (arch 2), intermandibularis (arch 1), protractor hyoidei, sternohyoideus (SH)",
        "_Latimeria_: superficial muscles after removing the gular plate; coracomandibularis (CM) kept, as in lungfish and tetrapods",
        "The source caption labels _Latimeria_ as Cladistia; it is Actinistia",
        "Figures: 2026 BIOL 440 slides (Lec08, slide 24); Diogo 2008"
      ]
    }),

    /* ============================================================ fins to limbs */
    K.part('p-limb', 'Fins to limbs'),

    K.grid('limb-muscles', 'Key tetrapod limb muscles', {
      min: 3, reveal: 'row', px: 32,
      head: ['', 'Forelimb', 'Hindlimb'],
      rows: [
        ['Retract', 'Latissimus dorsi', 'Caudofemoralis (mammals: gluteals)'],
        ['Protract', 'Deltoid · Supracoracoideus', 'Puboischiofemoralis internus (PIFI)'],
        ['Adduct', 'Pectoralis · Coracobrachialis', 'Adductors · PIFE'],
        ['Extend elbow / knee', 'Triceps', 'Quadriceps'],
        ['Flex elbow / knee', 'Biceps · Brachialis', 'Hamstrings · Tibialis']
      ],
      notes: [
        "Retractors: power the push; large. Protractors: swing the limb forward; smaller",
        "Supracoracoideus → supraspinatus + infraspinatus in mammals",
        "PIFI → iliopsoas in mammals",
        "PIFE: puboischiofemoralis externus; adductors: pubofemoralis (magnus), pubotibialis (longus)",
        "Hamstrings: ischioflexorius (semimembranosus), puboischiotibialis (semitendinosus), gracilis, iliofibularis (biceps femoris)",
        "Mammals lose the caudofemoralis; gluteals retract the hindlimb",
        "Table: 2026 BIOL 440 slides (Lec08, slide 25)"
      ]
    }),

    K.plate('fin-tree', 'Tetrapoda!', {
      min: 2,
      head: { name: 'Tetrapoda!', facts: 'fin muscles to limb muscles' },
      panels: [I('fig_limb-muscles-tree.jpg', 'Fin and limb muscles across sarcopterygians'), I('fig_pectoral-muscles-fish-tetrapod.jpg', 'Pectoral muscles: fish to tetrapod', { at: 1 })],
      foot: [{ text: 'Few masses in fish' }, { text: 'Many muscles in tetrapods', at: 1 }],
      notes: [
        "Muscle groups traced across coelacanth, lungfish, stem tetrapods, salamanders, amniotes: same masses subdivided",
        "Dorsal (red) and ventral (green) masses in the fin; split into many named muscles in the limb",
        "Figures: 2026 BIOL 440 slides (Lec08, slides 26–27); sources not recorded"
      ]
    }),

    K.plate('fin-muscles', 'Fin muscles to limb muscles', {
      min: 3,
      head: { name: 'Sarcopterygii: Fin muscles', facts: 'coelacanth · lungfish · salamander' },
      panels: [
        I('fig_fin-muscles-Diogo2016.jpg', 'Diogo et al. 2016'),
        M('73b42496d3ad4d218e4fd49a21019135', SF('Australian lungfish pectoral fin endoskeleton', 'tomstewartscience', 'CC BY-NC 4.0'), { label: 'lungfish fin skeleton', short: '_Neoceratodus_ fin skeleton', at: 1, aspect: 2 })
      ],
      foot: [
        { text: 'Fish: one dorsal + one ventral mass', m: 'limb' },
        { text: 'Dorsal → extensors', m: 'limb', at: 1 },
        { text: 'Ventral → flexors', m: 'limb', at: 1 },
        { text: 'Tetrapods: the masses split', at: 2 }
      ],
      notes: [
        "Diogo et al. 2016: A, B _Latimeria_; C, D _Neoceratodus_; E, F _Ambystoma_ (dorsal left, ventral right)",
        "_Neoceratodus_: segmented dorsal (red) and ventral (green) muscle masses along the fin",
        "Dorsal (abductor) mass → extensors and retractors: latissimus dorsi, deltoid, triceps, forearm extensors",
        "Ventral (adductor) mass → flexors and adductors: pectoralis, coracobrachialis, biceps, brachialis, forearm flexors",
        "Rule: extensors dorsal, flexors ventral (back of the hand vs. palm)",
        "Model: _Neoceratodus_ pectoral fin endoskeleton, Tom Stewart (Sketchfab), CC BY-NC 4.0"
      ]
    }),

    K.plate('sequence', 'How the masses split', {
      min: 2,
      head: { name: 'Fins to limbs: Muscle splitting' },
      panels: [I('Molnar2018_Fig12_fin-to-limb-muscle-sequence.jpg', 'Molnar et al. 2018')],
      side: true,
      notes: [
        "Molnar et al. 2018, Fig. 12: sequence of muscle differentiation",
        "Four ancestral masses: deep ventral, superficial ventral, deep dorsal, superficial dorsal",
        "Nodes 1–5: Sarcopterygii → Tetrapodomorpha → Elpistostegalia → Tetrapoda → crown Tetrapoda",
        "Most splitting happens at the origin of digits and crown tetrapods"
      ]
    }),

    /* ============================================================ review */
    K.clues('giveaway', 'Key traits for identification', {
      min: 2,
      rows: [
        { c: ['Tooth plates', 'Occlusion', 'No dorsal fin'], a: 'Dipnoi' },
        { c: ['Fleshy lobed fins', 'One lung', 'Australia'], a: '_Neoceratodus_', more: true },
        { c: ['Thread-like fins', 'Estivates', 'Africa / South America'], a: '_Protopterus_ / _Lepidosiren_', more: true },
        { c: ['Two dorsal fins', 'Three-lobed tail'], a: 'Actinistia' },
        { c: ['Spiral valve'], a: 'many fish, not teleosts' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '8 tips · 7 nodes' },
      panels: [],
      foot: ['African lungfish', 'perch', 'salamander', 'Australian lungfish', 'coelacanth', 'bichir', 'lizard', 'South American lungfish'].map((text) => ({ text })),
      notes: ["8 tips · 7 nodes", "Answer on the next slide"]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Sarcopterygii'] }, { hi: ['Dipnoi'] }, { hi: ['Tetrapoda'] }],
      notes: [
        "bichir + perch: Actinopterygii",
        "coelacanth: sister to the other sarcopterygians",
        "Dipnoi: Australian, then South American + African",
        "Dipnoi sister to Tetrapoda (salamander + lizard)"
      ]
    }),

    K.plate('models3d', 'Lungfish models', {
      min: 1,
      head: { name: 'Dipnoi: Skeletons' },
      panels: [
        M('3c0e32d2b3784c1080ce79d495f844d5', SF('African Lungfish - Protopterus annectens', 'MTSUichthyology', 'CC BY 4.0'), { label: '_Protopterus_', short: '_Protopterus_', aspect: 2.4 }),
        M('33c1a4f43d634ef0a6a6e1183d3c51ca', SF('South American Lungfish, Lepidosirenidae', 'Blackburn Lab'), { label: '_Lepidosiren_', short: '_Lepidosiren_', at: 1 })
      ],
      notes: [
        "_Protopterus annectens_: MTSU ichthyology (Sketchfab), CC BY 4.0",
        "_Lepidosiren paradoxa_: Blackburn Lab (Sketchfab)"
      ]
    }),

    K.models('models', '3D models', { notes: ["All 3D models in the deck, live (Sketchfab; needs the network)"] })
  ];

  window.DECK = { title: 'Dipnoi', session: 50, minutes: 43, segments };
})();
