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

    K.plate('lizsal', 'Salamander or lizard?', {
      min: 2,
      head: { name: 'Salamander or lizard?' },
      panels: [I('q11_lizsal.jpg', '')],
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

    K.path('where', 'Where we are', {
      min: 1, root: 'Vertebrata', to: 'Squamata',
      steps: [{}, { hi: ['Diapsida'] }, { hi: ['Lepidosauria'] }, { hi: ['Squamata'] }],
      notes: [
        "~11,000–12,000 species (≈ birds); ~4,000 snakes (Reptile Database)",
        "Squamata + _Sphenodon_ = Lepidosauria"
      ]
    }),

    K.plate('synapo', 'Squamate synapomorphies', {
      min: 3,
      head: { name: 'Squamata', facts: 'synapomorphies' },
      panels: [
        M('0edb130cfd234b0f9ac60a7380341e70', SF('Skull of Varanus beccarii (Black tree monitor)', 'GigaScience'), { label: 'monitor skull: no lower bar', short: 'Monitor skull', aspect: 16 / 10 }),
        I('fig_vomeronasal.jpg', 'Fred the Oyster · Wikimedia Commons · CC BY-SA 4.0', { label: 'vomeronasal (Jacobson\'s) organ', at: 3 }),
        I('ph_Zootoca-hemipenes.jpg', '_Zootoca vivipara_ · Charles J. Sharp · Wikimedia Commons · CC BY-SA 4.0', { label: 'common lizard, hemipenes everted', at: 4 })
      ],
      foot: [
        { text: 'No lower temporal bar' }, { text: 'Streptostylic quadrate' },
        { text: 'Epidermis shed in one piece or large flakes', at: 2 },
        { text: 'Vomeronasal organ', at: 3 }, { text: 'Paired hemipenes', at: 4 }
      ],
      notes: [
        "Lower temporal bar lost → streptostyly: quadrate pivots at its dorsal end",
        "Skin shed as a unit or in large flakes; β-keratin scales, no follicle (Chang et al. 2009)",
        "Vomeronasal (Jacobson's) organ opening on the palate; the tongue carries chemicals to it",
        "Hemipenes: paired, everted from the tail base",
        "3D model: _Varanus beccarii_ skull (GigaScience)",
        "Diagram: snake head, vomeronasal organ and its nerve (Fred the Oyster, Wikimedia Commons, CC BY-SA 4.0)",
        "Photo: _Zootoca vivipara_ male, hemipenes everted; Otmoor, Oxfordshire (Charles J. Sharp, Wikimedia Commons, CC BY-SA 4.0)"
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
        "Molecular trees: Dibamidae sister to all other squamates; Iguania nested in Toxicofera (morphological trees put Iguania sister to all others and group the limbless burrowers, a convergence)",
        "Venom established in: front-fanged snakes (vipers, elapids), helodermatids; probably varanids (anticoagulant secretions)"
      ]
    }),

    K.part('p-tour', 'Groups'),

    K.plate('dibamid', 'Dibamidae', {
      min: 1, mini: sq('Dibamidae'),
      head: { name: 'Dibamidae', facts: 'blind lizards' },
      panels: [
        I('ph_Dibamus.jpg', '_Dibamus novaeguineae_ · Colin Trainor · iNaturalist · CC BY-NC'),
        I('dm_Dibamus-skull.webp', '_Dibamus novaeguineae_ skull, CT · The Deep Scaly Project · DigiMorph (UTCT)', { label: 'skull', up: 2 })
      ],
      foot: [{ text: 'Limbless; smooth cycloid scales' }, { text: 'Males: vestigial hind-limb flaps' }, { text: 'Consolidated skull; eyes beneath the skin' }],
      notes: [
        "Dibamidae: sister to all other squamates",
        "~20 species, 2 genera (_Dibamus_ SE Asia; _Anelytropsis_ Mexico)",
        "Limbless burrowers; males with hind-limb flaps; fused skull; eyes under the skin",
        "Skull: CT of _Dibamus novaeguineae_ (CAS specimen, Negros, Philippines), The Deep Scaly Project 2017, DigiMorph; animation from the DigiMorph roll movie"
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
      foot: [{ text: 'Many: adhesive toe pads with setae' }, { text: 'Most: no movable eyelids; spectacle over the eye', at: 1 }, { text: 'Caudal autotomy at fracture planes', at: 2 }, { text: 'Pygopodids: no forelimbs; hind limbs reduced to flaps', at: 4 }],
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
      foot: [{ text: 'Osteoderms: dermal bone under the scales' }, { text: 'Skinks: smooth, overlapping cycloid scales', at: 1 }, { text: 'Skinks: limbs reduced or lost 25+ times', at: 2 }],
      notes: [
        "Scincoidea: skinks + relatives (cordylids, xantusiids); >2,000 species",
        "Osteoderms under the scales; compound (several small bones per scale) in skinks",
        "Skinks: smooth cycloid scales, cylindrical bodies",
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
      foot: [{ text: 'One tooth in the middle of the upper jaw (median premaxillary tooth)' }, { text: '_Bipes_: forelimbs only', at: 1 }, { text: '*Right* lung reduced (snakes reduce the left)', at: 2 }, { text: 'Scales in rings (annuli)', at: 3 }],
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
      foot: [{ text: 'Ventral scales: large, rectangular, in transverse rows' }, { text: 'Teiids: long, deeply forked tongue', at: 1 }, { text: 'Lacertids: gular collar of enlarged scales', at: 2 }],
      notes: [
        "Lacertoidea: ~700 species + amphisbaenians; lacertids, teiids (tegus, whiptails), gymnophthalmids",
        "Ventral scales large, rectangular, in transverse rows (teiids, lacertids)",
        "Teiids: long, deeply bifurcated tongue; active foragers",
        "Lacertids: gular collar of enlarged scales",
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
        I('ph_Draco.jpg', '_Draco guentheri_ · kevinpearce · iNaturalist · CC BY-NC', { label: '_Draco_: glides on its ribs' }),
        I('ph_Anolis.jpg', '_Anolis carolinensis_ · Elaine White · iNaturalist · CC BY-NC', { label: '_Anolis_: dewlap', at: 1 }),
        M('9a711c7e59d14f08a7ac60bea4894084', '"Veiled Chameleon Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'chameleon skull', short: 'Chameleon skull', at: 2, aspect: 16 / 10 })
      ],
      foot: [{ text: 'Thick, fleshy tongue' }, { text: 'Dewlap: gular skin fold extended by the hyoid', at: 1 }, { text: 'Agamids, chameleons: acrodont teeth', at: 2 }],
      notes: [
        "Iguanidae (>500 sp.), Agamidae (~300 sp.), Chamaeleonidae (~200 sp.)",
        "Tongue: thick, fleshy, not forked; little used for chemosensing compared with other squamates",
        "Prey capture: tongue in chameleons and some agamids and iguanids; jaws in many others (_Anolis_, _Draco_)",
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
      foot: [{ text: 'Forked tongue retracts into a sheath' }, { text: 'Osteoderms: glass lizards, Gila monster', at: 1 }, { text: 'Helodermatids: mandibular venom glands', at: 2 }],
      notes: [
        "Anguimorpha: monitors (Varanidae), Gila monster and beaded lizards (Helodermatidae), glass lizards and alligator lizards (Anguidae)",
        "Long forked tongue, retracts into a basal sheath; delivers chemicals to the vomeronasal organ",
        "Each tine samples one side: trail direction (Schwenk 1994)",
        [
          "440: \"orders of magnitude more sensitive than mammals\": unsupported"
        ],
        "Osteoderms: anguids, helodermatids; small or absent in most varanids",
        "Helodermatids: venom glands in the lower jaw, grooved teeth",
        "Glass lizards: limbless; tail autotomy"
      ]
    }),

    /* ------------------------------------------------------------ skull */
    K.part('p-skull', 'Skull and jaw muscles'),


    K.plate('postorbital', 'Postorbital bar', {
      min: 4,
      head: { name: 'Tegu vs. monitor' },
      panels: [
        I('Dutel2021_Fig1_tegu-vs-monitor-skull.jpg', 'Dutel et al. 2021', { crop: [0, 0, 0.34, 1], label: 'tegu: bony bar · monitor: ligament' }),
        I('Dutel2021_Fig1_tegu-vs-monitor-skull.jpg', 'Dutel et al. 2021', { crop: [0.69, 0, 1, 1], label: 'cross-section between the eyes', at: 3 })
      ],
      foot: [{ text: 'Tegu and monitor: equal bite force at equal head size', at: 1 }, { text: 'Most strained bone in tegu and monitor: the pterygoid', at: 2 }, { text: 'Tegu with the bar cut: over 50% more strain in frontal and parietal', at: 3 }, { text: 'Monitor: subolfactory processes of the frontals form a tube', at: 3 }],
      notes: [
        "Dutel et al. 2021: tegu (postorbital bar) vs. Nile monitor (ligament instead)",
        "Same bite force at the same head size; similar strain regime",
        "Pterygoid: most strained bone in both",
        "Tegu, bar removed: >50% higher strain in the frontal–parietal region",
        "Monitor: subolfactory processes of the frontals meet below the olfactory tracts, making a tube between the orbits; removing them in the model raises frontal strain sharply",
        "Monitor postorbital ligament: carries almost no load (stiffness changes made little difference)",
        "Fusing the interfrontal suture (common in large adult monitors): frontal strain down ~50%",
        "Strain maps with the bar added and removed: Dutel et al. 2021 Fig. 3 (dropped from the slide for space)"
      ]
    }),

    K.plate('adductors', 'Snake jaw muscles', {
      min: 3,
      head: { name: 'Lizard vs. snake jaw muscles' },
      panels: [I('Johnston2014_Fig2_lizard-vs-python-adductors.jpg', '_Ctenosaura_ vs. _Python_ · Johnston 2014')],
      foot: [
        { text: 'Layers: lizard lateral to medial · python rostral to caudal', m: 'a1' },
        { text: 'Levator anguli oris: lizard small · python large, from postorbital and parietal', m: 'a1', at: 1 },
        { text: 'Adductor externus profundus: lizard present · python absent', m: 'a1', at: 2 },
        { text: 'Fibres: lizard short, on aponeuroses · python long', m: 'a1', at: 3 }
      ],
      side: true,
      notes: [
        "Johnston 2014: squamate jaw adductor homologies (folded-sheet model)",
        "All jaw closers: arch-1 adductor block (CN V3)",
        "Lizards: adductors layered lateral to medial; snakes (especially macrostomatans): rostral to caudal",
        "Levator anguli oris: small, on the rictal plate in lizards; enlarged in snakes, origin on postorbital + parietal; the rostral superficial muscle over the venom gland",
        "Adductor mandibulae externus profundus (MAMEP): lost in snakes; loss tracks loss of the upper temporal (postorbital) fenestra",
        "Snakes: longer-fibred, less aponeurotic adductors; more gape, less bite force",
        "Depressor mandibulae (opens the jaw): arch 2, CN VII"
      ]
    }),

    K.plate('uromastyx', '_Uromastyx_', {
      min: 2,
      head: { name: '_Uromastyx_', facts: 'spiny-tailed lizard' },
      panels: [
        I('HerrelDeVree2009_Fig1_Uromastyx-jaw-muscles.jpg', 'Herrel & De Vree 2009', { crop: [0, 0.285, 0.42, 0.585], label: 'huge pterygoideus (MPt)', m: 'a1' }),
        I('ph_Uromastyx.jpg', '_Uromastyx dispar_ · Rodrigo Bustos Gil · iNaturalist · CC BY-NC', { label: 'herbivore' }),
        I('HerrelDeVree2009_Fig1_Uromastyx-jaw-muscles.jpg', 'Herrel & De Vree 2009', { crop: [0.515, 0, 1, 0.35], label: 'bite: normal for its head size', at: 1 })
      ],
      notes: [
        "Herrel & De Vree 2009: _Uromastyx_ (spiny-tailed lizard), herbivorous agamid",
        "Hypertrophied pterygoideus (MPt in the drawing: medial, lateral, external parts)",
        "Bite force ~59 N; on the agamid line for its cranial length (open circles = _Uromastyx_)"
      ]
    }),

    K.plate('uromastyx-order', 'Moving food back', {
      min: 2,
      head: { name: 'Moving food back in the mouth' },
      panels: [
        I('HerrelDeVree2009_Fig1_Uromastyx-jaw-muscles.jpg', 'Herrel & De Vree 2009', { crop: [0, 0.6, 0.47, 1], label: 'tongue and hyoid muscles', m: 'hb' }),
        I('HerrelDeVree2009_Fig1_Uromastyx-jaw-muscles.jpg', 'Herrel & De Vree 2009', { crop: [0, 0.285, 0.42, 0.585], label: 'jaw muscles' })
      ],
      foot: [
        { text: 'Slow open: tongue protracted under the food', m: 'hb' },
        { text: 'Fast open: depressor mandibulae opens the jaw; tongue retracted with the food', m: 'a2', at: 1 },
        { text: 'Close: adductors and pterygoideus', m: 'a1', at: 2 }
      ],
      notes: [
        "Herrel & De Vree 2009, EMG of intraoral transport in _Uromastyx_ (moving food from the front of the mouth to the back)",
        "Cycle: slow open I/II → fast open → close",
        "Slow open: hyoid and tongue protractors (mandibulohyoideus, genioglossus); fast open: depressor mandibulae, then hyoid retractors (sternohyoideus, omohyoideus) ~30 ms later; close: adductors and pterygoideus",
        "Nerves: V₃ to the adductors and pterygoideus, VII to the depressor mandibulae, XII to the tongue muscles"
      ]
    }),

    /* ------------------------------------------------------------ tongues */
    K.plate('chameleon', 'Chameleon tongue', {
      min: 4,
      head: { name: 'Projectile tongue' },
      panels: [
        I('ph_Chamaeleo.jpg', '_Chamaeleo calyptratus_ · Bobby Bok · iNaturalist · CC BY-NC', { label: 'veiled chameleon' }),
        I('tongue-rest.svg', '', { swap: [{ src: 'tongue-load.svg', at: 2 }, { src: 'tongue-launch.svg', at: 3 }, { src: 'tongue-retract.svg', at: 4 }] }),
      ],
      foot: [{ text: 'Tongue sheathes the entoglossal process of the hyoid', at: 1 }, { text: 'Accelerator contracts radially: stretches collagen sheaths along the entoglossal process', m: 'hb', at: 2 }, { text: 'Tongue slides off the tapered tip; sheaths recoil and project it', at: 3 }, { text: 'Hyoglossus retracts the tongue', m: 'hb', at: 4 }],
      notes: [
        "Herrel et al. 2001",
        "Tongue slides over the entoglossal process of the hyoid",
        "Accelerator muscle: ring around the entoglossal process; 100% fast oxidative-glycolytic fibers",
        [
          "Crossed-helical collagen sheath: stores elastic energy; limits elongation"
        ],
        "Elastin-rich layer on the entoglossal process: recoil",
        "Hyoglossus: retracts the tongue",
        "Loading and recoil of the intralingual sheaths: de Groot & van Leeuwen 2004",
        "Accelerator and hyoglossus: hypobranchial muscles (CN XII)",
        "Tongue pad: surface less adhesive than agamid and iguanid pads; very viscous mucus; grasping",
        "Convergent elastic-recoil projection: bolitoglossine salamanders (subarcualis rectus, CN IX)"
      ]
    }),

    K.plate('chameleon2', 'Chameleon tongue muscles', {
      min: 1.5,
      head: { name: 'Tongue muscles' },
      panels: [
        I('Herrel2001_Fig1_chameleon-hyolingual.jpg', 'Herrel et al. 2001'),
        I('Herrel2001_Fig2_chameleon-tongue-muscles.jpg', 'Herrel et al. 2001'),
        M('b91eed53c39a4b348049d87f5665ee18', '"Tongue muscles of adult female veiled chameleon" · The Leavey Lab · Sketchfab', { short: 'Chameleon tongue muscles', aspect: 1 })
      ],
      side: true, foot: [{ text: 'Accelerator: projects the tongue', m: 'hb' }, { text: 'Hyoglossus: retracts the tongue', m: 'hb' }],
      notes: [
        "Herrel et al. 2001, Fig. 1: hyolingual skeleton (entoglossal process, ceratohyal, ceratobranchial) and tongue muscles",
        "Herrel et al. 2001, Fig. 2: accelerator and hyoglossus in section"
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
      foot: [{ text: 'Zygodactyly: manus digits I–III vs. IV–V · pes I–II vs. III–V', at: 1 }, { text: 'Flexores breves superficiales: reoriented as adductors of the digit bundles', m: 'limb', at: 2 }, { text: 'Lost: intermetacarpales and intermetatarsales across the cleft', m: 'limb', at: 3 }],
      notes: [
        "Molnar et al. 2017",
        "Digits fused into two opposed bundles (zygodactyly)",
        "Hand: medial bundle digits I–III, lateral IV–V; foot: medial I–II, lateral III–V",
        "Muscle list nearly unchanged; the one change in number: no intermetacarpalis or intermetatarsalis across the cleft (3 per autopod instead of 4)",
        "Superficial short flexors re-oriented as bundle adductors (\"adductor digiti tertii/quarti\", named 1870)",
        "Skeleton remodelled; musculature conserved"
      ]
    }),

    K.plate('varanid', 'Big monitors', {
      min: 3,
      head: { name: 'Sprawling posture in monitors' },
      panels: [
        I('posture-sprawl.svg', '', { swap: [{ src: 'posture-upright.svg', at: 1 }, { src: 'posture-monitor.svg', at: 2 }] }),
        I('DickClemente2016_Fig2_varanid-hindlimb-muscles.jpg', 'Dick & Clemente 2016', { at: 3 })
      ],
      foot: [
        { text: 'Sprawling: ground reaction force passes far from the hip' },
        { text: 'Upright: ground reaction force passes close to the hip', at: 1 },
        { text: 'Monitors (~5,000× range in mass): bigger ones do not stand more upright', at: 2 },
        { text: 'Big monitors: relatively bigger femur adductors, knee flexors, ankle plantarflexors', m: 'limb', at: 3 }
      ],
      notes: [
        "Dick & Clemente 2016: varanids",
        "~5,000-fold mass range; no shift to upright posture (unlike mammals and birds)",
        "Positive allometry in femoral adductors, knee flexors, ankle plantarflexors: mass, pennation, PCSA",
        "Climbing species more sprawled than ground species",
        "Diagram: front view of one hind limb; ground-reaction-force moment arm about the hip, sprawling vs. upright (schematic)"
      ]
    }),

    K.plate('komodo', 'Komodo forelimb', {
      min: 2.5,
      head: { name: '_Varanus komodoensis_' },
      panels: [
        I('Kepa2023_Fig1_Komodo-forelimb-xray.jpg', 'Kepa et al. 2023'),
        I('Kepa2023_Fig4_Komodo-forelimb-muscles.jpg', 'Kepa et al. 2023', { at: 1 })
      ],
      foot: [{ text: 'Limb bones: very wide diaphyses' }, { text: 'Ulnar patella: a sesamoid at the elbow', at: 1 }],
      notes: [
        "Kepa et al. 2023: _Varanus komodoensis_ forelimb",
        "Scapula–coracoid: cartilaginous synchondrosis",
        "Kepa et al.: girdle held to the trunk by muscle (synsarcosis); triceps with 3 heads (iguanas have 4: Freitas et al. 2017)",
        "\"Ulnar patella\": elastic-cartilage sesamoid at the elbow",
        "Very wide limb-bone diaphyses"
      ]
    }),

    K.plate('shoulder', 'Shoulder', {
      min: 3,
      head: { name: 'Tegu and opossum' },
      panels: [
        I('FahnLai2020_Fig2_tegu-vs-opossum-shoulder.jpg', 'Fahn-Lai, Biewener & Pierce 2020'),
        I('elbow-rest.svg', '', { at: 2, swap: [{ src: 'elbow-extend.svg', at: 3 }, { src: 'elbow-flex.svg', at: 4 }] })
      ],
      foot: [{ text: '13 of 18 shoulder muscles homologous with the opossum\'s', m: 'limb', at: 1 },
        { text: 'Triceps: scapula and humerus to olecranon; extends the elbow', m: 'limb', at: 3 },
        { text: 'Biceps: coracoid to radius; flexes the elbow', m: 'limb', at: 4 }],
      legend: SHORTEN,
      notes: [
        "Fahn-Lai, Biewener & Pierce 2020: tegu vs. opossum",
        "13 of 18 shoulder muscles homologous (~320 Myr divergence)",
        "Pennation and PCSA conserved; mass and fiber length differ",
        "Elbow diagram: schematic lizard forelimb, side view"
      ]
    }),

    K.plate('plexus', 'Brachial plexus', {
      min: 1,
      head: { name: 'Brachial plexus' },
      panels: [I('Navarro2023_Fig1_Liolaemus-brachial-plexus.jpg', '_Liolaemus_ · Navarro et al. 2023')],
      foot: [{ text: 'Brachial plexus: spinal nerves ~6–10' }],
      side: true,
      notes: [
        "Navarro et al. 2023; Arantes et al. 2017",
        "Lizard brachial plexus: spinal nerves ~6–10 (numbering conventions vary)",
        "Crocodylians: 7–11"
      ]
    }),

    /* ------------------------------------------------------------ snakes */
    K.part('p-snakes', 'Snakes'),


    K.tree('snake-tree', 'Serpentes', {
      min: 1.5, src: SNAKES, subs: true,
      steps: [{}, { hi: ['Viperidae'] }, { hi: ['Elapidae', 'Colubridae'] }],
      notes: [
        "Scolecophidia (blind snakes): sister to all other snakes",
        "Alethinophidia: boas and pythons; Viperidae; Elapidae + Colubridae",
        "Molecular trees: Elapidae sister to Colubridae; vipers outside both"
      ]
    }),

    K.plate('trunk', 'Snake trunk', {
      min: 2.5, mini: sn('Serpentes'),
      head: { name: 'Trunk' },
      panels: [M('6342f92f01da4848ab3a5e227a74942a', SF('Striped Snake CT scan', 'ffish.asia / floraZia.com', 'CC BY-NC-SA 4.0'), { label: '_Elaphe quadrivirgata_', short: 'Snake skeleton', aspect: 16 / 9 })],
      foot: [{ text: '200–400+ vertebrae' }, { text: 'Zygosphene–zygantrum articulations', at: 1 }, { text: 'Ribs on every precloacal vertebra: no lumbar region', at: 2 }, { text: '*Left* lung reduced', at: 3 }],
      notes: [
        "200–400+ precloacal vertebrae",
        "Zygosphene–zygantrum: extra articulation; resists torsion",
        "_Hox_ expression extended: trunk patterned as thorax (Cohn & Tickle 1999); vertebral shape still varies by region along the trunk (Head & Polly 2015)",
        "Left lung reduced or absent",
      ]
    }),

    K.plate('ratchet', 'Skull ratchet', {
      min: 4, mini: sn('Serpentes'),
      head: { name: 'Snake jaw mechanics' },
      panels: [
        M('10e2cf546ee143a0b640efe07ef53690', SF('Skull of Python regius (ball python)', 'GigaScience'), { label: 'ball python skull', short: 'Ball python skull', aspect: 16 / 10 }),
        I('walk-rest.svg', '', { at: 2, swap: [{ src: 'walk-r-fwd.svg', at: 3 }, { src: 'walk-r-back.svg', at: 4 }, { src: 'walk-l-fwd.svg', at: 5 }, { src: 'walk-l-back.svg', at: 6 }] })
      ],
      foot: [{ text: 'No mandibular symphysis', at: 1 }, { text: 'Streptostylic quadrate', at: 1 },
        { text: 'Protractor pterygoidei: palatopterygoid bar forward, teeth lifted', m: 'a1', at: 3 },
        { text: 'Retractor pterygoidei: bar back, teeth hooked in the prey', m: 'a1', at: 4 },
        { text: 'Left and right sides alternate', at: 5 }],
      notes: [
        "No mandibular symphysis: elastic ligament only",
        "Streptostylic quadrate",
        "Pterygoid walk: palatine–pterygoid bars advance alternately left and right; recurved teeth ratchet prey inward",
        "Protractor and retractor pterygoidei: constrictor internus dorsalis muscles, CN V₃",
        "Diagram: schematic, after Cundall & Irish 2008 and Cundall 2009",
      ]
    }),

    K.plate('scoleco', 'Blind snakes', {
      min: 1.5, mini: sn('Scolecophidia'),
      head: { name: 'Scolecophidia', facts: 'blind snakes' },
      panels: [I('ph_Indotyphlops.jpg', '_Indotyphlops braminus_ · Mudassar Basri · iNaturalist · CC BY-NC', { label: 'Brahminy blind snake' })],
      foot: [{ text: 'Vestigial eyes beneath the head scales' }, { text: 'Ventral scales roughly the same size as dorsal scales', at: 1 }, { text: 'Teeth on maxilla only or dentary only', at: 2 }, { text: 'Vestigial pelvic girdle', at: 3 }],
      notes: [
        "Scolecophidia: ~400+ species; burrowing; sister to all other snakes",
        "Eyes reduced, under the head scales",
        "Uniform smooth scales all round; no widened ventrals",
        "Typhlopids: teeth on the maxilla only (transverse maxilla); leptotyphlopids: teeth on the dentary only",
        "Vestigial pelvic girdle (leptotyphlopids: with a femur remnant)",
        "Fluoresce under UV",
        "Eastern screech owls carry live blind snakes to nests; snakes eat nest parasites (Gehlbach & Baldridge 1987; single study)"
      ]
    }),

    K.plate('booid', 'Boas and pythons', {
      min: 1.5, mini: sn('boas & pythons'),
      head: { name: 'Boas and pythons', facts: 'constrictors' },
      panels: [
        I('ph_Morelia.jpg', '_Morelia viridis_ · cnzdenek · iNaturalist · CC BY-NC', { label: 'green tree python' }),
        M('10e2cf546ee143a0b640efe07ef53690', SF('Skull of Python regius (ball python)', 'GigaScience'), { label: 'ball python skull', short: 'Ball python skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'Cloacal spurs: vestigial hind limbs' }, { text: 'Many: labial pits (infrared receptors)', at: 1 }, { text: 'No fangs (aglyphous)', at: 1 }, { text: 'Left lung present but reduced', at: 2 }],
      notes: [
        "Boas (Boidae) and pythons (Pythonidae): not each other's closest relatives in every tree; grouped here",
        "Pelvic vestige and femur; cloacal spurs, used by males in courtship",
        "Labial pits in many boas and pythons (CN V)",
        "Aglyphous: no fangs; recurved teeth; kill by constriction",
        "Left lung present but reduced (most other alethinophidians: left lung vestigial or absent)",
        "3D model: _Python regius_ skull (GigaScience)"
      ]
    }),

    K.plate('viperid', 'Viperidae', {
      min: 1.5, mini: sn('Viperidae'),
      head: { name: 'Viperidae', facts: 'vipers' },
      panels: [
        I('ph_Crotalus.jpg', '_Crotalus atrox_ · el_gallo · iNaturalist · CC BY-NC', { label: 'western diamondback' }),
        M('44184573b60c483fbae54b6e4db56d10', '"Mexican Small Headed Rattlesnake Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'rattlesnake skull, bones colored', short: 'Rattlesnake skull', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'Large venom glands behind the eye' }, { text: 'Hollow fangs on a short rotating maxilla (solenoglyphous)', at: 1 }, { text: 'Pit vipers: loreal pit (infrared) between eye and nostril', at: 2 }],
      notes: [
        "Viperidae: ~370 species; vipers (Viperinae) and pit vipers (Crotalinae)",
        "Solenoglyph: hollow fangs on a short, rotating maxilla",
        "Venom glands: modified oral glands; compressor glandulae squeezes them",
        "Crotalinae: loreal pit"
      ]
    }),

    K.plate('pits', 'Three heat sensors', {
      min: 3,
      head: { name: 'Three heat sensors', facts: 'infrared organs' },
      rows: 1,
      panels: [
        I('ph_Python-labial-pits.jpg', '_Python molorus_ · Jayendra Chiplunkar · Wikimedia Commons · CC BY-SA 3.0', { label: 'labial pits: boas, pythons' }),
        I('ph_pitviper-loreal-pit.jpg', 'Vertebrados · Wikimedia Commons · CC BY-SA 4.0', { crop: [0.06, 0.04, 0.72, 0.68], label: 'loreal pit (yellow arrow): pit vipers', at: 1 }),
        I('ph_Bitis-arietans-head.jpg', '_Bitis arietans_ · Bernard Dupont · Wikimedia Commons · CC BY-SA 2.0', { crop: [0.45, 0.1, 1, 0.75], label: 'supranasal sac, behind the nostril: _Bitis_', at: 2 })
      ],
      notes: [
        "Three infrared organs, independently evolved (York, Silver & Smith 1998)",
        [
          "Loreal pit (pit vipers): membrane suspended over an air space",
          "Labial pits (boas, pythons)",
          "Supranasal sac (_Bitis_)"
        ],
        "All innervated by CN V",
        "Pit-viper photo: yellow arrow = loreal pit, blue arrow = nostril"
      ]
    }),

    K.plate('bitis', 'Supranasal sac', {
      min: 2,
      head: { name: '_Bitis_ supranasal sac' },
      panels: [
        I('ph_Bitis.jpg', '_Bitis gabonica_ · Heinrich Human · iNaturalist · CC BY-NC', { label: 'Gaboon viper' }),
        I('York1998_Fig1_Bitis-supranasal-sac.jpg', 'York, Silver & Smith 1998')
      ],
      foot: [{ text: 'Innervated by the trigeminal nerve (V)' }, { text: 'Convergent with the loreal pit of pit vipers', at: 1 }],
      side: true,
      notes: [
        "_Bitis_ (puff adders): supranasal sac, V1",
        "Nerve endings penetrate the basement membrane",
        "Heat detector in pit vipers, boas and pythons: TRPA1 (\"wasabi receptor\") (Gracheva et al. 2010); not tested in _Bitis_",
        "Infrared image: low resolution; overlaid on the visual map in the optic tectum"
      ]
    }),

    K.plate('fangs', 'Fangs', {
      min: 3, mini: sn('Viperidae'),
      head: { name: 'Raising the fang' },
      panels: [I('fang-rest.svg', '', { swap: [{ src: 'fang-open.svg', at: 1 }, { src: 'fang-erect.svg', at: 2 }, { src: 'fang-bite.svg', at: 3 }, { src: 'fang-fold.svg', at: 4 }] })],
      foot: [
        { text: 'Depressor mandibulae opens the jaw', m: 'a2', at: 1 },
        { text: 'Protractor pterygoidei: pterygoid forward, fang up', m: 'a1', at: 2 },
        { text: 'Adductors close the jaw; compressor glandulae squeezes the venom gland', m: 'a1', at: 3 },
        { text: 'Pterygoideus: pterygoid back, fang down', m: 'a1', at: 4 }
      ],
      notes: [
        "Viper maxilla rotates on the prefrontal; linked through the ectopterygoid to the pterygoid",
        "Protractor pterygoidei (with the levator pterygoidei) slides the pterygoid forward: ectopterygoid pushes the back of the maxilla; fang erects",
        "Depressor mandibulae: from the back of the skull to the retroarticular process, behind the jaw joint; arch 2, CN VII",
        "Adductor externus closes the jaw; compressor glandulae (from the superficial adductor) squeezes the venom gland",
        "Pterygoideus: ectopterygoid to the back of the lower jaw; pulls the pterygoid back, folding the fang",
        "Diagram: schematic (after Kardong 1974; Cundall 2009)"
      ]
    }),

    K.plate('elapid', 'Elapidae', {
      min: 1.5, mini: sn('Elapidae'),
      head: { name: 'Elapidae', facts: 'cobras · coral snakes · sea snakes' },
      rows: 1,
      panels: [
        I('ph_Naja.jpg', '_Naja naja_ · Aakash Raut · iNaturalist · CC BY-NC', { label: 'Indian cobra' }),
        I('ph_Micrurus.jpg', '_Micrurus fulvius_ · Eric Soehren · iNaturalist · CC BY-NC', { label: 'eastern coral snake', at: 1 })
      ],
      foot: [{ text: 'Fixed hollow front fangs (proteroglyphous)' }, { text: 'Cobras: elongate cervical ribs spread the hood', at: 1 }, { text: 'Sea snakes: laterally compressed tail, valved nostrils', at: 2 }],
      notes: [
        "Elapidae: ~400 species; cobras, mambas, coral snakes, sea snakes",
        "Proteroglyph: short hollow fangs fixed at the front of the maxilla",
        "Hood: elongated anterior ribs spread by the neck muscles",
        "Sea snakes (Hydrophiinae): laterally flattened paddle tail, valved nostrils"
      ]
    }),

    K.plate('colubrid', 'Colubridae', {
      min: 1.5, mini: sn('Colubridae'),
      head: { name: 'Colubridae', facts: 'racers · garter snakes · rat snakes' },
      panels: [I('ph_Coluber.jpg', '_Coluber constrictor mormon_ · Jonathan Eisen · iNaturalist · CC BY', { label: 'racer' })],
      foot: [{ text: 'No pelvic girdle or hind-limb vestiges' }, { text: 'Left lung tiny or gone', at: 1 }, { text: 'Some: grooved rear maxillary fangs (opisthoglyphous)', at: 2 }],
      notes: [
        "Colubridae: ~1,900 species, the largest snake family",
        "No pelvic or hind-limb vestiges",
        "Left lung vestigial or absent",
        "Many aglyphous; some opisthoglyphous: grooved rear maxillary teeth fed by Duvernoy's gland",
        "Garter snakes (_Thamnophis_): some populations resist newt tetrodotoxin"
      ]
    }),

    K.plate('fang-t', 'Fang types', {
      min: 2,
      head: { name: 'Fang types' },
      rows: [2, 2],
      panels: [
        I('fig_snake-fangs.jpg', '', { crop: [0.52, 0.45, 1, 0.77], label: 'no fangs: boas, pythons, many colubrids' }),
        I('fig_snake-fangs.jpg', '', { crop: [0.58, 0.04, 0.95, 0.33], label: 'grooved rear fangs: some colubrids (_Boiga_)', at: 1 }),
        I('fig_snake-fangs.jpg', '', { crop: [0, 0.48, 0.42, 0.77], label: 'short fixed front fangs: elapids (cobra)', at: 2 }),
        I('fig_snake-fangs.jpg', 'Gilmore & Cochran 1930 · public domain', { crop: [0, 0, 0.48, 0.36], label: 'long folding front fangs: vipers (rattlesnake)', at: 3 })
      ],
      notes: [
        "Aglyph: no fangs (boas, pythons, many colubrids)",
        "Opisthoglyph: grooved rear fangs (some colubrids, e.g. _Boiga_)",
        "Proteroglyph: fixed hollow front fangs (elapids)",
        "Solenoglyph: hinged hollow front fangs (vipers)",
        "Figure: Gilmore & Cochran 1930, _Cold-Blooded Vertebrates_ Part III, Fig. 87 (public domain, Wikimedia Commons)"
      ]
    }),

    K.plate('hook', 'Pod Mrčaru', {
      min: 2,
      head: { name: 'Pod Mrčaru', facts: '_Podarcis siculus_' },
      panels: [I('ph_Podarcis.jpg', '_Podarcis siculus_ · Jakob Fahr · iNaturalist · CC BY-NC', { label: 'Italian wall lizard' })],
      foot: [{ text: '1971: 5 pairs introduced' }, { text: '~36 years later: plants are a third to over half the diet', at: 1 }, { text: 'Larger heads, higher bite force', at: 2 }, { text: 'Cecal valves: new in this population; fermentation', at: 3 }],
      notes: [
        "_Podarcis siculus_, Pod Mrčaru (Adriatic): 5 pairs introduced in 1971 (Herrel et al. 2008, _PNAS_)",
        "~36 years later: diet shifted to plants",
        [
          "Larger heads, higher bite force",
          "Cecal valves: new gut structure for fermentation, unknown elsewhere in the genus"
        ]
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
      foot: [{ text: 'Hemipenes' }, { text: 'Viviparity: ~115 origins', at: 1 }, { text: 'Parthenogenesis: obligate (whiptails) and facultative', at: 2 }],
      notes: [
        "Hemipenes: paired, one used per copulation; spines and calyces; species-specific (taxonomic character)",
        "Viviparity: ~115 origins in squamates, of ~137+ across vertebrates; some reversals proposed",
        "Parthenogenesis",
        [
          "Obligate: whiptails, some geckos (hybrid origin)",
          "Facultative: Komodo dragons, boas, pythons",
          "Obligate (whiptails): chromosomes doubled before meiosis; offspring nearly clones of the mother",
          "Facultative: offspring not clones; highly homozygous"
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
        "Follows the course tree (the outline sketch placed the racer with the vipers)",
        "Snakes and amphisbaenians sit inside lizards"
      ]
    }),

    K.models('models', '3D models', { notes: [
                                    "All 3D models in the deck, live (Sketchfab; needs the network)"
                                  ] })
  ];

  window.DECK = { title: 'Squamata', session: 50, minutes: 68, segments };
})();
