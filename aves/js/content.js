/* Lecture 4 of 5: Aves. From lectures/outlines/L4_Aves.md in the comparative repo.
 * On screen: clade names, anatomy, a few numbers. Everything else is in notes (S). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab · ${lic || 'CC BY 4.0'}`;
  const SHORTEN = '*red* = shortening';

  const AVES = `
Aves
  Palaeognathae | ratites, tinamous
  Neognathae
    Galloanserae
      Galliformes | landfowl
      Anseriformes | waterfowl
    Neoaves
      Mirandornithes | flamingos, grebes
      .
        Columbaves | pigeons, cuckoos, bustards
        .
          Telluraves | landbirds
          Elementaves
            Strisores | nightjars, swifts, hummingbirds
            .
              Cursorimorphae | shorebirds, rails, cranes
              Phaethoquornithes | loons, penguins, pelicans, herons`;
  const av = (hi) => ({ src: AVES, hi });

  const PALAEO = `
Palaeognathae
  ostrich
  .
    rheas
    .
      .
        tinamous
        moa †
      .
        emu, cassowary
        .
          kiwi
          elephant bird †`;

  const LAND = `
Telluraves | landbirds
  Afroaves
    .
      hawks, eagles
      owls
    kingfishers, woodpeckers
  Australaves
    seriemas
    .
      falcons
      .
        parrots
        Passeriformes | passerines`;

  const PRACTICE = `
Aves
  ostrich
  Neognathae
    Galloanserae
      Galliformes
        chicken
        peacock
      Anseriformes
        mallard
        goose
    Neoaves
      .
        loon
        pelican
      .
        kookaburra
        .
          parrot
        Passeriformes
          tyrant flycatcher
          crow`;

  const segments = [
    K.cover('Aves', {
      sub: 'birds',
      pic: 'img/ph_Struthio.jpg', cap: '_Struthio camelus_, the ostrich · Andrew Allen · iNaturalist · CC BY',
      notes: [
        "Birds: theropod dinosaurs",
        "Present before birds: feathers, air sacs and pneumatic bones, unidirectional lung airflow, furcula, bipedal hindlimbs, brooding",
        "Outgroup bracket: crocodylians; traits shared by crocodylians and birds = likely archosaurian"
      ]
    }),

    K.plate('moa', 'The moa', {
      min: 3,
      head: { name: 'Moa' },
      panels: [
        M('66cc3c69552346a289698511ad5c7386', SF('Moa nunui / South Island giant moa skeleton', 'Auckland Museum', 'CC BY-SA 4.0'), { label: '_Dinornis_: no wing bones', short: 'Giant moa skeleton', aspect: 4 / 3 }),
        I('Huynen2014_Fig1_moa-wing-and-tbx5-network.jpg', 'Huynen et al. 2014', { at: 1 }),
        I('Huynen2014_Fig4_moa-tbx5-chick-hindlimb.jpg', 'Huynen et al. 2014', { at: 2 })
      ],
      foot: [{ text: 'Moa have no wing bones at all' }, { text: 'Their wing gene (_Tbx5_) still works', at: 1 }, { text: 'Put the moa gene in a chick leg: the leg grows feathers', at: 2 }],
      notes: [
        "Moa (Dinornithiformes): no forelimb skeleton except a vestigial scapulocoracoid",
        "_Tbx5_ (forelimb identity) recovered from ~600-year-old moa bone: fully functional (Huynen et al. 2014)",
        [
          "Activates target promoters as well as chicken _Tbx5_",
          "In chick hindlimb: feathered leg; digit IV shifted toward wing identity"
        ],
        "Wing loss downstream of _Tbx5_"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 1, root: 'Vertebrata', to: 'Aves',
      steps: [{}, { hi: ['Archosauria'] }, { hi: ['Aves'] }],
      notes: [
        "~11,000 species",
        "Aves within Dinosauria, Theropoda; \"reptiles\" without birds is paraphyletic"
      ]
    }),

    K.path('dinos', 'Birds are dinosaurs', {
      min: 2.5, root: 'Archosauria', to: 'Aves', fossils: true, px: 38,
      steps: [{}, { hi: ['Dinosauria'] }, { hi: ['Theropoda'] }, { hi: ['Aves'] }],
      marks: [
        { on: 'Dinosauria', text: 'perforate acetabulum · erect limbs', at: 1 },
        { on: 'Theropoda', text: 'furcula · hollow bones · feathers', at: 2 }
      ],
      notes: [
        "Archosauria → Ornithodira → Dinosauria → Saurischia → Theropoda → Paraves → Aves (365 phylogeny §14)",
        "Dinosaur characters retained in birds",
        [
          "Perforate acetabulum",
          "Erect limbs under the body",
          "Digitigrade feet",
          "Furcula (theropods)",
          "Hollow, pneumatic bones",
          "Feathers",
          "Brooding posture"
        ]
      ]
    }),

    K.tree('tree', 'Aves', {
      min: 4, src: AVES, subs: true,
      steps: [{}, { hi: ['Palaeognathae'] }, { hi: ['Galloanserae'] }, { hi: ['Neoaves'] }],
      notes: [
        "Palaeognathae: sister to all other birds (Neognathae)",
        "Neognathae = Galloanserae + Neoaves",
        "Neoaves backbone: Stiller et al. 2024 (Nature 629:851; 363 genomes, 63,430 loci)",
        [
          "Mirandornithes (flamingos + grebes) first",
          "Then Columbaves",
          "Then Telluraves (landbirds) vs. Elementaves",
          "Charadriiformes + Gruiformes = Cursorimorphae",
          "Prum et al. 2015 \"Aequorlitornithes\" (waterbirds) not recovered"
        ],
        "Least stable nodes: Strisores (bootstrap 32, concatenated tree); hoatzin (not shown)",
        "Robust: Palaeognathae, Galloanserae, Neoaves, Telluraves",
        "Neoaves backbone differs among Jarvis et al. 2014, Prum et al. 2015, Stiller et al. 2024"
      ]
    }),

    K.tree('land', 'Landbirds', {
      min: 1.5, src: LAND,
      steps: [{}, { hi: ['falcons'] }],
      notes: [
        "Falcons: sister to parrots + passerines, not to hawks",
        "Passeriformes: Acanthisittidae (New Zealand wrens, rifleman) | Tyranni (suboscines) | Passeri (oscines)",
        [
          "~1,500 suboscines; ~4,500 oscines"
        ]
      ]
    }),

    K.tree('palaeo', 'Palaeognathae', {
      min: 2.5, src: PALAEO,
      steps: [{}, { hi: ['tinamous'] }, { hi: ['kiwi', 'elephant bird'] }],
      notes: [
        "Palaeognathae: ~60 species, mostly tinamous; southern hemisphere",
        "Ratites not a clade: flighted tinamous nested within",
        "Kiwi sister to the extinct elephant birds of Madagascar, not to moa (Mitchell et al. 2014, _Science_)",
        "Flightlessness evolved several times within palaeognaths",
        "Rhea placement varies among studies; ostrich sister to all other palaeognaths"
      ]
    }),

    /* ------------------------------------------------------------ feathers */
    K.plate('feathers', 'Feathers', {
      min: 4,
      head: { name: 'Feathers' },
      panels: [I('Chang2009_Fig1_reptile-scale-types.jpg', 'Chang et al. 2009')],
      foot: [
        { text: 'Feathers grow from a follicle' },
        { text: 'Shaft → barbs → barbules → hooks that zip the barbules together', at: 1 },
        { text: 'The dermis decides where a feather goes; the epidermis decides what it is', at: 2 },
        { text: 'Bird leg scales evolved from feathers', at: 3 }
      ],
      side: true,
      notes: [
        "Feather: rachis (shaft) → barbs → barbules; hooklets (hamuli) link barbules; down lacks hooklets",
        "Grows from a follicle, proximal to distal, from a dermal papilla; scales have no follicle",
        "Feather β-keratins: ~150–180 Ma, archosaurs",
        "Dhouailly recombination: dermis specifies pattern; epidermis specifies appendage type",
        [
          "Lizard epidermis + chick dermis → scales in a feather-like pattern"
        ],
        "Bird scutate leg scales: derived secondarily from feathers (Dhouailly 2009); feathered-foot pigeons revert"
      ]
    }),

    /* ------------------------------------------------------------ flight skeleton */
    K.part('p-flight', 'The flight skeleton'),

    K.plate('bone', 'Wing bones', {
      min: 2.5,
      head: { name: 'Pneumatic bones' },
      panels: [I('Chin2017_Fig2_wing-bone-loading.jpg', 'Chin et al. 2017')],
      foot: [{ text: 'Pneumatic foramina: holes that let the air sacs into the bone' }, { text: 'Thin walls, wide tubes', at: 1 }, { text: 'Laminar bone resists twisting', at: 2 }],
      side: true,
      notes: [
        "Chin et al. 2017",
        "Pneumatic foramina: air sacs invade vertebrae, humerus, sometimes femur",
        "Birds and bats: thin walls, large diameter, ~3% lower mineralization; bone density not lower",
        "Bird wing bones: laminar, circumferential canals; resist torsion; bat wing bones not laminar"
      ]
    }),

    K.plate('shoulder', 'Shoulder', {
      min: 4,
      head: { name: 'Shoulder and keel' },
      panels: [
        I('ph_Tinamus.jpg', '_Tinamus major_ · pkondrashov · iNaturalist · CC BY-NC', { label: 'great tinamou' }),
        I('Suzuki2014_Fig4_tinamou-sternum-keel.jpg', 'Tinamou · Suzuki et al. 2014'),
        I('Suzuki2014_Fig1_tinamou-scapula-coracoid.jpg', 'Tinamou · Suzuki et al. 2014', { at: 1 })
      ],
      foot: [{ text: 'Triosseal canal: a gap between the coracoid, scapula and furcula', at: 1 }, { text: 'Furcula (wishbone): the two clavicles fused, flexing like a spring', at: 1 }, { text: 'Supracoracoideus lifts the wing: its tendon runs through the triosseal canal', m: 'limb', at: 2 }, { text: 'Pectoralis and supracoracoideus both attach to the keel', m: 'limb', at: 2 }, { text: 'A ligament holds the shoulder together', at: 3 }],
      notes: [
        "Suzuki et al. 2014",
        "Coracoid bone: shared with other reptiles (and monotremes); therian mammals: coracoid process of the scapula",
        "Furcula: fused clavicles; elastic spring",
        "Pectoralis: on the keel; downstroke",
        "Supracoracoideus: deep to the pectoralis on the keel; tendon through the triosseal canal (coracoid + scapula + furcula) to the dorsal humerus; upstroke",
        "Tinamous (keeled): pectoralis and supracoracoideus antagonists; ratites: both present, not antagonistic",
        "Acrocoracohumeral ligament: taut through the downstroke and most of the upstroke; passive shoulder stabilizer"
      ]
    }),

    K.plate('hand', 'Hand', {
      min: 2,
      head: { name: 'Hand' },
      panels: [M('3215f6a2a0a14624838f4a23b41f081c', '"Common Gull Wing Skeleton" · Blackburn Lab · Sketchfab', { label: 'gull wing, bones colored', short: 'Gull wing', aspect: 16 / 9 })],
      foot: [{ text: 'Carpometacarpus: wrist and palm bones fused' }, { text: 'Alula plus 2 digits', at: 1 }, { text: 'Fossils say fingers I–III; embryos say II–IV', at: 2 }, { text: 'Answer: a frame shift (positions II–IV grow digits I–III)', at: 3 }],
      notes: [
        "Carpometacarpus: distal carpals + metacarpals fused",
        "Alula + two main digits",
        "Digit identity: embryonic positions II–III–IV; adult morphology I–II–III",
        [
          "Frame-shift hypothesis (Tamura et al. 2011)"
        ],
        "Propatagium tensor: multiple developmental origins (Uno et al. 2025, _J. Anat._)"
      ]
    }),

    K.plate('coupling', 'Wing coupling', {
      min: 4,
      head: { name: 'Linked elbow and wrist' },
      panels: [
        I('F4_bird_wing_coupling.gif', '_Larus brachyrhynchus_ · KU Birds 67424 · MorphoSource 000476291'),
        I('Chin2017_Fig3_wing-muscles-EMG.jpg', 'Chin et al. 2017', { at: 2 })
      ],
      foot: [{ text: 'The radius slides along the ulna, so the wrist folds when the elbow folds', at: 1 }, { text: 'Bats lack this link', at: 2 }, { text: 'A wrist extensor fires to straighten the elbow', m: 'limb', at: 3 }],
      legend: SHORTEN,
      notes: [
        "Chin et al. 2017",
        "Radius and ulna parallel, offset: elbow extension slides the radius along the ulna and extends the wrist",
        "Bats: no coupling; fingers shape the membrane",
        "Extensor carpi radialis: attachments predict elbow flexion; EMG shows activity only in extension"
      ]
    }),

    K.plate('flight-tree', 'Three origins of flight', {
      min: 1.5,
      head: { name: 'Birds and bats' },
      panels: [I('Chin2017_Fig1_bird-bat-flight-phylogeny.jpg', 'Chin et al. 2017')],
      notes: [
        "Powered flight evolved three times: pterosaurs, birds, bats",
        "Chin et al. 2017"
      ]
    }),

    K.plate('leg', 'Trunk and leg', {
      min: 3,
      head: { name: 'Trunk, hip, leg' },
      panels: [I('H3_bird_ankle.gif', '_Anseranas semipalmata_ · NHMUK 1852.7.22.1 · MorphoSource 000083602')],
      foot: [
        { text: 'Back, hip and tail bones fused (synsacrum, pygostyle)' },
        { text: 'Ankle bones fused into the shin and foot (tibiotarsus, tarsometatarsus)', at: 1 },
        { text: 'Femur held nearly horizontal: the knee does the work', at: 2 },
        { text: 'Toes: 3 forward and 1 back, 2 and 2 (zygodactyl), or just 2 (ostrich)', at: 3 }
      ],
      side: true,
      legend: SHORTEN,
      notes: [
        "Notarium: fused thoracic vertebrae",
        "Synsacrum: fused lumbar, sacral and some caudal vertebrae with the pelvis",
        "Pygostyle: fused terminal caudal vertebrae",
        "Uncinate processes on the ribs",
        "Tibiotarsus: tibia + proximal tarsals; tarsometatarsus: distal tarsals + metatarsals",
        "Femur near-horizontal; knee does most of the stride work",
        "Toe arrangements",
        [
          "Anisodactyl: 3 forward, 1 back (most birds)",
          "Zygodactyl: 2 and 2 (parrots, woodpeckers, cuckoos); owls and ospreys semi-zygodactyl",
          "Didactyl: ostrich"
        ],
        "Lab: Labs/PoultryAnatomyandPhysiologyPres.pdf; pigeon dissection handout"
      ]
    }),

    /* ------------------------------------------------------------ breathing, heat */
    K.part('p-inside', 'Lungs, heart, heat'),

    K.plate('air', 'Air sacs', {
      min: 5,
      head: { name: 'A lung that doesn\'t move' },
      panels: [I('L38_lungs-Lutz.gif', 'Eleanor Lutz 2014', { crop: [0.27, 0.34, 0.987, 0.642], up: 3 })],
      foot: [{ text: 'Air sacs work as bellows; the lungs barely change size' }, { text: 'Air takes two breaths to pass all the way through', at: 1 }, { text: 'Blood flows across the airflow (crosscurrent exchange)', at: 2 }, { text: 'Air flows one way through the lungs: also in alligators and monitors', at: 3 }],
      side: true,
      notes: [
        "Rigid parabronchial lungs; air sacs act as bellows",
        "Animation: yellow, oxygen-rich; red, carbon dioxide",
        "One breath takes two respiratory cycles",
        "Cross-current exchange: capillaries perpendicular to parabronchial airflow (not countercurrent)",
        [
          "Arterial PO₂ can exceed exhaled PO₂"
        ],
        "Unidirectional flow without air sacs: alligators, monitor lizards (Farmer & Sanders 2010; Schachner et al. 2014)",
        "Uncinate processes: levers for rib and sternal movement",
        "Bar-headed geese: Himalayan migration"
      ]
    }),

    K.grid('heat', 'Heart and heat', {
      min: 5, reveal: 'col',
      head: ['', 'birds', 'mammals'],
      rows: [
        ['4 chambers', 'yes', 'yes, independently'],
        ['aortic arch', 'right', 'left'],
        ['UCP1 brown fat', 'none', 'eutherians'],
        ['heat from', 'muscle: sarcolipin', 'brown fat'],
        ['loop of Henle', 'some nephrons', 'yes']
      ],
      notes: [
        "Crocodylians: both aortic arches; birds: right only",
        "No UCP1 in birds (lost in the reptile stem)",
        "Muscle thermogenesis: ANT-mediated uncoupling; sarcolipin-driven futile Ca²⁺ cycling",
        [
          "Convergent: billfish heater organ (modified extraocular muscle)"
        ],
        "Avian endothermy partly a by-product of large theropod and flight muscles (Legendre & Davesne 2020)",
        "Chick limb mesenchyme + PGC-1α in culture → brown-fat-like cells (Mezentseva et al. 2008)",
        "Kidney: uric acid excreted as a paste; some nephrons with loops of Henle"
      ]
    }),

    /* ------------------------------------------------------------ feeding */
    K.part('p-feed', 'Beak and tongue'),

    K.plate('hyoid', 'Tongue skeleton', {
      min: 4,
      head: { name: 'Tongue skeleton' },
      panels: [
        I('Johnston2014_Fig2_chicken-hyoid.jpg', 'Chicken · Johnston 2014'),
        I('Johnston2014_Fig3_swan-hyoid-horns.jpg', 'Swan · Johnston 2014', { at: 2 }),
        I('Johnston2014_Fig4_kestrel-tongue.jpg', 'Kestrel · Johnston 2014', { at: 3 })
      ],
      foot: [{ text: 'Hyoid: up to 9 bones' }, { text: 'Parrots: muscles inside the tongue', m: 'hb', at: 1 }, { text: 'Woodpeckers and hummingbirds: hyoid horns wrap around the skull', at: 2 }, { text: 'Backward-pointing spikes on the tongue grip prey', at: 3 }],
      notes: [
        "Johnston 2014 (review; after Gardner 1925, Lucas 1895, Homberger)",
        "Hyoid: paraglossal/entoglossum, basihyale, urohyale, ceratobranchiale, epibranchiale",
        "Most birds: extrinsic tongue muscles only; parrots: intrinsic tongue muscles",
        "Woodpeckers and hummingbirds: hyoid horns wrap the braincase",
        [
          "Flickers: horns end at the right nostril",
          "_Picus_: horns loop around the right eye"
        ],
        "Herons: short, low horns",
        "Ducks: lamellae for filtering; kestrels: backward-pointing papillae"
      ]
    }),

    K.plate('humming', 'Hummingbird tongue', {
      min: 2,
      head: { name: 'Hummingbird tongue' },
      panels: [
        I('ph_Archilochus.jpg', '_Archilochus colubris_ · Kent Ross · iNaturalist · CC BY-NC', { label: 'ruby-throated hummingbird' }),
        M('1a4de3fbce9c4dcbbe595abcb9afd49f', SF('Ruby-throated Hummingbird, WY Game and Fish', 'University of Wyoming Libraries'), { label: 'specimen scan', short: 'Ruby-throated hummingbird', aspect: 4 / 3 })
      ],
      foot: [{ text: 'The tongue tip unrolls in the nectar' }, { text: 'Then it springs back and pumps the nectar in', at: 1 }],
      notes: [
        "Forked tongue tip: lamellae unfurl in nectar and trap it by changing shape (Rico-Guevara & Rubega 2011)",
        "Elastic micropump on tongue release (Rico-Guevara et al. 2015)",
        "Not passive capillary filling"
      ]
    }),

    K.plate('kinesis', 'Skull kinesis', {
      min: 2,
      head: { name: 'Cranial kinesis' },
      panels: [
        I('J6_ostrich_cranial_kinesis.gif', '_Struthio camelus_ · OUVC 10636 · Witmer Lab · MorphoSource 000542253'),
        M('ea49d0dd500647cbb4b61ad5ca9e659a', SF('Mallard duck skull joints', 'Holliday Lab'), { label: 'mallard skull joints', short: 'Mallard skull joints', at: 1, aspect: 4 / 3 })
      ],
      foot: [{ text: 'The upper bill swings up on a flexible zone at its base, pushed by the quadrate', at: 1 }],
      legend: SHORTEN,
      notes: [
        "Cranial kinesis: upper bill rotates on a flexible zone at its base as the quadrate swings"
      ]
    }),

    K.plate('gut', 'Gut', {
      min: 2,
      head: { name: 'Gut' },
      panels: [I('ph_Columba.jpg', '_Columba livia_ · Drew T Henderson · iNaturalist · CC BY-NC', { label: 'pigeon: crop milk' })],
      foot: [{ text: 'Crop: stores food in the esophagus' }, { text: 'Glandular stomach (proventriculus) then gizzard', at: 1 }, { text: 'The same two-part stomach as a crocodile', at: 2 }, { text: 'Pigeons feed chicks crop milk, driven by prolactin', at: 3 }],
      notes: [
        "Crop: esophageal storage pouch",
        "Proventriculus: glandular stomach",
        "Gizzard (ventriculus): muscular; grit",
        "Crocodylians: two-chambered stomach, muscular fundic sac (Shaker & Ibrahium 2021)",
        "Crop milk (pigeons, both parents): crop lining, under prolactin (same hormone as mammalian lactation)"
      ]
    }),

    /* ------------------------------------------------------------ voice, brain, reproduction */
    K.part('p-rest', 'Voice, brain, eggs'),

    K.plate('syrinx', 'Syrinx', {
      min: 3,
      head: { name: 'Syrinx' },
      panels: [
        I('ph_Troglodytes.jpg', '_Troglodytes aedon_ · Greg Lasley · iNaturalist · CC BY-NC', { label: 'house wren: an oscine' }),
        I('ph_Steatornis.jpg', '_Steatornis caripensis_ · Aitor · iNaturalist · CC BY', { label: 'oilbird', at: 3 })
      ],
      foot: [{ text: 'Syrinx: the voice box where the trachea splits' }, { text: 'One side per bronchus: two notes at once', at: 1 }, { text: 'Songbirds have many syrinx muscles', m: 'hb', at: 2 }, { text: 'Oilbirds and swiftlets echolocate with clicks', at: 3 }],
      notes: [
        "Syrinx: at the tracheal bifurcation; paired sound sources",
        "Oscines: many intrinsic syringeal muscles; suboscines: few",
        "Echolocation: oilbird (_Steatornis_) and swiftlets (_Aerodramus_)"
      ]
    }),

    K.plate('brain', 'Brain', {
      min: 3,
      head: { name: 'Bird brains' },
      panels: [
        M('f57a647b00654e4cb12392174c804666', SF('Red-winged Blackbird – brain endocast & skull', 'WitmerLab at Ohio University'), { label: 'blackbird brain in its skull', short: 'Blackbird brain', aspect: 4 / 3 }),
        I('ph_Corvus-moneduloides.jpg', '_Corvus moneduloides_ · Donald Davesne · iNaturalist · CC BY', { label: 'New Caledonian crow', at: 3 })
      ],
      foot: [{ text: 'The pallium does the job of our cortex' }, { text: 'Birds have a "prefrontal" region of their own (NCL)', at: 1 }, { text: 'Neurons packed in clusters (nuclei), not layers', at: 2 }, { text: 'More neurons per gram of brain than mammals', at: 3 }],
      notes: [
        "Avian pallium = mammalian cortex (homologous territory); nuclear organization, not layers",
        "Nidopallium caudolaterale: functional analog of prefrontal cortex",
        "Corvid and parrot forebrains: more neurons per gram than primate cortex (Olkowicz et al. 2016, _PNAS_)",
        "New Caledonian crows: hook-tool manufacture (lab and wild)",
        "Japanese crows at traffic lights cracking nuts: anecdotal",
        "Cache-protection experiments: western scrub-jays (Emery & Clayton)"
      ]
    }),

    K.plate('repro', 'Reproduction', {
      min: 4,
      head: { name: 'Reproduction' },
      panels: [
        I('ph_Apteryx.jpg', '_Apteryx australis_ · Genevieve Early · iNaturalist · CC BY', { label: 'kiwi', at: 3 }),
        I('ph_Anas.jpg', '_Anas platyrhynchos_ · Kyle Tansley · iNaturalist · CC BY-NC', { label: 'precocial ducklings' })
      ],
      foot: [{ text: 'Only the left ovary works' }, { text: 'A phallus only in palaeognaths, ducks and a few others', at: 1 }, { text: 'Chicken embryos start a phallus, then lose it', at: 2 }, { text: 'A kiwi egg is ~20% of the mother\'s mass', at: 3 }],
      notes: [
        "Right ovary and oviduct regress; left only",
        "Phallus: absent in most birds (cloacal contact)",
        [
          "Present, lymphatic erection: palaeognaths, Anseriformes, some galliforms (cracids)",
          "Chickens: phallus forms then regresses by _Bmp4_-mediated cell death; blocking it restores growth (Herrera et al. 2013)"
        ],
        "Ducks: counter-spiralling vaginae with blind pouches",
        "Kiwi egg: ~20% of female body mass",
        "Altricial vs. precocial young; grebes carry chicks on the back"
      ]
    }),

    /* ------------------------------------------------------------ review */
    K.clues('giveaway', 'Key traits for identification', {
      min: 4,
      rows: [
        { c: ['archosaur', 'toothless beak', 'furcula', 'carpometacarpus', 'pygostyle'], a: 'Aves' },
        { c: ['palaeognathous palate', 'keel', 'flies'], a: 'tinamou', more: true },
        { c: ['lamellate bill', 'webbed feet'], a: 'Anseriformes', more: true },
        { c: ['hyoid horns around the skull'], a: 'woodpecker or hummingbird', more: true },
        { c: ['zygodactyl', 'intrinsic tongue muscles', 'hooked bill'], a: 'parrot', more: true },
        { c: ['right aortic arch', 'air sacs', 'syrinx'], a: 'bird, not mammal' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 1,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['ostrich', 'chicken', 'loon', 'peacock', 'mallard', 'parrot', 'goose', 'pelican', 'kookaburra', 'crow', 'tyrant flycatcher'].map((text) => ({ text })),
      notes: [
        "11 tips · 10 nodes",
        "Answer on the next slide"
      ]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 3, src: PRACTICE,
      steps: [{}, { hi: ['Galloanserae'] }, { hi: ['Neoaves'] }],
      notes: [
        "Loon + pelican (Phaethoquornithes); kookaburra with parrots + passerines (Telluraves) (Stiller et al. 2024)",
        "Course tree (jonsmitchell.com/phylo) leaves Neoaves unresolved",
        "Order inside Neoaves: shown for context"
      ]
    }),

    K.models('models', '3D models', { notes: [
                                    "All 3D models in the deck, live (Sketchfab; needs the network)"
                                  ] })
  ];

  window.DECK = { title: 'Aves', session: 50, minutes: 55, segments };
})();
