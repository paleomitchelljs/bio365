/* Lecture 3 of 5: Squamata. From lectures/outlines/L3_Squamata.md in the comparative repo.
 * On screen: clade names, anatomy, a few numbers. Everything else is in notes (S). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab · ${lic || 'CC BY 4.0'}`;
  const SHORTEN = '*red* = shortening';

  const SQUAMATA = `
Squamata
  Dibamidae | blind burrowers
  .
    Gekkota | geckos, pygopodids
    .
      Scincoidea | skinks, cordylids
      .
        Lacertoidea | lacertids, teiids, amphisbaenians
        Toxicofera
          Iguania | agamids, chameleons, iguanids
          .
            Anguimorpha | monitors, Gila monster, glass lizards
            Serpentes | snakes`;
  const sq = (hi) => ({ src: SQUAMATA, hi });

  const SNAKES = `
Serpentes
  Scolecophidia | blind snakes
  .
    boas & pythons
    .
      Viperidae | vipers
      .
        Elapidae | cobras, coral snakes
        Colubridae | racers, garter snakes`;
  const sn = (hi) => ({ src: SNAKES, hi });

  const PRACTICE = `
Squamata
  gecko
  .
    skink
    .
      Lacertoidea
        .
          tegu
          whiptail
        amphisbaenian
      Toxicofera
        monitor lizard
        Serpentes
          Viperidae
            rattlesnake
            cottonmouth
          .
            Elapidae
              cobra
              coral snake
            racer`;

  const segments = [
    K.cover('Squamata', {
      sub: 'lizards · amphisbaenians · snakes',
      pic: 'img/ph_Gekko.jpg', cap: '_Gekko gecko_, the tokay · Xavier Rufray · iNaturalist · CC BY-NC',
      notes: [
        "_squama_, scale",
        "Outgroup: _Sphenodon_ (Lepidosauria); squamate novelties relative to it: hemipenes, lost lower temporal bar, streptostyly",
        "Evolutionary lability",
        [
          "Limbs reduced or lost dozens of times",
          "Viviparity ~115 origins",
          "Parthenogenesis in several lineages"
        ]
      ]
    }),

    K.plate('hook', 'Pod Mrčaru', {
      min: 2,
      head: { name: 'Pod Mrčaru', facts: '_Podarcis siculus_' },
      panels: [I('ph_Podarcis.jpg', '_Podarcis siculus_ · Jakob Fahr · iNaturalist · CC BY-NC', { label: 'Italian wall lizard' })],
      foot: [{ text: '1971: 5 pairs moved' }, { text: '~36 years later', at: 1 }, { text: 'eats plants: bigger heads, harder bites', at: 2 }, { text: 'new valves in the gut', at: 3 }],
      notes: [
        "_Podarcis siculus_, Pod Mrčaru (Adriatic): 5 pairs introduced in 1971 (Herrel et al. 2008, _PNAS_)",
        "~36 years later: diet shifted to plants",
        [
          "Larger heads, higher bite force",
          "Cecal valves: new gut structure for fermentation, unknown elsewhere in the genus"
        ]
      ]
    }),

    K.path('where', 'Where we are', {
      min: 1, root: 'Vertebrata', to: 'Squamata',
      steps: [{}, { hi: ['Diapsida'] }, { hi: ['Lepidosauria'] }, { hi: ['Squamata'] }],
      notes: [
        "~11,000–12,000 species (≈ birds); ~4,000 snakes (Reptile Database)",
        "Squamata + _Sphenodon_ = Lepidosauria"
      ]
    }),

    K.plate('synapo', 'What a squamate is', {
      min: 3,
      head: { name: 'Squamata', facts: 'synapomorphies' },
      panels: [M('0edb130cfd234b0f9ac60a7380341e70', SF('Skull of Varanus beccarii (Black tree monitor)', 'GigaScience'), { label: 'monitor skull: no lower bar', short: 'Monitor skull', aspect: 16 / 10 })],
      foot: [
        { text: 'hemipenes' }, { text: 'no lower temporal bar', at: 1 }, { text: 'quadrate swings (streptostyly)', at: 1 },
        { text: '1 occipital condyle', at: 2 }, { text: 'skin shed whole', at: 3 }, { text: 'vomeronasal organ', at: 3 }
      ],
      notes: [
        "Hemipenes: paired, everted from the tail base",
        "Lower temporal bar lost → streptostyly: quadrate pivots at its dorsal end",
        "Single occipital condyle (all amniotes except mammals; lissamphibians two)",
        "Skin shed as a unit or in large flakes; β-keratin scales, no follicle (Chang et al. 2009)",
        "Vomeronasal (Jacobson's) organ opening on the palate",
        "3D model: _Varanus beccarii_ skull (GigaScience)"
      ]
    }),

    K.plate('lizsal', 'Salamander or lizard?', {
      min: 2,
      head: { name: 'Salamander or lizard?' },
      panels: [I('q11_lizsal.jpg', '')],
      foot: [{ text: 'scales, or bare wet skin?', at: 1 }, { text: 'claws?', at: 2 }, { text: 'ear hole?', at: 3 }, { text: 'four fingers or five?', at: 3 }],
      side: true,
      notes: [
        "Lizards: keratinized scales, claws, external ear opening, five fingers",
        "Salamanders: bare glandular skin, no claws, no ear opening, four fingers",
        "Photos (unconfirmed IDs)",
        [
          "Salamanders: A, C (_Aneides aeneus_), D (_Taricha rivularis_), F (red eft, _Notophthalmus_), G, I (plethodontid)",
          "Lizards: B (cordylid), E and H (agamas), J (iguanian)"
        ],
        "Photo sources not recorded (credits on panels: Gary Nafis; Pierson Hill)"
      ]
    }),

    K.tree('tree', 'Squamata', {
      min: 4, src: SQUAMATA, subs: true,
      steps: [{}, { hi: ['Gekkota'] }, { hi: ['Toxicofera'] }, { hi: ['Serpentes'] }],
      notes: [
        "From the 365 phylogeny §13",
        "Toxicofera (\"venom-bearers\") = Iguania + Anguimorpha + Serpentes",
        [
          "Single origin of venom: hypothesis; many iguanian \"venom\" genes are ordinary salivary or body proteins (Hargreaves et al. 2014)"
        ],
        "Venom established in: front-fanged snakes (vipers, elapids), helodermatids; probably varanids (anticoagulant secretions)"
      ]
    }),

    K.grid('morph-mol', 'Morphology vs. molecules', {
      min: 3, reveal: 'col',
      head: ['', 'morphology', 'molecules'],
      rows: [['Iguania', 'sister to all other squamates', 'inside Toxicofera'], ['snakes', 'with burrowing lizards', 'with anguimorphs']],
      notes: [
        "Morphological trees: limbless burrowers (dibamids, amphisbaenians, snakes) grouped together; Iguania sister to all other squamates",
        "Molecular trees: Dibamidae sister to the rest; Iguania nested in Toxicofera",
        "Cause: convergence from limb loss and burrowing"
      ]
    }),

    K.part('p-tour', 'Groups'),

    K.plate('dibamid', 'Dibamidae', {
      min: 1, mini: sq('Dibamidae'),
      head: { name: 'Dibamidae', facts: 'blind lizards' },
      panels: [I('ph_Dibamus.jpg', '_Dibamus novaeguineae_ · Colin Trainor · iNaturalist · CC BY-NC')],
      foot: [{ text: 'limbless burrowers' }, { text: 'hind-limb flaps (males)' }, { text: 'fused skull' }],
      notes: [
        "Dibamidae: sister to all other squamates",
        "~20 species, 2 genera; SE Asia, Mexico",
        "Limbless burrowers; males with hind-limb flaps; fused skull"
      ]
    }),

    K.plate('gekkota', 'Gekkota', {
      min: 3, mini: sq('Gekkota'),
      head: { name: 'Gekkota', facts: 'geckos · pygopodids' },
      panels: [
        I('ph_Gekko-toes.jpg', '_Gekko gecko_ · Sumedha Sharma · iNaturalist · CC BY-NC', { label: 'toe pads' }),
        M('b5d1c3597c904b4aac43356118aa5a7a', '_Gekko gecko_ UF 14993 · Blackburn Lab · Sketchfab', { label: 'tokay skeleton', short: 'Tokay skeleton', at: 2, aspect: 16 / 10 }),
        I('Gecko_appendicular_Fig1.jpg', '_Gekko gecko_ vs. _Eublepharis_ limb muscles', { at: 3 }),
        I('ph_Lialis.jpg', '_Lialis burtonis_ · dhfischer · iNaturalist · CC BY', { label: 'pygopodid: _Lialis_', at: 4 })
      ],
      foot: [{ text: 'toe pads of setae' }, { text: 'spectacle over the eye', at: 1 }, { text: 'tail breaks at fracture planes', at: 2 }, { text: 'pygopodids: legless geckos', at: 4 }],
      notes: [
        "~1,500+ species",
        "Toe pads: lamellae with setae (β-keratin) branching into hundreds of spatulae; van der Waals adhesion",
        "Most lack movable eyelids: fused spectacle, cleaned by the tongue; eublepharids keep eyelids",
        "Vocal (\"gecko\": onomatopoeic)",
        "Skull: incomplete postorbital bar; cup-shaped quadrate",
        "Tail autotomy at fracture planes in caudal vertebrae; regrown tail supported by a cartilage rod",
        "Pygopodids: limbless geckos (Australia); hinged teeth for skink osteoderms",
        "Climbing vs. ground-dwelling geckos: limb muscle mass, fiber length and moment arms differ (paper in r_papers/new/, unsummarized)"
      ]
    }),

    K.plate('scincoid', 'Scincoidea', {
      min: 2, mini: sq('Scincoidea'),
      head: { name: 'Scincoidea', facts: 'skinks · cordylids' },
      panels: [I('ph_Tiliqua.jpg', '_Tiliqua scincoides_ · herphendrie · iNaturalist · CC BY-NC', { label: 'blue-tongued skink' })],
      foot: [{ text: 'osteoderms' }, { text: 'limb reduction ~25+ times', at: 1 }, { text: '_Mabuya_ placenta', at: 2 }],
      notes: [
        "Scincoidea: skinks + relatives; >2,000 species",
        "Osteoderms under the scales",
        "Limb reduction: ≥25 independent reductions within Scincidae; _Lerista_ ~10 (Skinner et al. 2008)",
        [
          "440: \"100+ times within skinks\": overstated"
        ],
        "_Mabuya_ and relatives: complex placentas, nutrient transfer comparable to therians"
      ]
    }),

    K.plate('amphisbaenia', 'Amphisbaenia', {
      min: 2, mini: sq('Lacertoidea'),
      head: { name: 'Amphisbaenia', facts: 'inside Lacertoidea' },
      panels: [
        I('ph_Amphisbaena.jpg', '_Leposternon octostegum_ · Rafael M R Serra · iNaturalist · CC BY', { label: '_Leposternon_' }),
        M('b7df924264a740c2a02ab264169906ee', '"Rhineura Skull Anatomy" · Blackburn Lab · Sketchfab', { label: '_Rhineura_ skull, bones colored', short: '_Rhineura_ skull', aspect: 16 / 10 }),
        I('ph_Bipes.jpg', '_Bipes biporus_ · Bill Levine · iNaturalist · CC BY', { label: '_Bipes_', at: 1 })
      ],
      foot: [{ text: '1 median premaxillary tooth' }, { text: '_Bipes_: forelimbs only', at: 1 }, { text: '*right* lung reduced', at: 2 }, { text: 'body in rings (annuli)', at: 3 }],
      notes: [
        "~180 species; nested within Lacertoidea",
        "Rigid, shovel- or keel-shaped skulls; one median premaxillary tooth",
        "Right lung reduced (snakes: left lung reduced)",
        "Scales in rings (annuli); skin moves as a loose sleeve in concertina burrowing",
        "_Bipes_: forelimbs only; vestigial pelvic girdle",
        "3D model: _Rhineura floridana_ (Florida worm lizard), the only US amphisbaenian"
      ]
    }),

    K.plate('lacertoid', 'Lacertoidea', {
      min: 2, mini: sq('Lacertoidea'),
      head: { name: 'Lacertoidea', facts: 'tegus · whiptails · lacertids' },
      panels: [
        I('ph_Salvator.jpg', '_Salvator merianae_ · Donald Davesne · iNaturalist · CC BY', { label: 'tegu' }),
        M('bf934236fe9e4670bae99c80b35f0eda', SF('Skull of Salvator rufescens (red tegu)', 'GigaScience'), { label: 'tegu skull', short: 'Tegu skull', aspect: 16 / 10 }),
        I('ph_Aspidoscelis.jpg', '_Aspidoscelis tigris_ · Jack Wickel · iNaturalist · CC BY-NC', { label: 'whiptail', at: 1 })
      ],
      foot: [{ text: 'tegu: seasonal endothermy' }, { text: 'whiptails: parthenogenesis', at: 1 }, { text: '_Dracaena_: crushing teeth', at: 2 }],
      notes: [
        "Lacertoidea: ~700 species + amphisbaenians; lacertids, teiids (tegus, whiptails), gymnophthalmids",
        "_Salvator merianae_ (tegu): seasonal endothermy, up to ~10 °C above ambient at night in the breeding season (Tattersall et al. 2016, _Sci. Adv._)",
        "_Aspidoscelis_ (whiptails): all-female hybrid species; obligate parthenogenesis",
        "_Dracaena_ (caiman lizard): molariform crushing teeth; snail eater"
      ]
    }),

    K.plate('iguania', 'Iguania', {
      min: 3, mini: sq('Iguania'),
      head: { name: 'Iguania', facts: 'visual hunters' },
      rows: 1,
      panels: [
        I('ph_Draco.jpg', '_Draco guentheri_ · kevinpearce · iNaturalist · CC BY-NC', { label: '_Draco_: rib patagium' }),
        I('ph_Anolis.jpg', '_Anolis carolinensis_ · Elaine White · iNaturalist · CC BY-NC', { label: '_Anolis_: dewlap', at: 1 }),
        M('9a711c7e59d14f08a7ac60bea4894084', '"Veiled Chameleon Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'chameleon skull', short: 'Chameleon skull', at: 2, aspect: 16 / 10 })
      ],
      foot: [{ text: 'dewlap on the hyoid', at: 1 }, { text: '_Anolis_ ecomorphs', at: 1 }, { text: 'agamids: acrodont teeth', at: 3 }],
      notes: [
        "Iguanidae (>500 sp.), Agamidae (~300 sp.), Chamaeleonidae (~200 sp.)",
        "Dewlap and frill: skin folds supported by the hyoid apparatus",
        "_Phrynosoma_ (horned lizards) and _Moloch_ (thorny devil): convergent desert ant specialists",
        "_Anolis_ ecomorphs: replicated on each Greater Antillean island",
        "Agamids and chameleons: acrodont teeth (convergent with _Sphenodon_)"
      ]
    }),

    K.plate('anguimorph', 'Anguimorpha', {
      min: 2.5, mini: sq('Anguimorpha'),
      head: { name: 'Anguimorpha', facts: 'chemical hunters' },
      panels: [
        I('ph_Varanus-komodoensis.jpg', '_Varanus komodoensis_ · Luke Foster · iNaturalist · CC BY-NC', { label: 'Komodo dragon' }),
        M('c6602993155a45858c310ef57b2bda80', SF('Varanus Komodoensis UF28219', 'Blackburn Lab'), { label: 'skull', short: 'Komodo dragon skull', aspect: 16 / 10 })
      ],
      foot: [{ text: 'forked tongue' }, { text: 'vomeronasal organ' }, { text: 'stereo smell', at: 1 }],
      notes: [
        "Anguimorpha: monitors (Varanidae), Gila monster and beaded lizards (Helodermatidae), glass lizards and alligator lizards (Anguidae)",
        "Long forked tongue delivers chemicals to the vomeronasal organ",
        "Each tine samples one side: trail direction (Schwenk 1994)",
        [
          "440: \"orders of magnitude more sensitive than mammals\": unsupported"
        ],
        "Glass lizards: limbless; tail autotomy"
      ]
    }),

    /* ------------------------------------------------------------ skull */
    K.part('p-skull', 'Skull and jaw muscles'),

    K.plate('postorbital', 'Postorbital bar', {
      min: 4,
      head: { name: 'Tegu vs. monitor' },
      panels: [
        I('Dutel2021_Fig1_tegu-vs-monitor-skull.jpg', 'Dutel et al. 2021', { label: 'bar vs. ligament' }),
        I('Dutel2021_Fig3_postorbital-bar-strain.jpg', 'Dutel et al. 2021', { at: 2 })
      ],
      foot: [{ text: 'same bite force', at: 1 }, { text: 'pterygoid takes the most strain', at: 2 }, { text: 'frontals brace the snout instead', at: 3 }],
      notes: [
        "Dutel et al. 2021: tegu (postorbital bar) vs. Nile monitor (ligament instead)",
        "Same bite force at the same head size; similar strain regime",
        "Pterygoid: most strained bone in both",
        "Tegu, bar removed: >50% higher strain in the frontal–parietal region",
        "Monitor: frontal subolfactory processes (tube under the brain) brace the snout"
      ]
    }),

    K.plate('adductors', 'Snake jaw muscles', {
      min: 3,
      head: { name: 'Lizard muscles, reorganized' },
      panels: [I('Johnston2014_Fig2_lizard-vs-python-adductors.jpg', '_Ctenosaura_ vs. _Python_ · Johnston 2014')],
      foot: [{ text: 'same adductors, rearranged', m: 'a1' }, { text: 'lose the bone, lose its muscle', m: 'a1', at: 1 }, { text: 'closes', m: 'a1', at: 2 }, { text: 'opens', m: 'a2', at: 2 }],
      side: true,
      notes: [
        "Johnston 2014: squamate jaw adductor homologies",
        "All jaw closers: arch-1 adductor block (CN V3)",
        "Snake rostral superficial muscle over the venom gland = lizard levator anguli oris",
        "Loss of the adductor mandibulae externus profundus (MAMEP) tracks loss of the postorbital bone",
        "Depressor mandibulae: arch 2, CN VII"
      ]
    }),

    K.plate('uromastyx', '_Uromastyx_', {
      tier: 2, min: 2,
      head: { name: '_Uromastyx_' },
      panels: [
        I('ph_Uromastyx.jpg', '_Uromastyx dispar_ · Rodrigo Bustos Gil · iNaturalist · CC BY-NC', { label: 'spiny-tailed lizard' }),
        I('HerrelDeVree2009_Fig1_Uromastyx-jaw-muscles.jpg', 'Herrel & De Vree 2009')
      ],
      foot: [{ text: 'pterygoideus: a huge closer', m: 'a1' }, { text: 'bite ~59 N', at: 1 }, { text: 'order: tongue, opener, closer', at: 2 }],
      side: true,
      notes: [
        "Herrel & De Vree 2009: _Uromastyx_ (spiny-tailed lizard), herbivorous agamid",
        "Hypertrophied pterygoideus; bite force ~59 N",
        "EMG of intraoral transport: slow open I/II → fast open → close",
        [
          "Hyoid and tongue protractors first, then depressor mandibulae, then adductors"
        ]
      ]
    }),

    /* ------------------------------------------------------------ tongues */
    K.plate('chameleon', 'Chameleon tongue', {
      min: 4,
      head: { name: 'Projectile tongue' },
      panels: [
        I('ph_Chamaeleo.jpg', '_Chamaeleo calyptratus_ · Bobby Bok · iNaturalist · CC BY-NC', { label: 'veiled chameleon' }),
        I('D07_chameleon_tongue.gif', 'Schematic after Herrel et al. 2001'),
        I('Herrel2001_Fig1_chameleon-hyolingual.jpg', 'Herrel et al. 2001', { at: 1 })
      ],
      foot: [{ text: 'rides a spike of the hyoid', at: 1 }, { text: 'accelerator: squeezes it off', m: 'hb', at: 2 }, { text: 'collagen spring', at: 2 }, { text: 'hyoglossus: reels it back', m: 'hb', at: 3 }],
      legend: SHORTEN,
      notes: [
        "Herrel et al. 2001",
        "Tongue slides over the entoglossal process of the hyoid",
        "Accelerator muscle: ring around the entoglossal process; 100% fast oxidative-glycolytic fibers",
        [
          "Crossed-helical collagen sheath: stores elastic energy; limits elongation"
        ],
        "Elastin-rich layer on the entoglossal process: recoil",
        "Hyoglossus: retracts the tongue",
        "Accelerator and hyoglossus: hypobranchial muscles (CN XII)",
        "Tongue pad: surface less adhesive than agamid and iguanid pads; very viscous mucus; grasping",
        "Convergent elastic-recoil projection: bolitoglossine salamanders (subarcualis rectus, CN IX)"
      ]
    }),

    K.plate('chameleon2', 'Chameleon tongue muscles', {
      tier: 2, min: 1.5,
      head: { name: 'Tongue muscles' },
      panels: [
        I('Herrel2001_Fig2_chameleon-tongue-muscles.jpg', 'Herrel et al. 2001'),
        M('b91eed53c39a4b348049d87f5665ee18', '"Tongue muscles of adult female veiled chameleon" · The Leavey Lab · Sketchfab', { label: 'the same muscles in 3D', short: 'Chameleon tongue muscles', aspect: 1 })
      ],
      side: true, foot: [{ text: 'accelerator', m: 'hb' }, { text: 'hyoglossus', m: 'hb' }],
      notes: [
        "Herrel et al. 2001: accelerator and hyoglossus in section"
      ]
    }),

    /* ------------------------------------------------------------ limbs */
    K.part('p-limbs', 'Limbs'),

    K.plate('cham-limbs', 'Chameleon feet', {
      min: 3,
      head: { name: 'Zygodactyl feet' },
      panels: [
        I('Molnar2017_Fig1_chameleon-forelimb-skeleton.jpg', 'Molnar et al. 2017'),
        I('Molnar2017_Fig3_chameleon-hindlimb-skeleton.jpg', 'Molnar et al. 2017', { at: 1 })
      ],
      foot: [{ text: 'bones remodelled', at: 1 }, { text: 'muscle list ~unchanged', m: 'limb', at: 2 }, { text: 'one small hand muscle lost', m: 'limb', at: 3 }],
      notes: [
        "Molnar et al. 2017",
        "Digits fused into two opposed bundles (zygodactyly)",
        "Muscle list nearly unchanged; one intermetacarpalis lost across the cleft (3 instead of 4)",
        "Superficial short flexors re-oriented as bundle adductors (\"adductor digiti tertii/quarti\", named 1870)",
        "Skeleton remodelled; musculature conserved"
      ]
    }),

    K.plate('varanid', 'Big monitors', {
      min: 3,
      head: { name: 'Staying sprawled' },
      panels: [
        I('DickClemente2016_Fig2_varanid-hindlimb-muscles.jpg', 'Dick & Clemente 2016'),
        I('D09_sprawl_to_erect.gif', 'Schematic', { at: 2 })
      ],
      foot: [{ text: '~5,000× mass range, still sprawled' }, { text: 'big ones: disproportionately more muscle', m: 'limb', at: 1 }],
      notes: [
        "Dick & Clemente 2016: varanids",
        "~5,000-fold mass range; no shift to upright posture (unlike mammals and birds)",
        "Positive allometry in femoral adductors, knee flexors, ankle plantarflexors: mass, pennation, PCSA",
        "Climbing species more sprawled than ground species",
        "Diagram: ground-reaction-force moment arm, sprawling vs. erect"
      ]
    }),

    K.plate('komodo', 'Komodo forelimb', {
      min: 2.5,
      head: { name: '_Varanus komodoensis_' },
      panels: [
        I('Kepa2023_Fig1_Komodo-forelimb-xray.jpg', 'Kepa et al. 2023'),
        I('Kepa2023_Fig4_Komodo-forelimb-muscles.jpg', 'Kepa et al. 2023', { at: 1 })
      ],
      foot: [{ text: 'girdle hung by muscle only', m: 'limb' }, { text: 'triceps: 3 heads', m: 'limb', at: 1 }, { text: 'a kneecap at the elbow', at: 2 }],
      notes: [
        "Kepa et al. 2023: _Varanus komodoensis_ forelimb",
        "Scapula–coracoid: cartilaginous synchondrosis",
        "Girdle attached to the trunk by muscle only (synsarcosis)",
        "Triceps: 3 heads",
        "\"Ulnar patella\": elastic-cartilage sesamoid at the elbow",
        "Very wide limb-bone diaphyses"
      ]
    }),

    K.plate('shoulder', 'Shoulder', {
      min: 3,
      head: { name: 'Tegu and opossum' },
      panels: [
        I('FahnLai2020_Fig2_tegu-vs-opossum-shoulder.jpg', 'Fahn-Lai, Biewener & Pierce 2020'),
        I('F2_lizard_forelimb.gif', '_Varanus prasinus_ · UF Herp 71411 · oVert · MorphoSource 000600648', { at: 2 })
      ],
      foot: [{ text: '13 of 18 shoulder muscles match the opossum', m: 'limb', at: 1 }],
      legend: SHORTEN,
      notes: [
        "Fahn-Lai, Biewener & Pierce 2020: tegu vs. opossum",
        "13 of 18 shoulder muscles homologous (~320 Myr divergence)",
        "Pennation and PCSA conserved; mass and fiber length differ"
      ]
    }),

    K.plate('plexus', 'Brachial plexus', {
      tier: 2, min: 1,
      head: { name: 'Brachial plexus' },
      panels: [I('Navarro2023_Fig1_Liolaemus-brachial-plexus.jpg', '_Liolaemus_ · Navarro et al. 2023')],
      foot: [{ text: 'limb nerves: spinal nerves ~6–10' }],
      side: true,
      notes: [
        "Navarro et al. 2023; Arantes et al. 2017",
        "Lizard brachial plexus: spinal nerves ~6–10 (numbering conventions vary)",
        "Crocodylians: 7–11"
      ]
    }),

    /* ------------------------------------------------------------ snakes */
    K.part('p-snakes', 'The snake kit'),

    K.tree('snake-tree', 'Serpentes', {
      min: 1.5, src: SNAKES, subs: true,
      steps: [{}, { hi: ['Viperidae'] }, { hi: ['Elapidae', 'Colubridae'] }],
      notes: [
        "Scolecophidia (blind snakes): sister to all other snakes",
        "Alethinophidia: boas and pythons; Viperidae; Elapidae + Colubridae",
        "Molecular trees: Elapidae sister to Colubridae; vipers outside both"
      ]
    }),

    K.plate('ratchet', 'Skull ratchet', {
      min: 3, mini: sn('Serpentes'),
      head: { name: 'Swallowing by ratchet' },
      panels: [
        I('D06_snake_pterygoid_walk.gif', 'Schematic'),
        M('10e2cf546ee143a0b640efe07ef53690', SF('Skull of Python regius (ball python)', 'GigaScience'), { label: 'ball python skull', short: 'Ball python skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'jaw halves unjoined at the chin', at: 1 }, { text: 'quadrate swings', at: 1 }, { text: 'left, right, left: "pterygoid walk"', at: 2 }],
      notes: [
        "No mandibular symphysis: elastic ligament only",
        "Streptostylic quadrate",
        "Pterygoid walk: palatine–pterygoid bars advance alternately left and right; recurved teeth ratchet prey inward",
        [
          "440 notes: \"maxillary walk\"; the palatopterygoid bar is the main mover"
        ]
      ]
    }),

    K.plate('trunk', 'Snake trunk', {
      min: 2.5, mini: sn('Serpentes'),
      head: { name: 'Trunk' },
      panels: [M('6342f92f01da4848ab3a5e227a74942a', SF('Striped Snake CT scan', 'ffish.asia / floraZia.com', 'CC BY-NC-SA 4.0'), { label: '_Elaphe quadrivirgata_', short: 'Snake skeleton', aspect: 16 / 9 })],
      foot: [{ text: '200–400+ vertebrae' }, { text: 'extra vertebral joints (zygosphenes)', at: 1 }, { text: 'one long thorax (_Hox_)', at: 2 }, { text: '*left* lung reduced', at: 3 }, { text: 'boas: hind-limb spurs', at: 4 }],
      notes: [
        "200–400+ precloacal vertebrae",
        "Zygosphene–zygantrum: extra articulation; resists torsion",
        "_Hox_ expression extended: trunk patterned as thorax (Cohn & Tickle 1999)",
        "Left lung reduced or absent",
        "Boas and pythons: pelvic vestige and femur; cloacal spurs, used by males in courtship",
        [
          "440 notes: \"no external hind limbs\": incorrect for boids and pythonids"
        ]
      ]
    }),

    K.grid('pits', 'Three heat sensors', {
      min: 3, reveal: 'row',
      head: ['', 'who', 'where'],
      rows: [
        ['labial pits', 'boas, pythons', 'between labial scales'],
        ['loreal pit', 'pit vipers', 'eye to nostril'],
        ['supranasal sac', '_Bitis_', 'supranasal–nasal scales']
      ],
      notes: [
        "Three infrared organs, independently evolved (York, Silver & Smith 1998)",
        [
          "Loreal pit (pit vipers): membrane suspended over an air space",
          "Labial pits (boas, pythons)",
          "Supranasal sac (_Bitis_)"
        ],
        "All innervated by CN V"
      ]
    }),

    K.plate('bitis', 'Supranasal sac', {
      min: 2,
      head: { name: '_Bitis_ supranasal sac' },
      panels: [
        I('ph_Bitis.jpg', '_Bitis gabonica_ · Heinrich Human · iNaturalist · CC BY-NC', { label: 'Gaboon viper' }),
        I('York1998_Fig1_Bitis-supranasal-sac.jpg', 'York, Silver & Smith 1998')
      ],
      foot: [{ text: 'heat sense on nerve V' }, { text: 'sensor: TRPA1', at: 1 }],
      side: true,
      notes: [
        "_Bitis_ (puff adders): supranasal sac, V1",
        "Nerve endings penetrate the basement membrane",
        "Detector: TRPA1 (\"wasabi receptor\"), tuned to heat (Gracheva et al. 2010)",
        "Infrared image: low resolution; overlaid on the visual map in the optic tectum"
      ]
    }),

    K.plate('fangs', 'Fangs', {
      min: 3, mini: sn('Viperidae'),
      head: { name: 'Fangs' },
      panels: [
        I('ph_Crotalus.jpg', '_Crotalus atrox_ · el_gallo · iNaturalist · CC BY-NC', { label: 'western diamondback' }),
        I('D05_viper_fang_erection.gif', 'Schematic'),
        M('44184573b60c483fbae54b6e4db56d10', '"Mexican Small Headed Rattlesnake Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'rattlesnake skull, bones colored', short: 'Rattlesnake skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'maxilla rotates the fang forward' }, { text: 'hollow, hinged fangs (solenoglyph)', at: 1 }],
      notes: [
        "Solenoglyph (vipers): hollow fangs on a short maxilla that rotates the fang forward",
        "Venom glands: modified oral glands",
        "Front-fanged snakes: jaw adductors compress the venom gland"
      ]
    }),

    K.grid('fang-t', 'Fang types', {
      min: 2, reveal: 'row',
      head: ['', 'fang', 'who'],
      rows: [
        ['opisthoglyphous', 'rear, grooved', 'many "colubrids"'],
        ['proteroglyphous', 'front, fixed, hollow', 'elapids'],
        ['solenoglyphous', 'front, hinged', 'vipers'],
        ['none', '', 'boas · pythons']
      ],
      notes: [
        "Aglyph: no fangs (boas, pythons, many colubrids)",
        "Opisthoglyph: grooved rear fangs (some colubrids)",
        "Proteroglyph: fixed hollow front fangs (elapids)",
        "Solenoglyph: hinged hollow front fangs (vipers)",
        "440 table: boas and pythons as \"rear fang, mild venom\": incorrect"
      ]
    }),

    K.plate('scoleco', 'Blind snakes', {
      tier: 2, min: 1, mini: sn('Scolecophidia'),
      head: { name: 'Scolecophidia', facts: 'blind snakes' },
      panels: [I('ph_Indotyphlops.jpg', '_Indotyphlops braminus_ · Mudassar Basri · iNaturalist · CC BY-NC', { label: 'Brahminy blind snake' })],
      foot: [{ text: 'glows under UV' }, { text: 'live in barn owl nests', at: 1 }],
      notes: [
        "Scolecophidia: ~400+ species; burrowing; reduced eyes",
        "Fluoresce under UV",
        "Eastern screech owls carry live blind snakes to nests; snakes eat nest parasites (Gehlbach & Baldridge 1987; single study)"
      ]
    }),

    /* ------------------------------------------------------------ reproduction */
    K.plate('repro', 'Reproduction', {
      min: 4,
      head: { name: 'Reproduction', facts: 'lability' },
      panels: [
        I('ph_Aspidoscelis.jpg', '_Aspidoscelis tigris_ · Jack Wickel · iNaturalist · CC BY-NC', { label: 'whiptail' }),
        I('GriffithWagner2017_Fig2_viviparity-origins.jpg', 'Griffith & Wagner 2017', { at: 1 })
      ],
      foot: [{ text: 'hemipenes' }, { text: '~115 origins of viviparity', at: 1 }, { text: 'parthenogenesis: not clones', at: 2 }],
      notes: [
        "Hemipenes: paired, one used per copulation; spines and calyces; species-specific (taxonomic character)",
        "Viviparity: ~115 origins in squamates, of ~137+ across vertebrates; some reversals proposed",
        "Parthenogenesis",
        [
          "Obligate: whiptails, some geckos (hybrid origin)",
          "Facultative: Komodo dragons, boas, pythons",
          "Meiosis retained: offspring not clones"
        ]
      ]
    }),

    /* ------------------------------------------------------------ review */
    K.clues('giveaway', 'Key traits for identification', {
      min: 4, px: 23,
      rows: [
        { c: ['diapsid', 'no lower temporal bar', 'streptostylic quadrate', 'hemipenes'], a: 'Squamata' },
        { c: ['toe pads', 'no eyelids', 'fracture planes'], a: 'Gekkota', more: true },
        { c: ['ringed body', '1 median premaxillary tooth', '*right* lung reduced'], a: 'Amphisbaenia', more: true },
        { c: ['zygodactyl feet', 'entoglossal process', 'independent eyes'], a: 'Chamaeleonidae', more: true },
        { c: ['forked tongue', 'ligament, not postorbital bar'], a: 'Varanidae', more: true },
        { c: ['no symphysis', 'zygosphenes', '*left* lung reduced'], a: 'Serpentes', more: true },
        { c: ['hinged front fang', 'loreal pit'], a: 'Crotalinae', more: true }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 1,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['gecko', 'tegu', 'monitor lizard', 'cobra', 'coral snake', 'rattlesnake', 'cottonmouth', 'racer', 'skink', 'amphisbaenian', 'whiptail'].map((text) => ({ text })),
      notes: [
        "11 tips · 10 nodes",
        "Answer on the next slide"
      ]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 3, src: PRACTICE,
      steps: [{}, { hi: ['Lacertoidea'] }, { hi: ['Toxicofera'] }, { hi: ['Elapidae'] }],
      notes: [
        "Elapids (cobra, coral snake) sister to colubrids (racer); vipers (rattlesnake, cottonmouth) outside them",
        "Follows the course tree (the outline sketch placed the racer with the vipers)"
      ]
    }),

    K.models('models', '3D models', { notes: [
                                    "All 3D models in the deck, live (Sketchfab; needs the network)"
                                  ] }),

    K.practiceTips({ lines: ['Snakes and amphisbaenians sit *inside* lizards'] })
  ];

  window.DECK = { title: 'Squamata', session: 50, minutes: 68, segments };
})();
