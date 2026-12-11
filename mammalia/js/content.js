/* Lecture 5 of 5: Mammalia. From lectures/outlines/L5_Mammalia.md in the comparative repo.
 * One lecture for all mammals: mammal characteristics (jaw–ear–teeth, trunk, reproduction, heat), then one
 * anatomical hero per clade. Tier 2 holds the outline's cuttable (⏩) blocks.
 * On screen: clade names, anatomy, a few numbers. Everything else is in notes (S). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab · ${lic || 'CC BY 4.0'}`;
  const SHORTEN = '*red* = shortening';

  const MAMMALIA = `
Mammalia
  Monotremata | platypus, echidnas
  Theria
    Metatheria | marsupials
    Eutheria | placentals
      Atlantogenata
        Xenarthra | armadillos, sloths, anteaters
        Afrotheria | elephants, sirenians, golden moles
      Boreoeutheria
        Laurasiatheria | bats, whales, carnivorans
        Euarchontoglires | primates, rodents, rabbits`;
  const mm = (hi) => ({ src: MAMMALIA, hi });

  const PRACTICE = `
Mammalia
  echidna
  Theria
    kangaroo
    Eutheria
      Atlantogenata
        armadillo
        Afrotheria
          .
            aardvark
            golden mole
          elephant
      Boreoeutheria
        Laurasiatheria
          mole
          rhinoceros
        Euarchontoglires
          Archonta
            tree shrew
            human
          porcupine`;

  const PRACTICE2 = `
Gnathostomata
  great white
  Osteichthyes
    lizardfish
    Amniota
      Mammalia
        Monotremata
          platypus
          echidna
        Theria
          Metatheria
            kangaroo
            opossum
          Eutheria
            Atlantogenata
              Xenarthra
                armadillo
                anteater
              Afrotheria
                manatee
                aardvark
            Boreoeutheria
              Laurasiatheria
                bat
                .
                  dolphin
                  pangolin
              Euarchontoglires
                human
                mouse
      Diapsida
        Lepidosauria
          _Sphenodon_
          Squamata
            gecko
            .
              chameleon
              cobra
        Archosauria
          crocodile
          dove`;

  const segments = [
    K.cover('Mammalia', {
      sub: 'mammals',
      pic: 'img/ph_Didelphis.jpg', cap: '_Didelphis virginiana_, the Virginia opossum · iNaturalist · CC0',
      notes: [
        "Sections: mammal characteristics (jaw and ear, braincase, teeth, trunk, skin and heat, posture) · Monotremata · reproduction · Metatheria · Eutheria",
        "Level 2: additional clade slides"
      ]
    }),

    K.plate('trunk-hook', 'The elephant trunk', {
      min: 3,
      head: { name: 'Elephant trunk: nose and upper lip' },
      panels: [
        I('ph_Loxodonta.jpg', '_Loxodonta cyclotis_ · pfaucher · iNaturalist · CC BY-NC', { label: 'forest elephant' }),
        M('d982240ed37d429bbcf5953f0212cf70', SF('African Forest Elephant skull', 'University of Dundee Museum Collections'), { label: 'skull: where is the trunk?', short: 'Forest elephant skull', aspect: 4 / 3 })
      ],
      foot: [{ text: 'Trunk muscles are face muscles (facial nerve, VII)', m: 'a2' }, { text: 'Touch in the trunk: the maxillary branch of the trigeminal (V₂)', at: 1 }, { text: 'V₂ is bigger than V₁ and V₃ combined', at: 2 }],
      notes: [
        "Sprinz 1951: elephant trunk innervation",
        "Trunk muscles: facial (arch 2) musculature, CN VII",
        "Sensory: maxillary division of CN V (V2)",
        [
          "V2 larger than V1 and V3 combined in the trigeminal ganglion"
        ],
        "Vibrissae concentrated on the ventral trunk tip",
        "Muscle-fascicle counts: ~40,000–150,000 (estimates vary)",
        "Sphincter colli (VII): throat sheet in salamanders → mammalian muscles of facial expression → trunk"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 1, root: 'Amniota', to: 'Mammalia', fossils: true,
      steps: [{}, { hi: ['Synapsida'] }, { hi: ['Mammalia'] }],
      marks: [{ on: 'Mammalia', text: 'dentary–squamosal joint', at: 2 }],
      notes: [
        "Synapsida: mammals + fossil stem",
        [
          "\"Pelycosaurs\" (grade; e.g. _Dimetrodon_), dicynodonts, non-mammaliaform cynodonts"
        ]
      ]
    }),

    /* ------------------------------------------------------------ mammal characteristics */
    K.part('p-traits', 'Mammal Characteristics'),

    K.plate('jaw', 'Jaw and ear', {
      min: 3,
      head: { name: 'Jaw joint and ear' },
      panels: [
        M('21c78923560f487db9eebe483bddbb14', SF('Thrinaxodon liorhinus', 'Adam Worthington'), { label: 'cynodont', short: '_Thrinaxodon_ skull', aspect: 4 / 3 }),
        I('J7_bobcat_jaw.gif', '_Lynx rufus_ · OUVC 9576 · Witmer Lab · MorphoSource 000067572 + 000067597', { label: 'mammal', at: 1 })
      ],
      foot: [{ text: 'New jaw joint: dentary to squamosal', at: 1 }, { text: 'The old jaw joint bones become ear bones: malleus and incus', at: 2 }, { text: 'The chorda tympani nerve still runs past them, showing the old route', at: 3 }, { text: '_Morganucodon_ has both joints at once', at: 3 }],
      legend: SHORTEN,
      notes: [
        "Mammalian jaw joint: dentary–squamosal",
        "Former jaw joint → middle ear: articular = malleus; quadrate = incus",
        "Chorda tympani (VII) passes between malleus and incus",
        "_Morganucodon_: dentary–squamosal and articular–quadrate joints both present",
        "Animation: temporalis, masseter, digastric"
      ]
    }),

    K.plate('braincase', 'Braincase', {
      min: 3,
      head: { name: 'A braincase wall built twice' },
      panels: [
        I('Crompton2018_Fig1_braincase-sidewalls.jpg', 'Crompton et al. 2018'),
        I('Crompton2018_Fig7_platypus-braincase-juv-adult.jpg', 'Platypus · Crompton et al. 2018', { at: 2 })
      ],
      foot: [{ text: '_Morganucodon_ walls the braincase with the palatine', at: 1 }, { text: 'Monotremes wall it with the petrosal', at: 2 }, { text: 'Therians wall it with the alisphenoid', at: 3 }],
      notes: [
        "Crompton et al. 2018",
        "Non-mammaliaform cynodonts: medial orbital wall largely unossified",
        "_Morganucodon_: orbital flange of the palatine",
        "Monotremes: anterior lamina of the petrosal",
        "Therians: alisphenoid (= epipterygoid)",
        "Cryptodire turtles: epipterygoid also forms the braincase wall (convergent use)"
      ]
    }),

    K.plate('teeth', 'Teeth', {
      min: 1.5,
      head: { name: 'Teeth' },
      panels: [I('sf_mammal-teeth.jpg', '"Mammals displaying various types of teeth" · UQ School of the Environment · Sketchfab', { label: 'heterodont teeth across mammals' })],
      foot: [{ text: 'Heterodont: different tooth types (incisors, canines, premolars, molars)' }, { text: 'Diphyodont: two sets of teeth, baby and adult' }, { text: 'Tribosphenic molars', at: 1 }, { text: 'An upper cusp grinds into a basin on the lower molar', at: 1 }],
      notes: [
        "Heterodont: incisors, canines, premolars, molars",
        "Diphyodont: deciduous + permanent sets (one replacement)",
        "Tribosphenic molar: protocone (upper) occludes in the talonid basin (lower)",
        "Teeth only on premaxilla, maxilla and dentary"
      ]
    }),

    K.plate('trunk', 'Trunk', {
      min: 3,
      head: { name: 'Trunk' },
      panels: [I('D10_spine_flexion.gif', '')],
      foot: [{ text: 'Muscular diaphragm', m: 'hypax' }, { text: 'Its nerve (phrenic) comes from the neck: C3–C5', at: 1 }, { text: 'No lumbar ribs, so the lower back bends up and down', at: 2 }, { text: '7 neck vertebrae', at: 3 }],
      side: true,
      legend: SHORTEN,
      notes: [
        "Muscular diaphragm: mammals only",
        [
          "Hypaxial muscle from cervical somites",
          "Phrenic nerve, C3–C5"
        ],
        "Not homologous with the turtle or crocodylian \"diaphragmaticus\"",
        "No lumbar ribs: dorsoventral flexion of the spine in bounding; whale flukes beat dorsoventrally",
        "7 cervical vertebrae; exceptions: sloths, manatees"
      ]
    }),

    K.grid('skin-heat', 'Skin and heat', {
      min: 3, reveal: 'row',
      head: ['', ''],
      rows: [
        ['hair', 'began as whiskers'],
        ['milk', 'modified skin glands · prolactin'],
        ['UCP1 brown fat', 'eutherians'],
        ['no brown fat', 'marsupials'],
        ['UCP1 broken', 'pigs · horses · whales · elephants · sirenians'],
        ['loop of Henle', 'best developed in mammals']
      ],
      notes: [
        "Mammary glands: modified skin glands; lactation under prolactin (also pigeon crop milk)",
        "Brown adipose tissue: UCP1",
        [
          "UCP1 lost or nonfunctional in some lineages, e.g. pigs (Gaudry et al. 2017): newborn piglets shiver"
        ],
        "Marsupials: higher mitochondrial proton leak (Legendre & Davesne 2020)",
        "Thyroid hormone: thermogenesis in mammals; metamorphosis in amphibians",
        "Loop of Henle: mammals and birds"
      ]
    }),

    K.plate('posture', 'Posture', {
      min: 3,
      head: { name: 'Posture' },
      panels: [
        I('BishopPierce2024_Fig1_synapsid-hindlimb-models.jpg', 'Bishop & Pierce 2024'),
        I('FahnLai2020_Fig1_tegu-Massetognathus-opossum.jpg', 'Fahn-Lai, Biewener & Pierce 2020', { at: 2 })
      ],
      foot: [{ text: 'A fully erect hind limb evolved late, in therians' }, { text: 'Hind-limb force peaked in cynodonts, then dropped', m: 'limb', at: 1 }, { text: '13 of 18 shoulder muscles match the tegu', m: 'limb', at: 2 }],
      notes: [
        "Bishop & Pierce 2024; Fahn-Lai et al. 2020",
        "Fully erect, therian-like hindlimb function arose late (outside _Vincelestes_)",
        "Hindlimb force capacity peaked in cynodonts, then declined",
        "Shoulder: 13 of 18 muscles homologous between tegu and opossum (~320 Myr)"
      ]
    }),

    K.plate('forelimb', 'Forelimb', {
      min: 1.5,
      head: { name: 'Mammal forelimb' },
      panels: [
        I('F5_mammal_forelimb.gif', '_Lenothrix canus_ · AMNH M-240359 · MorphoSource 000602402'),
        I('D09_sprawl_to_erect.gif', '', { at: 1 })
      ],
      legend: SHORTEN,
      notes: [
        "Ground-reaction-force moment arm, sprawling to erect"
      ]
    }),

    /* ------------------------------------------------------------ tree */
    K.tree('tree', 'Mammalia', {
      min: 4, src: MAMMALIA, subs: true,
      steps: [{}, { hi: ['Monotremata'] }, { hi: ['Metatheria'] }, { hi: ['Atlantogenata'] }, { hi: ['Boreoeutheria'] }],
      notes: [
        "From the 365 phylogeny §12",
        "Mammalia: Monotremata + Theria (Metatheria + Eutheria)",
        "Placental superorders: Xenarthra, Afrotheria, Laurasiatheria, Euarchontoglires",
        [
          "Boreoeutheria = Laurasiatheria + Euarchontoglires",
          "Xenarthra position (with Afrotheria as Atlantogenata, or elsewhere): debated"
        ]
      ]
    }),

    K.grid('converge', 'Convergence', {
      min: 2, reveal: 'col', px: 25,
      head: ['', 'Monotremata', 'Metatheria', 'Xenarthra', 'Afrotheria', 'Laurasiatheria'],
      rows: [['ant-eater', 'echidna', 'numbat', 'anteaters', 'aardvark', 'pangolin'], ['"mole"', '', 'marsupial mole', '', 'golden mole', 'true mole']],
      notes: [
        "\"Moles\": talpids (Laurasiatheria), golden moles (Afrotheria), marsupial moles (Metatheria), mole-rats (Rodentia), and others",
        "\"Anteaters\": anteaters (Xenarthra), pangolins (Laurasiatheria), aardvark (Afrotheria), echidnas (Monotremata), numbat (Metatheria)",
        "Ant-eating: long sticky tongue; sternoglossus muscle"
      ]
    }),

    /* ------------------------------------------------------------ monotremes */
    K.part('p-mono', 'Monotremata'),

    K.plate('mono-shoulder', 'Monotreme shoulder', {
      min: 4, mini: mm('Monotremata'),
      head: { name: 'A cynodont shoulder' },
      panels: [
        I('ph_Tachyglossus.jpg', '_Tachyglossus aculeatus_ · John Sear · iNaturalist · CC BY-NC', { label: 'short-beaked echidna' }),
        M('5d6bb0834d934fcdb7c61f84640e6b44', SF('Echidna (Tachyglossus Aculeatus)', 'The University of Edinburgh Open.Ed'), { label: 'echidna skeleton', short: 'Echidna skeleton', aspect: 4 / 3 }),
        I('Gambaryan2015_Fig1_Zaglossus-shoulder-girdle-CT.jpg', '_Zaglossus_ · Gambaryan et al. 2015', { at: 1 })
      ],
      foot: [{ text: 'Ancestral shoulder girdle: interclavicle, coracoid and epicoracoid bones', at: 1 }, { text: 'Pectoralis in one piece', m: 'limb', at: 2 }, { text: 'A sprawling digger', at: 3 }],
      notes: [
        "Gambaryan et al. 2015; Regnault & Pierce 2018",
        "5 monotreme species: platypus, short-beaked echidna, 3 long-beaked echidnas (_Zaglossus_)",
        "Pectoral girdle: interclavicle, coracoid, epicoracoid (lost in therians)",
        "Coracoid muscles retained: sternocoracoideus, subcoracoideus, supracoracoideus",
        "Scapulocoracoid–clavicle–interclavicle: one hinge, one degree of freedom",
        "Shoulder: abduction–adduction ~118°; sprawling digger"
      ]
    }),

    K.plate('mono-girdle', 'Echidna girdle', {
      min: 1, mini: mm('Monotremata'),
      head: { name: 'Echidna pectoral girdle' },
      panels: [I('Griffiths1989_Fig15.5_echidna-pectoral-girdle.jpg', 'Griffiths 1989')],
      notes: [
        "Griffiths 1989: echidna pectoral girdle"
      ]
    }),

    K.plate('echidna-feed', 'Echidna feeding', {
      min: 2.5, mini: mm('Monotremata'),
      head: { name: 'Echidna feeding' },
      panels: [
        I('Griffiths1989_Fig15.6_echidna-sternoglossus.jpg', 'Griffiths 1989', { label: 'sternoglossus: reels the tongue in', m: 'hb' }),
        I('Griffiths1989_Fig15.4_echidna-skull.jpg', 'Griffiths 1989', { at: 2 })
      ],
      foot: [{ text: 'Tongue shoots out ~180 mm, ~100 times a minute', at: 1 }, { text: 'Keratin spines on the tongue and palate grind the ants (no teeth)', at: 2 }],
      notes: [
        "Griffiths 1989",
        "Tongue protrusion ~180 mm, ~100 times per minute",
        [
          "Protrusion: circular muscle + vascular stiffening",
          "Retraction: sternoglossi from the xiphisternum"
        ],
        "Keratinous palatal and lingual spines grind ants"
      ]
    }),

    K.plate('platypus', 'Monotremes', {
      min: 2, mini: mm('Monotremata'),
      head: { name: 'Monotremes' },
      panels: [I('ph_Ornithorhynchus.jpg', '_Ornithorhynchus anatinus_ · Alex Slavenko · iNaturalist · CC BY-NC', { label: 'platypus' })],
      foot: [
        { text: 'Bill senses electric fields: 40,000 receptors on the trigeminal (V)' }, { text: 'Males have a venom spur on the ankle', at: 1 },
        { text: 'Ancestral traits: eggs, cloaca, epipubic bones; milk from skin patches, no nipples', at: 2 },
        { text: 'Body temperature runs cool: ~32 °C', at: 3 }, { text: '10 sex chromosomes', at: 3 }
      ],
      notes: [
        "Platypus bill: ~40,000 electroreceptors; CN V; electroreception re-evolved (lateral line lost in amniotes)",
        "Venom spur on the male ankle; crural gland",
        "No adult teeth; juveniles have molars",
        "Cloaca; eggs; milk patches, no nipples",
        "Epipubic bones",
        "Body temperature ~32 °C",
        "Platypus males: 5 X + 5 Y; chain at meiosis (Grützner et al. 2004)"
      ]
    }),

    /* ------------------------------------------------------------ reproduction */
    K.part('p-repro', 'Mammal reproductive modes'),

    K.grid('repro', 'Reproduction', {
      min: 4, reveal: 'col', px: 24,
      head: ['', 'monotremes', 'marsupials', 'placentals'],
      rows: [
        ['young', 'eggs', 'tiny neonate → teat', 'long gestation'],
        ['female', 'cloaca · paired uteri', '2 lateral vaginae + birth canal', '1 vagina · fused uterus'],
        ['male', 'penis in cloaca', 'bifid penis · scrotum in front', 'scrotum behind'],
        ['placenta', 'none', 'yolk-sac, short-lived', 'chorioallantoic']
      ],
      notes: [
        "Monotremes: eggs incubated ~10 days; echidna eggs in a pouch; echidna penis four-headed",
        "Marsupials: paired uteri and vaginae; median birth canal (pseudovaginal canal)",
        "Placentals: uterus duplex → bicornuate → simplex",
        "Testicond (internal testes): afrotherians and some others"
      ]
    }),

    K.plate('epipubic', 'Epipubic bones', {
      min: 2.5,
      head: { name: 'Epipubic bones' },
      panels: [
        I('ReillyWhite2003_Fig1_epipubic-cross-couplet.jpg', 'Reilly & White 2003'),
        I('D11_epipubic_cross_couplet.gif', '', { at: 1 })
      ],
      foot: [{ text: 'Ancestral for mammals: kept by monotremes and marsupials, lost in placentals' }, { text: 'Muscles on them brace the trunk diagonally when walking', m: 'hypax', at: 1 }, { text: "They don't hold up the pouch", at: 2 }],
      notes: [
        "Reilly & White 2003",
        "Epipubic bones: both sexes of marsupials and monotremes",
        "Cross-couplet: pectineus + hypaxials pull diagonally from one hindlimb to the opposite forelimb; stiffen the trunk in walking",
        "Not pouch supports",
        "Lost in eutherians; constraint on abdominal expansion in long pregnancies (hypothesis)"
      ]
    }),

    K.plate('placenta', 'Placenta', {
      min: 3,
      head: { name: 'Placenta origins' },
      panels: [
        I('GriffithWagner2017_Fig2_viviparity-origins.jpg', 'Griffith & Wagner 2017'),
        I('GriffithWagner2017_Fig3_placenta-tissues.jpg', 'Griffith & Wagner 2017', { at: 2 })
      ],
      foot: [{ text: 'Live birth evolved >137 times in vertebrates, once in mammals', at: 1 }, { text: 'The genes that fuse placenta cells (syncytins) came from viruses', at: 3 }],
      notes: [
        "Griffith & Wagner 2017",
        "Viviparity >137 origins: 1 in mammals, ~115 squamates, 23 fishes, 8 amphibians",
        "Egg-layers: uterus and extraembryonic membranes already do gas exchange, calcium transport, signalling",
        "Syncytins: retroviral envelope genes; fuse trophoblast into syncytium; captured independently in different lineages (Dupressoir, Heidmann et al.)"
      ]
    }),

    /* ------------------------------------------------------------ marsupials */
    K.plate('marsupials', 'Metatheria', {
      min: 3.5, mini: mm('Metatheria'),
      head: { name: 'Metatheria', facts: 'marsupials' },
      panels: [
        M('07cbea79fd4c4b1d84b068ae6b44a3cb', SF('Opossum Skull', 'RISD Nature Lab'), { label: '_Didelphis_: 50 teeth', short: 'Opossum skull', aspect: 4 / 3 }),
        M('d465b1e92af54dc6a81028935585e202', SF('Kangaroo Cranium', 'Nick Wiggins', 'CC BY-NC-SA 4.0'), { label: 'diprotodont: 2 front teeth', short: 'Kangaroo skull', at: 2, aspect: 4 / 3 }),
        I('ph_Macropus.jpg', '_Macropus giganteus_ · Shane Walker · iNaturalist · CC BY', { label: 'eastern grey kangaroos', at: 2 })
      ],
      foot: [{ text: 'Angle of the lower jaw turned inward', at: 1 }, { text: 'Holes in the palate', at: 1 }, { text: 'Toes II and III fused (syndactyly)', at: 3 }, { text: 'Kangaroos hop on toe IV', at: 3 }],
      notes: [
        "Inflected jaw angle; palatal vacuities",
        "_Didelphis_: 50 teeth, most of any North American land mammal",
        "Diprotodontia: two procumbent lower incisors; syndactyly of digits II + III (grooming comb)",
        "Kangaroos: hop on enlarged digit IV; tendon springs; tail as a fifth limb at slow speed"
      ]
    }),

    K.plate('wombat', 'Wombats and koalas', {
      min: 2, mini: mm('Metatheria'),
      head: { name: 'More marsupials' },
      panels: [I('ph_Vombatus.jpg', '_Vombatus ursinus_ · Simon Grove · iNaturalist · CC BY-NC', { label: 'wombats' }), I('ph_Phascolarctos.jpg', '_Phascolarctos cinereus_ · KBarnes87 · iNaturalist · CC BY-NC', { label: 'koala', at: 1 })],
      foot: [{ text: 'Wombats: the pouch opens backward; cube-shaped feces' }, { text: 'Koalas: an extra pair of vocal folds in the soft palate, for deep bellows', at: 1 }, { text: 'Marsupial moles', at: 1 }, { text: 'Thylacine: last one died in 1936', at: 2 }, { text: 'Tasmanian devils: a contagious facial cancer since ~1986', at: 2 }],
      notes: [
        "Wombats: backward-opening pouch; armored rump; cube-shaped feces from stiff and soft bands of intestinal wall (Yang et al. 2021)",
        "Koalas: small brain; large caecum; velar vocal folds (low-pitched bellow)",
        "Marsupial moles (_Notoryctes_)",
        "Thylacine: last known individual died 1936",
        "Devil facial tumor disease: first recorded ~1996, origin ~1986"
      ]
    }),

    /* ------------------------------------------------------------ eutherians */
    K.part('p-eu', 'Eutheria: one example per superorder'),

    K.plate('xenarthra', 'Xenarthra', {
      min: 2, mini: mm('Xenarthra'),
      head: { name: 'Xenarthra', facts: 'South America' },
      panels: [
        I('ph_Dasypus.jpg', '_Dasypus novemcinctus_ · Bruno Henrique Aranda · iNaturalist · CC BY', { label: 'nine-banded armadillo' }),
        M('5f5c526b2df34902afe93b721f00e360', SF('Armadillo (Dasypodidae Dasypus)', 'The University of Edinburgh Open.Ed'), { label: 'skeleton under the shell', short: 'Armadillo skeleton', aspect: 4 / 3 })
      ],
      foot: [{ text: 'Xenarthrous: extra joints between the vertebrae' }, { text: 'Teeth with no enamel', at: 1 }, { text: 'Sloths: 5–10 neck vertebrae, not 7', at: 2 }, { text: 'Nine-banded armadillos: identical quadruplets', at: 3 }],
      notes: [
        "Xenarthrous vertebrae: extra articulations on lumbar vertebrae",
        "Teeth without enamel; anteaters toothless",
        "Cervical count: _Bradypus_ 8–10, _Choloepus_ 5–7",
        "Nine-banded armadillo: identical quadruplets (polyembryony)",
        "Evolutionary anachronisms (avocado, Joshua tree): hypotheses"
      ]
    }),

    K.plate('goldenmole', 'Golden moles', {
      min: 2.5, mini: mm('Afrotheria'),
      head: { name: 'Golden moles' },
      panels: [
        I('ph_Eremitalpa.jpg', '_Eremitalpa granti_ · iNaturalist · CC0', { label: 'Grant\'s golden mole' }),
        I('Mason2003_Fig1_golden-mole-ossicles.jpg', 'Mason 2003')
      ],
      foot: [{ text: 'Huge malleus' }, { text: 'For its size, the biggest of 126 species measured', at: 1 }, { text: 'Hears vibrations through the ground', at: 2 }],
      side: true,
      notes: [
        "Mason 2003",
        "Afrotheria recognized from molecular data",
        "_Chrysochloris_, _Chrysospalax_, _Eremitalpa_: malleus head club-shaped or spherical",
        [
          "Relatively largest ossicles of 126 mammal species measured"
        ],
        "Lowest eardrum-to-footplate area ratio recorded: poor airborne hearing",
        "Inertial bone conduction of seismic vibration",
        "_Amblysomus_: ordinary ossicles"
      ]
    }),

    K.plate('elephant', 'Elephants', {
      min: 2.5, mini: mm('Afrotheria'),
      head: { name: 'Elephants' },
      panels: [
        I('ph_Loxodonta.jpg', '_Loxodonta cyclotis_ · pfaucher · iNaturalist · CC BY-NC'),
        I('Shoshani2006_Fig2_elephant-brain.jpg', 'Shoshani et al. 2006')
      ],
      foot: [{ text: '~4.8 kg brain' }, { text: 'A newborn\'s brain is already ~50% of adult size', at: 1 }, { text: 'Huge temporal lobe', at: 2 }, { text: 'Molars come in from the back and move forward as the front ones wear out', at: 3 }],
      side: true,
      notes: [
        "Shoshani, Kupsky & Marchant 2006",
        "Brain ~4.8 kg: largest of any land animal",
        "Newborn brain ~50% of adult size (humans ~25%)",
        "Large temporal lobe; three temporal gyri (as in humans); air cells over the braincase",
        "Molar replacement front to back: one tooth per quadrant in use; six sets"
      ]
    }),

    K.plate('sirenia', 'Sirenians', {
      min: 2, mini: mm('Afrotheria'),
      head: { name: 'Sirenians' },
      panels: [
        I('ph_Trichechus.jpg', '_Trichechus manatus_ · ungerlord · iNaturalist · CC BY-NC', { label: 'West Indian manatee' }),
        M('ea26ebf0caa34fb197be68fb0f738f00', SF('Manatee Jaw', 'CTL, University of Birmingham'), { label: 'jaw', short: 'Manatee jaw', aspect: 4 / 3 })
      ],
      foot: [{ text: 'Heavy, dense bones work as ballast' }, { text: 'Molars come in from the back and move forward, like elephants', at: 1 }, { text: 'Steller\'s sea cow: hunted extinct by 1768', at: 2 }],
      notes: [
        "Pachyostotic, dense bones: ballast",
        "Manatees: molars replaced front to back, indefinitely",
        [
          "Other mammal with indefinite molar replacement: pygmy rock-wallaby (_Petrogale concinna_)"
        ],
        "Steller's sea cow: Commander Islands; extinct by 1768",
        "Sea otter → urchin → kelp cascade in its extinction: hypothesis"
      ]
    }),

    K.plate('bats', 'Bats', {
      min: 3, mini: mm('Laurasiatheria'),
      head: { name: 'Bats' },
      rows: 1,
      panels: [
        I('ph_Pteropus.jpg', '_Pteropus medius_ · 360pixual · iNaturalist · CC BY-NC', { label: 'flying fox' }),
        I('Santana2018_Fig5_bat-jaw-muscles-on-tree.jpg', 'Santana 2018'),
        M('68d484d4b3ec4bd0bd36aa560fe8f148', SF('Bat skull', 'University of Dundee Museum Collections', 'CC BY-NC-SA 4.0'), { short: 'Bat skull', at: 2, aspect: 4 / 3 })
      ],
      foot: [{ text: 'Temporalis', m: 'a1' }, { text: 'Bats with every diet: same jaw muscles, different sizes', m: 'a1', at: 1 }, { text: "The wrist doesn't fold automatically with the elbow, as it does in birds", at: 2 }, { text: 'Echolocating bats: the larynx is tied to the ear bones', at: 3 }],
      notes: [
        "Santana 2018: diceCT of 12 noctilionoid bats",
        "Temporalis (arch 1, V3): four parts (superficialis, medius, profundus, suprazygomatica)",
        "Origins and insertions conserved across diets (insects, nectar, fruit, blood); size varies",
        "Rodents: masseter rearranged several times",
        "No elbow–wrist coupling; many wing joints (Chin et al. 2017)",
        "Laryngeal echolocators: stylohyoid links the larynx to the tympanic"
      ]
    }),

    K.plate('whales', 'Cetaceans', {
      min: 3, mini: mm('Laurasiatheria'),
      head: { name: 'Cetaceans' },
      panels: [
        I('ph_Megaptera.jpg', '_Megaptera novaeangliae_ · Wayne and Pam Osborn · iNaturalist · CC BY-NC', { label: 'humpbacks' }),
        I('Chivers1980_Fig2_porpoise-stomach.jpg', 'Porpoise · Chivers & Hladik 1980', { label: 'compound stomach' }),
        I('Meshida2022_Fig1_whale-orbit-EOMs.jpg', 'Meshida et al. 2022', { label: 'extra eyelid muscles', at: 1 })
      ],
      foot: [{ text: 'Fossil whales have the double-pulley ankle bone of artiodactyls', at: 2 }, { text: 'Born tail first', at: 2 }],
      notes: [
        "Double-pulley astragalus: whales nested in Artiodactyla (Gingerich et al. 2001)",
        "Porpoises: compound stomach; layout convergent with the ruminant foregut",
        "Extraocular rectus muscles: large palpebral belly (eyelids) + small scleral belly (globe); palpebral bellies form a fused cone",
        "Born tail first"
      ]
    }),

    K.plate('pangolin', 'Pangolins', {
      min: 2, mini: mm('Laurasiatheria'),
      head: { name: 'Pangolins' },
      panels: [
        I('ph_Smutsia.jpg', '_Smutsia temminckii_ · Bart Wursten · iNaturalist · CC BY-NC', { label: 'ground pangolin' }),
        M('2edecaaa1c7f4b27aed5647e351f1fa7', SF('African White-bellied Pangolin Skeleton', 'Holliday Lab', 'CC BY-NC 4.0'), { label: 'skeleton', short: 'Pangolin skeleton', aspect: 4 / 3 }),
        I('Chivers1980_Fig1_faunivore-guts-pangolin.jpg', 'Chivers & Hladik 1980', { at: 2 })
      ],
      foot: [{ text: 'Scales made of keratin' }, { text: 'The tongue muscle runs all the way back to the pelvis', m: 'hb', at: 1 }, { text: 'Gizzard-like stomach grinds food with swallowed stones (no teeth)', at: 2 }],
      notes: [
        "Scales: keratin, no bone (armadillo osteoderms: bone)",
        "Tongue muscle origin reaches the pelvis",
        "Keratin-lined muscular stomach with swallowed stones; no teeth"
      ]
    }),

    K.plate('laura-rest', 'Other laurasiatherians', {
      min: 1.5, mini: mm('Laurasiatheria'),
      head: { name: 'Laurasiatheria' },
      panels: [I('ph_Condylura.jpg', '_Condylura cristata_ · ginebigkwe · iNaturalist · CC BY-NC', { label: 'star-nosed mole' })],
      foot: [{ text: 'Cows ferment plants in the foregut, horses in the hindgut' }, { text: 'Carnivores: carnassial teeth shear like scissors', at: 1 }, { text: 'Star-nosed mole: a touch organ of 22 rays', at: 2 }],
      notes: [
        "Foregut fermenters: ruminants; hindgut fermenters: horses",
        "Carnivora: carnassials (P4/m1) shear",
        "Star-nosed mole: 22 rays; touch organ; exhales and re-inhales bubbles underwater (Catania 2006)",
        [
          "Water shrews also smell underwater"
        ]
      ]
    }),

    K.plate('glires', 'Euarchontoglires', {
      min: 3, mini: mm('Euarchontoglires'),
      head: { name: 'Euarchontoglires' },
      panels: [
        I('ph_Hydrochoerus.jpg', '_Hydrochoerus hydrochaeris_ · avocat · iNaturalist · CC BY', { label: 'capybara' }),
        M('77a788c945864ec39dca84a1f56601e4', SF('Capybara - skull of the largest living rodent', 'WitmerLab at Ohio University'), { label: 'capybara skull', short: 'Capybara skull', aspect: 4 / 3 })
      ],
      foot: [
        { text: 'Incisors that never stop growing' }, { text: 'Enamel on the front only, so they wear to a chisel' },
        { text: 'Rabbits: a second, peg-like upper incisor', at: 1 }, { text: 'Rodents: the masseter rearranged several times', m: 'a1', at: 1 },
        { text: 'Lemurs: a tooth comb, and a tapetum that makes eyes shine', at: 2 }, { text: 'Primates: the most facial-expression muscles', m: 'a2', at: 3 }
      ],
      notes: [
        "Glires: >40% of mammal species",
        "Ever-growing incisors; enamel on the anterior face only",
        "Lagomorphs: second, peg-like upper incisor behind the first",
        "Rodent masseter: sciuromorph, hystricomorph, myomorph",
        "Strepsirrhines: tooth comb; tapetum lucidum",
        "Tarsiers: no tapetum; enlarged eyes",
        "Platyrrhines vs. catarrhines",
        "Facial expression muscles (CN VII): most elaborate in primates"
      ]
    }),

    K.grid('sea', 'Marine mammals', {
      min: 2, reveal: 'col',
      head: ['', 'tail-swimmers', 'flipper-swimmers'],
      rows: [
        ['who', 'cetaceans · sirenians', 'pinnipeds'],
        ['propulsion', 'flukes', 'flippers'],
        ['latissimus dorsi', 'reduced', 'huge'],
        ['birth', 'in water', 'on land']
      ],
      notes: [
        "Three independent returns to the sea: cetaceans, sirenians, pinnipeds",
        "Also sea otters; extinct marine sloths (_Thalassocnus_)"
      ]
    }),

    /* ------------------------------------------------------------ review */
    K.clues('giveaway', 'Key traits for identification', {
      min: 4, px: 23,
      rows: [
        { c: ['single dentary', '3 ossicles', '2 occipital condyles', 'diaphragm', 'no RBC nuclei'], a: 'Mammalia' },
        { c: ['electroreceptive snout', 'ankle spur', 'lays eggs'], a: 'Monotremata', more: true },
        { c: ['inflected angular process', 'palatal vacuities', 'scrotum in front'], a: 'Metatheria', more: true },
        { c: ['xenarthrous vertebrae', 'no enamel'], a: 'Xenarthra', more: true },
        { c: ['huge malleus', 'blind', 'sand-swimmer', 'Africa'], a: 'golden mole', more: true },
        { c: ['double-pulley astragalus'], a: 'Cetartiodactyla', more: true },
        { c: ['carnassials P⁴/M₁'], a: 'Carnivora', more: true },
        { c: ['ever-growing incisors', 'enamel in front', 'diastema'], a: 'Glires', more: true }
      ],
      notes: [
        "Two pairs of upper incisors = lagomorph"
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 1,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['kangaroo', 'echidna', 'porcupine', 'aardvark', 'tree shrew', 'armadillo', 'elephant', 'golden mole', 'mole', 'rhinoceros', 'human'].map((text) => ({ text })),
      notes: [
        "11 tips · 10 nodes",
        "Answer on the next slide"
      ]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 3, src: PRACTICE,
      steps: [{}, { hi: ['Theria'] }, { hi: ['Atlantogenata'] }, { hi: ['Boreoeutheria'] }],
      notes: [
        "Afrotheria: Afroinsectiphilia (aardvark, golden moles, tenrecs, elephant shrews) + Paenungulata (elephants, sirenians, hyraxes)"
      ]
    }),

    K.plate('practice2', 'Capstone tree', {
      min: 1,
      head: { name: 'Capstone tree', facts: 'the whole course' },
      panels: [],
      foot: ['anteater', 'kangaroo', 'chameleon', 'opossum', 'dove', 'pangolin', 'echidna', 'lizardfish', 'cobra', 'gecko', 'manatee', 'bat', 'mouse', 'crocodile', 'platypus', 'armadillo', 'great white', '_Sphenodon_', 'human', 'aardvark', 'dolphin'].map((text) => ({ text })),
      notes: [
        "21 tips · 20 nodes",
        "Labels: Xenarthra, Squamata, Eutheria, Amniota, Mammalia"
      ]
    }),

    K.tree('practice2-a', 'Capstone tree: answer', {
      min: 4, src: PRACTICE2,
      steps: [{}, { hi: ['Amniota'] }, { hi: ['Mammalia'] }, { hi: ['Eutheria'] }, { hi: ['Xenarthra'] }, { hi: ['Squamata'] }],
      notes: ['The 4 placental superorders are the solid part; order inside Afrotheria is shown for context']
    }),

    K.models('models', '3D models', { notes: [
                                    "All 3D models in the deck, live (Sketchfab; needs the network)"
                                  ] })
  ];

  window.DECK = { title: 'Mammalia', session: 50, minutes: 60, segments };
})();
