/* Birds and Mammals: 24 highlight slides from the Aves and Mammalia decks.
 * Order: major groups on one tree; bird characteristics; mammal characteristics and groups;
 * convergent features; review. On screen: clade names, anatomy. Everything else is in notes (S). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab · ${lic || 'CC BY 4.0'}`;

  const AMNIOTA = `
Amniota
  Mammalia
    Monotremata | platypus, echidnas
    Theria
      Metatheria | marsupials
      Eutheria
        Atlantogenata | elephants, armadillos
        Boreoeutheria | bats, whales, primates, rodents
  Diapsida
    Lepidosauria | tuatara, lizards, snakes
    Archelosauria
      Testudines | turtles
      Archosauria
        Crocodylia | alligators, crocodiles
        Aves
          Palaeognathae | ostrich, emu, kiwi, tinamous
          Neognathae
            Galloanserae | chickens, ducks
            Neoaves | all other birds`;

  const MAMMALIA = `
Mammalia
  Monotremata
  Theria
    Metatheria
    Eutheria
      Atlantogenata
      Boreoeutheria`;
  const mm = (hi) => ({ src: MAMMALIA, hi });

  const PRACTICE = `
Vertebrata
  lamprey
  Gnathostomata
    skate
    Osteichthyes
      catfish
      Tetrapoda
        tree frog
        Amniota
          Mammalia
            platypus
            Theria
              kangaroo
              bat
          Diapsida
            rattlesnake
            Archelosauria
              snapping turtle
              Aves
                ostrich
                duck`;

  /* Shown on their slides as labelled stills (img/fig_bones-*.jpg); registered here so the
   * live versions are on the 3D models slide. */
  M('61b31af11b294aada275dd4a2eddad52', SF('Giant Ant Eater Skull', 'RISD Nature Lab'), { label: 'giant anteater', short: 'Giant anteater skull', aspect: 16 / 9 });
  M('a7104dd98a464dd5bb4fde8499978f72', '"Short-Beaked Echidna (Skull)" · Western Australian Museum · Sketchfab', { label: 'echidna', short: 'Echidna skull', aspect: 4 / 3 });
  M('d5d9798867a94e078343e0ac1924ded4', '"Star nosed mole forelimb" · Blackburn Lab · Sketchfab', { label: 'star-nosed mole', short: 'Star-nosed mole forelimb', aspect: 16 / 9 });
  M('37aaab1dba1f465fa604855d614dce30', '"Itjaritjari skeleton" · Ozboneviz · Sketchfab', { label: 'marsupial mole', short: 'Marsupial mole skeleton', aspect: 4 / 3 });
  M('d9c7d9c7083a469d80f99064551e72ed', '"Wombat Skeleton" · Evans EvoMorph Lab · Sketchfab', { label: 'wombat', short: 'Wombat skeleton', aspect: 4 / 3 });
  M('1d679f0772ce44d48af1ddda23e5e75f', '"Humpback whale pectoral fin" · Blackburn Lab · Sketchfab', { label: 'humpback whale', short: 'Humpback whale flipper', aspect: 16 / 9 });
  M('74f68df160ef4a0b858b11141943f36c', '"American manatee" · Natural History Museum, University of Pisa · Sketchfab', { label: 'manatee', short: 'Manatee skeleton', aspect: 16 / 9 });
  M('5624a29e5b9844d8a05be630b4cc9e96', SF('Seal & seal lion skeletons', 'Emm'), { label: 'seal and sea lion', short: 'Seal and sea lion skeletons', aspect: 4 / 3 });
  M('62352f57731c48b29320643fba3e5dda', SF('Emperor penguin', 'Idaho Virtualization Laboratory', 'CC BY-NC-ND 4.0'), { label: 'emperor penguin', short: 'Emperor penguin skeleton', aspect: 4 / 3 });
  M('2edecaaa1c7f4b27aed5647e351f1fa7', SF('African White-bellied Pangolin Skeleton', 'Holliday Lab', 'CC BY-NC 4.0'), { label: 'pangolin', short: 'Pangolin skeleton', aspect: 4 / 3 });

  const segments = [
    K.cover('Birds and Mammals', {
      pic: 'img/ph_Struthio.jpg', cap: '_Struthio camelus_, the ostrich · Andrew Allen · iNaturalist · CC BY',
      notes: [
        'Characteristics for identification, convergent features, major groups',
        'Full decks: Aves, Mammalia',
        'Whole-course tree: jonsmitchell.com/bio365/tree'
      ]
    }),

    K.tree('tree', 'Bird and mammal major groups', {
      min: 4, src: AMNIOTA, subs: true,
      steps: [{}, { hi: ['Mammalia'] }, { hi: ['Eutheria'] }, { hi: ['Aves'] }, { hi: ['Neognathae'] }],
      notes: [
        'Amniota: Synapsida (living members: Mammalia) + Diapsida (birds included)',
        'Mammalia: Monotremata + Theria; Theria: Metatheria + Eutheria',
        ['Atlantogenata: Xenarthra + Afrotheria', 'Boreoeutheria: Laurasiatheria + Euarchontoglires', 'Position of Xenarthra: debated'],
        'Aves: Palaeognathae + Neognathae; Neognathae: Galloanserae (Galliformes + Anseriformes) + Neoaves',
        'Closest living relatives of birds: crocodylians'
      ]
    }),

    /* ------------------------------------------------------------ bird characteristics */
    K.plate('wing', 'Bird wing and shoulder', {
      min: 3,
      head: { name: 'Bird wing and shoulder' },
      panels: [
        M('3215f6a2a0a14624838f4a23b41f081c', '"Common Gull Wing Skeleton" · Blackburn Lab · Sketchfab', { label: 'gull wing', short: 'Gull wing', aspect: 16 / 9 }),
        I('Suzuki2014_Fig4_tinamou-sternum-keel.jpg', 'Suzuki et al. 2014', { label: 'tinamou sternum and shoulder', at: 1, crop: [0, 0, 0.545, 0.54] })
      ],
      foot: [
        { text: 'Carpometacarpus: fused carpals and metacarpals' },
        { text: 'Furcula: fused clavicles', at: 1 },
        { text: 'Supracoracoideus lifts the wing: its tendon runs through the triosseal canal', m: 'limb', at: 1 }
      ],
      notes: [
        'Colors in the gull wing: humerus blue, radius green, ulna cyan, carpometacarpus orange, digits red',
        'Pectoralis: origin on the keel; downstroke',
        'Supracoracoideus: origin on the keel, deep to the pectoralis; tendon through the triosseal canal (coracoid + scapula + furcula) to the top of the humerus; upstroke',
        'Lizards, crocodylians: supracoracoideus without the pulley, protracts and adducts the humerus; mammals: homologous to supraspinatus + infraspinatus',
        'Shared with other amniotes: coracoid bone, pectoralis as main adductor',
        'Ratites: no keel; tinamous: keeled'
      ]
    }),

    K.plate('leg', 'Bird hip and leg', {
      min: 2.5,
      head: { name: 'Bird hip and leg' },
      panels: [
        I('fig_bird-leg.jpg', 'Darekk2 · Wikimedia Commons · CC BY-SA 3.0'),
        I('an_ostrich-leg.webp', 'Hutchinson et al. 2015 · PeerJ · CC BY 4.0', { label: 'ostrich leg muscles', at: 2 })
      ],
      foot: [
        { text: 'Synsacrum: lumbar, sacral and caudal vertebrae fused into one bone' },
        { text: 'Pygostyle: fused last caudal vertebrae', at: 1 },
        { text: 'Tibiotarsus: tibia + proximal tarsals', at: 2 },
        { text: 'Tarsometatarsus: distal tarsals + metatarsals', at: 2 }
      ],
      notes: [
        'Synsacrum: lumbar, sacral and some caudal vertebrae',
        'Femur held nearly horizontal; the knee does most of the stride work',
        'Digitigrade; ankle joint between tibiotarsus and tarsometatarsus (mesotarsal)'
      ]
    }),

    K.plate('lungs', 'Mammal and bird lungs', {
      min: 3,
      head: { name: 'Mammal and bird lungs' },
      rows: [2],
      panels: [
        I('L38_lungs-Lutz.gif', '', { label: 'Mammal: alveoli, air in and out', crop: [0.378, 0.018, 0.987, 0.31], up: 3 }),
        I('L38_lungs-Lutz.gif', 'Eleanor Lutz 2014', { label: 'Bird: parabronchi, air one way', crop: [0.27, 0.34, 0.987, 0.642], up: 3 })
      ],
      foot: [
        { text: 'Rigid lungs; air sacs are the bellows' },
        { text: 'Two breaths to move air all the way through', at: 1 },
        { text: 'Air sacs extend into the bones', at: 2 }
      ],
      notes: [
        'Yellow: oxygen-rich; red: carbon dioxide',
        'Inhale: fresh air to the posterior air sacs, lung air to the anterior air sacs; exhale: posterior sacs empty through the lung, anterior sacs empty out the trachea',
        'One breath takes two respiratory cycles',
        'Crosscurrent exchange: blood capillaries perpendicular to parabronchial airflow',
        'One-way airflow: ancestral for archosaurs (crocodylians); also in monitor lizards',
        'Distinct to birds: air sacs + rigid parabronchial lung'
      ]
    }),

    K.plate('heart', 'Mammal and bird hearts', {
      min: 3,
      head: { name: 'Mammal and bird hearts' },
      panels: [
        I('heart-mammal.svg', '', { label: 'Mammal: left aortic arch' }),
        I('heart-bird.svg', '', { label: 'Bird: right aortic arch' })
      ],
      foot: [
        { text: 'Body → right atrium → right ventricle → lungs' },
        { text: 'Lungs → left atrium → left ventricle → aorta → body', at: 1 },
        { text: 'Complete ventricular septum evolved twice', at: 2 }
      ],
      legend: 'Blue: low oxygen; *red*: high oxygen',
      notes: [
        'Heart drawn from the front: the animal\'s right is on the left of the picture',
        'RA, LA: atria; RV, LV: ventricles',
        'Left ventricle wall thicker: pumps to the whole body at high pressure; right ventricle pumps to the lungs at low pressure',
        'Systemic arch: both sides in amphibians, lizards, snakes, turtles and crocodylians; right only in birds; left only in mammals',
        'Ventricular septum: complete in archosaurs (crocodylians + birds) and in mammals; turtles and lepidosaurs have an incomplete one',
        'Crocodylians: left aorta leaves the right ventricle; foramen of Panizza connects the two aortae',
        'Red blood cells: nucleated in birds, no nuclei in mammals'
      ]
    }),

    K.plate('birds', 'Bird major groups', {
      min: 3,
      head: { name: 'Bird major groups' },
      rows: [2, 2],
      panels: [
        I('ph_Struthio.jpg', 'Andrew Allen · iNaturalist · CC BY', { label: 'Palaeognathae: ostrich' }),
        I('ph_Meleagris.jpg', 'Matt K · iNaturalist · CC BY-NC', { label: 'Galliformes: turkey', at: 1 }),
        I('ph_Anas.jpg', 'Kyle Tansley · iNaturalist · CC BY-NC', { label: 'Anseriformes: mallard', at: 1 }),
        I('ph_Corvus-moneduloides.jpg', 'Donald Davesne · iNaturalist · CC BY', { label: 'Neoaves: crow', at: 2 })
      ],
      foot: [
        { text: 'Palaeognathae: keel lost in the flightless species (not tinamous)' },
        { text: 'Galliformes + Anseriformes = Galloanserae', at: 1 },
        { text: 'Neoaves: most birds', at: 2 }
      ],
      notes: [
        'Palaeognathae: ostrich, rheas, emu, cassowaries, kiwis, tinamous (tinamous fly)',
        'Ratites are not a clade: tinamous are nested within them',
        'Galliformes: chickens, turkeys, peafowl; Anseriformes: ducks, geese, swans',
        'Neoaves: pigeons, loons, penguins, pelicans, owls, kingfishers, parrots, songbirds and others'
      ]
    }),

    /* ------------------------------------------------------------ mammal characteristics */
    K.plate('jaw', 'Mammal jaw, ear and teeth', {
      min: 3.5,
      head: { name: 'Mammal jaw, ear and teeth' },
      panels: [
        I('cat-jaw.svg', ''),
        I('sf_mammal-teeth.jpg', '"Mammals displaying various types of teeth" · UQ School of the Environment · Sketchfab', { at: 2 })
      ],
      foot: [
        { text: 'Dentary: the only lower jaw bone' },
        { text: 'Jaw joint: dentary–squamosal', at: 1 },
        { text: 'Articular and quadrate become ear bones: malleus and incus', at: 1 },
        { text: 'Teeth replaced once (diphyodont); molars occlude', at: 2 }
      ],
      notes: [
        'Adductor muscles (V3): temporalis, masseter; digastric opens the jaw (V3 + VII)',
        'Masseter: zygomatic arch to the lateral face of the dentary; unique to mammals and some other cynodonts',
        'Articular = malleus; quadrate = incus; columella = stapes',
        '_Morganucodon_: articular–quadrate and dentary–squamosal joints both present',
        'Heterodont: incisors, canines, premolars, molars',
        'Diphyodont: deciduous + permanent sets',
        'Birds: no teeth; several lower jaw bones; one ossicle (columella); quadrate–articular joint'
      ]
    }),

    K.plate('trunk', 'Mammal trunk', {
      min: 2,
      head: { name: 'Mammal trunk' },
      panels: [
        I('an_dog-gallop.webp', 'Muybridge 1887', { label: 'dorsoventral flexion of the spine' }),
        I('an_diaphragm.webp', 'John Pierce · Wikimedia Commons · CC0', { label: 'diaphragm' })
      ],
      foot: [
        { text: 'Muscular diaphragm', m: 'hypax' },
        { text: 'No lumbar ribs: dorsoventral flexion of the spine', at: 1 },
        { text: '7 cervical vertebrae', at: 2 }
      ],
      notes: [
        'Diaphragm: hypaxial muscle from cervical somites; phrenic nerve, C3–C5',
        'Whale flukes beat dorsoventrally',
        'Cervical exceptions: sloths (5–10), manatees (6)',
        'Hair; mammary glands; two occipital condyles (birds: one)',
        'Mammal red blood cells: no nuclei (birds: nucleated)'
      ]
    }),

    K.plate('mono', 'Monotremata', {
      min: 2.5, mini: mm('Monotremata'),
      head: { name: 'Monotremata' },
      panels: [
        I('ph_Ornithorhynchus.jpg', 'Alex Slavenko · iNaturalist · CC BY-NC', { label: 'platypus' }),
        M('5d6bb0834d934fcdb7c61f84640e6b44', SF('Echidna (Tachyglossus Aculeatus)', 'The University of Edinburgh Open.Ed'), { label: 'echidna skeleton', short: 'Echidna skeleton', aspect: 4 / 3 }),
        I('Griffiths1989_Fig15.5_echidna-pectoral-girdle.jpg', 'Griffiths 1989', { label: 'echidna pectoral girdle', at: 1 })
      ],
      foot: [
        { text: 'Electroreceptors in the snout (trigeminal nerve, V)' },
        { text: 'Adults toothless; males have an ankle spur' },
        { text: 'Ancestral traits that Theria lost: eggs, cloaca, interclavicle', at: 1 }
      ],
      notes: [
        '5 species: platypus, short-beaked echidna, 3 long-beaked echidnas',
        'Platypus bill: ~40,000 electroreceptors, CN V',
        'Ankle spur: venomous in platypus, not in echidnas',
        'Ancestral for mammals: eggs, cloaca, interclavicle, epicoracoid, epipubic bones',
        'Therians lost the interclavicle and epicoracoid; the coracoid is reduced to a process on the scapula'
      ]
    }),

    K.plate('meta', 'Metatheria', {
      min: 2.5, mini: mm('Metatheria'),
      head: { name: 'Metatheria' },
      panels: [
        M('07cbea79fd4c4b1d84b068ae6b44a3cb', SF('Opossum Skull', 'RISD Nature Lab'), { label: 'opossum', short: 'Opossum skull', aspect: 4 / 3 }),
        M('d465b1e92af54dc6a81028935585e202', SF('Kangaroo Cranium', 'Nick Wiggins', 'CC BY-NC-SA 4.0'), { label: 'kangaroo', short: 'Kangaroo skull', aspect: 4 / 3 })
      ],
      foot: [
        { text: 'Inflected angular process of the dentary' },
        { text: 'Palatal vacuities (holes in the palate)', at: 1 },
        { text: 'Only the third premolar is replaced', at: 2 }
      ],
      notes: [
        '_Didelphis_: 50 teeth',
        'Diprotodontia (kangaroos, koalas, wombats): two procumbent lower incisors; digits II + III syndactylous',
        'Epipubic bones: ancestral for mammals; kept by marsupials and monotremes, lost in placentals',
        'Short gestation; neonate attaches to a teat; two uteri, two lateral vaginae'
      ]
    }),

    K.plate('atlanto', 'Eutheria: Atlantogenata', {
      min: 2.5, mini: mm('Atlantogenata'),
      head: { name: 'Eutheria: Atlantogenata' },
      panels: [
        M('5f5c526b2df34902afe93b721f00e360', SF('Armadillo (Dasypodidae Dasypus)', 'The University of Edinburgh Open.Ed'), { label: 'Xenarthra: armadillo', short: 'Armadillo skeleton', aspect: 4 / 3 }),
        M('d982240ed37d429bbcf5953f0212cf70', SF('African Forest Elephant skull', 'University of Dundee Museum Collections'), { label: 'Afrotheria: elephant', short: 'Forest elephant skull', at: 1, aspect: 4 / 3 })
      ],
      foot: [
        { text: 'Xenarthrous vertebrae: extra joints' },
        { text: 'Xenarthran teeth: no enamel, or no teeth' },
        { text: 'Elephants and manatees: molars move forward from the back of the jaw', at: 1 }
      ],
      notes: [
        'Xenarthra: armadillos, sloths, anteaters (South America)',
        'Afrotheria: elephants, manatees, hyraxes, aardvark, golden moles, tenrecs; recognized from DNA',
        'Elephants: six molars (premolars + molars) per jaw quadrant over a lifetime; manatees: continuous replacement',
        'Elephant trunk: nose + upper lip; muscles on CN VII, touch on V2'
      ]
    }),

    K.plate('boreo', 'Eutheria: Boreoeutheria', {
      min: 3, mini: mm('Boreoeutheria'),
      head: { name: 'Eutheria: Boreoeutheria' },
      panels: [
        M('68d484d4b3ec4bd0bd36aa560fe8f148', SF('Bat skull', 'University of Dundee Museum Collections', 'CC BY-NC-SA 4.0'), { label: 'Laurasiatheria: bat', short: 'Bat skull', aspect: 4 / 3 }),
        M('77a788c945864ec39dca84a1f56601e4', SF('Capybara - skull of the largest living rodent', 'WitmerLab at Ohio University'), { label: 'Euarchontoglires: capybara', short: 'Capybara skull', at: 1, aspect: 4 / 3 })
      ],
      foot: [
        { text: 'Carnivora: carnassials (P⁴/M₁)' },
        { text: 'Cetartiodactyla: double-pulley astragalus' },
        { text: 'Glires: ever-growing incisors, then a diastema', at: 1 }
      ],
      notes: [
        'Laurasiatheria: true moles and shrews, bats, cetartiodactyls (whales included), perissodactyls, pangolins, carnivorans',
        'Euarchontoglires: Archonta (primates, tree shrews, colugos) + Glires (rodents, rabbits)',
        'Glires: enamel on the front of the incisor only; rabbits have a second, peg-like upper incisor',
        'Double-pulley astragalus: present in fossil whales'
      ]
    }),

    /* ------------------------------------------------------------ convergent features */
    K.plate('flight', 'Convergence: powered flight', {
      min: 3,
      head: { name: 'Convergence: powered flight' },
      panels: [
        I('fig_wings-Romanes.jpg', 'Romanes 1892'),
        I('an_pigeon.webp', 'Karthik Easvur · Wikimedia Commons · CC BY-SA 3.0', { label: 'pigeon', at: 2 }),
        I('ph_bat-skeleton.jpg', 'Ryan Somma · Wikimedia Commons · CC BY-SA 2.0', { label: 'pallid bat', at: 1, crop: [0, 0, 1, 0.78] })
      ],
      foot: [
        { text: 'Pterosaurs: digit IV supports a membrane' },
        { text: 'Bats: digits II–V support a membrane', at: 1 },
        { text: 'Birds: feathers on a fused hand', at: 2 },
        { text: 'Keeled sternum: birds and bats', at: 2 }
      ],
      notes: [
        'Powered flight: three origins in vertebrates',
        'The forelimb bones are homologous; the wing is convergent',
        'Keel: origin of the pectoralis; small in bats',
        'Bats: ulna reduced and fused to the radius; birds: ulna thicker than the radius, carries the secondary feathers',
        'Birds: extending the elbow extends the wrist (radius slides along the ulna); bats: no such coupling'
      ]
    }),

    K.plate('ants', 'Convergence: ant-eating', {
      min: 3,
      head: { name: 'Convergence: ant-eating' },
      rows: [3, 2],
      panels: [
        I('ph_Tachyglossus.jpg', 'John Sear · iNaturalist · CC BY-NC', { label: 'Monotremata: echidna' }),
        I('ph_Myrmecobius.jpg', 'pfaucher · iNaturalist · CC BY-NC', { label: 'Metatheria: numbat' }),
        I('ph_Myrmecophaga.jpg', 'David Martin · iNaturalist · CC BY-NC', { label: 'Xenarthra: anteater' }),
        I('ph_Orycteropus.jpg', 'kevinjolliffe · iNaturalist · CC BY-NC', { label: 'Afrotheria: aardvark' }),
        I('ph_Smutsia.jpg', 'Bart Wursten · iNaturalist · CC BY-NC', { label: 'Laurasiatheria: pangolin' })
      ],
      foot: [{ text: 'Long, sticky tongue', m: 'hb' }, { text: 'Long snout', at: 1 }, { text: 'Teeth reduced or lost', at: 1 }],
      notes: [
        'Five independent origins shown',
        'Toothless: echidnas, anteaters, pangolins; reduced teeth: numbat, aardvark',
        'Sternoglossus retracts the tongue (echidna, anteaters, pangolins)',
        'Gizzard-like muscular stomach: pangolins, anteaters',
        'Pangolin scales: keratin; armadillo armor: bone (osteoderms)'
      ]
    }),

    K.plate('ants-bones', 'Ant-eating: bones', {
      min: 2.5,
      head: { name: 'Ant-eating: bones' },
      rows: [1, 2],
      panels: [
        I('fig_bones-anteater.jpg', SF('Giant Ant Eater Skull', 'RISD Nature Lab'), { label: 'giant anteater' }),
        I('fig_bones-echidna.jpg', '"Short-Beaked Echidna (Skull)" · Western Australian Museum · Sketchfab', { label: 'echidna' }),
        I('fig_bones-pangolin.jpg', SF('African White-bellied Pangolin Skeleton', 'Holliday Lab', 'CC BY-NC 4.0'), { label: 'pangolin', at: 1 })
      ],
      foot: [
        { text: 'Long, tubular rostrum; no teeth' },
        { text: 'Thin dentary, coronoid process tiny', at: 1 },
        { text: 'Large curved claws for opening nests', m: 'limb', at: 1 }
      ],
      notes: [
        'Low coronoid process: small temporalis, weak bite',
        'Anteaters and pangolins: zygomatic arch incomplete; echidnas: thin but complete',
        'Anteaters: largest claw on manual digit III; pangolins: digits II–IV',
        'Aardvark: keeps peg-like, rootless cheek teeth (tubulidentate)'
      ]
    }),

    K.plate('dig', 'Convergence: digging', {
      min: 2.5,
      head: { name: 'Convergence: digging' },
      panels: [
        I('ph_Condylura.jpg', 'ginebigkwe · iNaturalist · CC BY-NC', { label: 'Laurasiatheria: star-nosed mole' }),
        I('ph_Eremitalpa.jpg', 'iNaturalist · CC0', { label: 'Afrotheria: golden mole' }),
        I('ph_Notoryctes.jpg', 'Heath Warwick · Wikimedia Commons · CC BY 4.0', { label: 'Metatheria: marsupial mole' })
      ],
      foot: [{ text: 'Short, strong forelimbs with large claws', m: 'limb' }, { text: 'Eyes tiny or covered by skin', at: 1 }, { text: 'No external ears (pinnae)', at: 1 }],
      notes: [
        'Golden moles: enlarged malleus, hears ground vibration',
        'Star-nosed mole: 22 touch-sensitive rays',
        'Marsupial moles (_Notoryctes_): vestigial eyes; Australia',
        'Also: mole-rats (Glires); caecilians and amphisbaenians dig with the head'
      ]
    }),

    K.plate('dig-bones', 'Digging: bones', {
      min: 3,
      head: { name: 'Digging: bones' },
      panels: [
        I('fig_bones-mole.jpg', '"Star nosed mole forelimb" · Blackburn Lab · Sketchfab', { label: 'star-nosed mole' }),
        I('fig_bones-marsupial-mole.jpg', '"Itjaritjari skeleton" · Ozboneviz · Sketchfab', { label: 'marsupial mole' }),
        I('fig_bones-wombat.jpg', '"Wombat Skeleton" · Evans EvoMorph Lab · Sketchfab', { label: 'wombat', at: 1 })
      ],
      foot: [
        { text: 'Long olecranon process of the ulna: more leverage for the triceps', m: 'limb' },
        { text: 'Short, wide humerus with large muscle attachments' },
        { text: 'Wide unguals (last phalanges)', at: 1 },
        { text: 'Long scapula', at: 1 }
      ],
      notes: [
        'Colors in the mole forelimb: humerus blue, radius green, ulna light blue, carpals red, digits pink',
        'Olecranon: triceps insertion; a longer olecranon is a longer in-lever for extending the elbow',
        'Humerus: deltopectoral crest (pectoralis, deltoid), teres tubercle (teres major), medial epicondyle (digit flexors)',
        'Moles (Talpidae): extra sesamoid "thumb", the os falciforme; keeled manubrium',
        'Marsupial mole: enlarged claws on manual digits III and IV; fused cervical vertebrae',
        'Runners: short olecranon, long distal limb'
      ]
    }),

    K.plate('sea', 'Convergence: return to the sea', {
      min: 3,
      head: { name: 'Convergence: return to the sea' },
      rows: [2, 2],
      panels: [
        I('ph_Megaptera.jpg', 'Wayne and Pam Osborn · iNaturalist · CC BY-NC', { label: 'Cetacea: humpback whale' }),
        I('ph_Trichechus.jpg', 'ungerlord · iNaturalist · CC BY-NC', { label: 'Sirenia: manatee' }),
        I('ph_Eumetopias.jpg', 'florenceharrison · iNaturalist · CC BY-NC', { label: 'Pinnipedia: sea lion', at: 1 }),
        I('ph_Aptenodytes.jpg', 'abeljz · iNaturalist · CC BY-NC', { label: 'Neoaves: penguin', at: 1 })
      ],
      foot: [
        { text: 'Forelimbs are flippers' },
        { text: 'Cetaceans, sirenians: flukes; hind limbs lost; born in water' },
        { text: 'Pinnipeds, penguins: hind limbs kept; breed on land', at: 1 }
      ],
      notes: [
        'Cetacea: Cetartiodactyla (Laurasiatheria); Sirenia: Afrotheria; Pinnipedia: Carnivora (Laurasiatheria)',
        'Sirenians: dense (pachyostotic) bones as ballast',
        'Sea lions swim with the fore flippers; true seals with the hind flippers',
        'Outside birds and mammals: sea turtles, ichthyosaurs'
      ]
    }),

    K.plate('sea-bones', 'Return to the sea: bones', {
      min: 3,
      head: { name: 'Return to the sea: bones' },
      rows: [2, 2],
      panels: [
        I('fig_bones-humpback.jpg', '"Humpback whale pectoral fin" · Blackburn Lab · Sketchfab', { label: 'humpback whale' }),
        I('fig_bones-manatee.jpg', '"American manatee" · Natural History Museum, University of Pisa · Sketchfab', { label: 'manatee' }),
        I('fig_bones-seal.jpg', SF('Seal & seal lion skeletons', 'Emm'), { label: 'seal and sea lion', at: 1 }),
        I('fig_bones-penguin.jpg', SF('Emperor penguin', 'Idaho Virtualization Laboratory', 'CC BY-NC-ND 4.0'), { label: 'emperor penguin', at: 1 })
      ],
      foot: [
        { text: 'Humerus, radius and ulna: short and flat' },
        { text: 'Cetaceans: extra phalanges; elbow fixed' },
        { text: 'Manatees: thick, dense ribs; no hind limbs' },
        { text: 'Penguins: flat wing bones, solid (not air-filled)', at: 1 }
      ],
      notes: [
        'Hyperphalangy: more than three phalanges per digit; in cetaceans, digits II and III longest',
        'Cetaceans and sirenians: pelvis vestigial, no sacrum attached to it; neck short',
        'Pachyostosis + osteosclerosis: sirenian ribs; ballast',
        'Pinnipeds: humerus and femur short, inside the body outline; digit I of the hand and digits I + V of the foot longest',
        'Penguins: keel and supracoracoideus large; wing powered on both strokes'
      ]
    }),

    /* ------------------------------------------------------------ review */
    K.clues('giveaway', 'Key traits for identification', {
      min: 4,
      rows: [
        { c: ['furcula', 'carpometacarpus', 'pygostyle', 'no teeth'], a: 'Aves' },
        { c: ['dentary–squamosal joint', 'malleus + incus', 'diaphragm'], a: 'Mammalia' },
        { c: ['electroreceptive snout', 'ankle spur', 'lays eggs'], a: 'Monotremata' },
        { c: ['inflected angular process', 'palatal vacuities'], a: 'Metatheria' },
        { c: ['xenarthrous vertebrae', 'no enamel'], a: 'Xenarthra' },
        { c: ['ever-growing incisors', 'diastema'], a: 'Glires' }
      ],
      notes: ['Xenarthra: in Atlantogenata; Glires: in Boreoeutheria (Euarchontoglires)']
    }),

    K.plate('practice', 'Practice tree', {
      min: 1,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['kangaroo', 'lamprey', 'duck', 'tree frog', 'bat', 'rattlesnake', 'skate', 'ostrich', 'platypus', 'catfish', 'snapping turtle'].map((text) => ({ text })),
      notes: ['11 tips · 10 nodes', 'Answer on the next slide']
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 3, src: PRACTICE,
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Mammalia'] }, { hi: ['Diapsida'] }],
      notes: [
        'Turtle + birds: Archelosauria',
        'Whole-course tree: jonsmitchell.com/bio365/tree'
      ]
    }),

    K.models('models', '3D models', { notes: ['3D models in the deck, live (Sketchfab; needs the network)'] })
  ];

  window.DECK = { title: 'Birds and Mammals', session: 50, minutes: 50, segments };
})();
