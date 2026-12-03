/* Lecture 1 of 5: Caudata. From lectures/outlines/L1_Caudata.md in the comparative repo.
 * On screen: clade names, anatomy, a few numbers. Everything else is in notes (S). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, SF = K.sf;
  const MS = (spec, id) => `${spec} · oVert · MorphoSource ${id}`;
  const SHORTEN = '*red* = shortening';

  const CAUDATA = `
Caudata
  Cryptobranchoidea
    Cryptobranchidae | hellbender, _Andrias_
    Hynobiidae | Asian salamanders
  Diadectosalamandroidei
    Sirenidae | sirens
    Salamandroidea
      .
        Salamandridae | newts
        .
          Ambystomatidae | mole salamanders, axolotl
          Dicamptodontidae | Pacific giant salamanders
      .
        Proteidae | mudpuppy, olm
        .
          Rhyacotritonidae | torrent salamanders
          .
            Amphiumidae | amphiumas
            Plethodontidae | lungless salamanders`;
  const at = (hi) => ({ src: CAUDATA, hi });

  const PRACTICE = `
Gnathostomata
  shark
  .
    lizard
    Lissamphibia
      caecilian
      Batrachia
        Anura
          _Ascaphus_
          .
            midwife toad
            tree frog
        Caudata
          hellbender
          .
            siren
            Salamandroidea
              newt
              .
                mudpuppy
                red-backed salamander`;

  const segments = [
    K.cover('Caudata', {
      sub: 'Urodela · salamanders',
      pic: 'img/ph_Cryptobranchus.jpg', cap: '_Cryptobranchus alleganiensis_, the hellbender · Dominic · iNaturalist · CC BY',
      notes: [
        "Caudata (_cauda_, tail) = Urodela (_oura_, tail + _dēlos_, visible)"
      ]
    }),

    K.plate('hook', '_Homo diluvii testis_', {
      min: 2.5,
      head: { name: '_Homo diluvii testis_', facts: 'Scheuchzer 1726' },
      panels: [
        I('ph_Andrias-holotype.jpg', 'The holotype, Teylers Museum · Ghedoghedo · Wikimedia Commons · CC BY-SA 4.0'),
        I('ph_Andrias.jpg', '_Andrias japonicus_ · Lada Malek · iNaturalist · CC BY-NC', { label: '_Andrias_ today', at: 2 })
      ],
      foot: [{ text: '1726: described as a man who drowned in Noah\'s flood', at: 0 }, { text: 'c. 1811: Cuvier shows it is a giant salamander', at: 1 }, { text: '_Andrias_ is still alive: up to 5½ feet and 50 pounds', at: 2 }],
      notes: [
        "1726: Scheuchzer, _Homo diluvii testis_ (\"man, witness of the Flood\"); Miocene slab from Öhningen, Germany",
        "c. 1811: Cuvier identifies it as a giant salamander",
        "Genus _Andrias_: living in China and Japan; Miocene fossils in Europe (formerly across Laurasia)",
        "Photo: _Andrias japonicus_ (Japanese giant salamander), to ~1.4 m"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 2, root: 'Vertebrata', to: 'Caudata',
      steps: [{}, { hi: ['Tetrapoda'] }, { hi: ['Lissamphibia'] }, { hi: ['Batrachia'] }, { hi: ['Caudata'] }],
      notes: [
        "Batrachia (_batrachos_, frog) = Caudata + Anura; Gymnophiona (caecilians) = outgroup",
        "Salamandroidea: large clade; Salamandridae: newts only",
        "~800+ species (AmphibiaWeb)",
        [
          "~half of the diversity: southeastern US and Appalachia"
        ]
      ]
    }),

    K.plate('bodyplan', 'Trunk muscles', {
      min: 2.5,
      head: { name: 'Epaxials and hypaxials', facts: 'three lissamphibians' },
      panels: [
        I('OReilly2000_Fig1_epaxial-muscles-3-lissamphibians.jpg', "O'Reilly, Summers & Ritter 2000", { label: 'salamander · caecilian · frog', m: 'epax' }),
        SF('1484d32a04374e3d9cd718c0625d622f', '"Muscles of an adult Ambystoma mexicanum" · GigaScience · Sketchfab · CC BY', { label: 'axolotl: head muscles', short: 'Axolotl head muscles', at: 1 })
      ],
      foot: [
        { text: 'Epaxials: above the horizontal septum, nerves from the dorsal rami', m: 'epax' },
        { text: 'Hypaxials: below the septum, in 3 layers, nerves from the ventral rami', m: 'hypax', at: 1 },
        { text: 'On land, the hypaxials keep the trunk from twisting', m: 'hypax', at: 2 }
      ],
      notes: [
        "Generalized tetrapod body: sprawling limbs, lateral undulation, cutaneous respiration",
        "Epaxials (dorsal rami): dorsalis trunci, interspinalis, intertransversarii",
        "Hypaxials (ventral rami): subvertebralis + three sheets",
        [
          "External oblique (often two sheets), internal oblique, transversus"
        ],
        "Hypaxials on land: resist long-axis torsion of the trunk",
        "3D model: axolotl craniofacial muscles from microCT (Tesarova et al. 2022, GigaScience); head only"
      ]
    }),

    K.plate('waves', 'Swim and walk', {
      min: 2.5,
      head: { name: 'Swimming vs. walking' },
      panels: [
        I('A1_salamander_swim_traveling.gif', '_Cryptobranchus_, dorsal · ' + MS('UF Herp 88726', '000036424'), { label: 'traveling wave' }),
        I('A1_salamander_walk_standing.gif', '_Cryptobranchus_, dorsal · ' + MS('UF Herp 88726', '000036424'), { label: 'standing wave', at: 1 })
      ],
      legend: SHORTEN,
      notes: [
        "Water: traveling wave, head to tail, amplitude increasing toward the tail",
        "Land: standing wave; lateral flexion of the trunk with girdles as nodes",
        "Standing-wave lateral flexion: also in early tetrapods and lizards; reduced in mammals and birds; absent in turtles"
      ]
    }),

    K.tree('tree', 'Caudata', {
      min: 5, src: CAUDATA, subs: true,
      steps: [{}, { hi: ['Cryptobranchoidea'] }, { hi: ['Salamandroidea'] }],
      marks: [{ on: 'Cryptobranchoidea', text: 'external fertilization', at: 1 }, { on: 'Salamandroidea', text: 'spermatophore', at: 2 }],
      notes: [
        "Topology: Hime et al. 2021 (Syst. Biol. 70:49), 220 nuclear loci; same as Pyron & Wiens 2011",
        [
          "Cryptobranchoidea (Cryptobranchidae + Hynobiidae) sister to all others",
          "Sirenidae sister to Salamandroidea",
          "Salamandroidea: (Salamandridae + (Ambystomatidae + Dicamptodontidae)) + (Proteidae + (Rhyacotritonidae + (Amphiumidae + Plethodontidae)))"
        ],
        "Fertilization",
        [
          "Cryptobranchoidea: external (hellbender males guard a nest cavity)",
          "Salamandroidea: internal, by spermatophore; no intromittent organ",
          "Sirenidae: poorly known; no spermatophore found"
        ],
        "Amphibian fertilization: caecilians internal (phallodeum); frogs external except _Ascaphus_"
      ]
    }),

    K.part('p-tour', 'Clades'),

    K.plate('crypto', 'Cryptobranchidae', {
      min: 2.5, mini: at('Cryptobranchidae'),
      head: { name: 'Cryptobranchidae', facts: '_Andrias_ · _Cryptobranchus_' },
      panels: [
        I('ph_Cryptobranchus-hand.jpg', '_Cryptobranchus alleganiensis_ · Jance S Carter · iNaturalist · CC BY-NC', { label: 'hellbender: skin folds' }),
        SF('879fc03673e84b00a788290ca835ae4e', '_Andrias japonicus_ FMNH 31356 · Blackburn Lab · Sketchfab', { label: '_Andrias_ skeleton', short: '_Andrias_ skeleton', at: 1, aspect: 16 / 10 })
      ],
      foot: [{ text: 'Adults keep one pair of gill slits (cryptobranch: "hidden gills")' }, { text: 'Only in China and Japan, and the Appalachians and Ozarks', at: 1 }],
      notes: [
        "_kryptos_ hidden + _branchia_ gill",
        "_Andrias_: to ~1.8 m; several species (_A. sligoi_, 2019); wild populations largely farm-admixed",
        "_Cryptobranchus alleganiensis_ (hellbender): ~70 cm; cold fast streams, Appalachia and Ozarks",
        [
          "Gas exchange mostly through folded lateral skin"
        ],
        "Adults: gills lost; one pair of gill slits retained (Iordansky 2001)",
        "Distribution: eastern Asia + eastern North America (cf. paddlefish, _Alligator_)"
      ]
    }),

    K.plate('hyno', 'Hynobiidae', {
      min: 1.5, mini: at('Hynobiidae'),
      head: { name: 'Hynobiidae', facts: 'Asia' },
      panels: [
        SF('31cd72d784ae4190b1b05f2cf0a72613', '_Hynobius nebulosus_, live scan · ffish.asia / floraZia · Sketchfab · CC0', { label: '_Hynobius_', short: '_Hynobius_, live scan', aspect: 16 / 10 }),
        I('ph_Onychodactylus.jpg', '_O. fischeri_ · Alexander A. Fomichev · iNaturalist · CC BY', { label: '_Onychodactylus_: lungless', at: 1 }),
        I('ph_Salamandrella.jpg', '_Salamandrella keyserlingii_ · Ilya Filippov · iNaturalist · CC BY', { label: '_Salamandrella_: freezes solid and survives', at: 2 })
      ],
      foot: [{ text: 'External fertilization' }, { text: 'Lungs, except _Onychodactylus_: it breathes only through its skin' }],
      notes: [
        "~90 species; Asia",
        "External fertilization",
        "Lunged except _Onychodactylus_ (lungless, convergent with plethodontids; Lewis & Hanken 2017)",
        "_Salamandrella keyserlingii_: freeze tolerant to about −35 °C; glycerol as cryoprotectant",
        "3D model: photogrammetry of a live clouded salamander"
      ]
    }),

    K.plate('siren', 'Sirenidae', {
      min: 2, mini: at('Sirenidae'),
      head: { name: 'Sirenidae', facts: '_Siren_ · _Pseudobranchus_' },
      panels: [
        I('ph_Siren.jpg', '_Siren reticulata_ · Daniel Folds · iNaturalist · CC BY-NC', { label: 'external gills, forelimbs only' }),
        SF('f258d5a50e8d448ab1ccb6830ae28cf0', '"Lesser Siren Skeleton" · Blackburn Lab · Sketchfab', { label: 'no hind limbs, no pelvis', short: '_Siren_ skeleton', aspect: 16 / 10 })
      ],
      foot: [{ text: 'Keratin (horny) beak' }, { text: 'Three pairs of gill slits' }, { text: 'Front legs only: no hind legs, no pelvis', at: 1 }],
      notes: [
        "SE US (lesser siren to the Great Lakes and NE Mexico); permanently gilled",
        "Keratinous beak on a toothless premaxilla (Iordansky 2001)",
        "Three pairs of gill slits",
        "No hind limbs, no pelvic girdle; small forelimbs",
        "No prefrontals (also proteids): bones that ossify at metamorphosis",
        "Aestivation in a mucus cocoon",
        "Photo: reticulated siren (_Siren reticulata_), described 2018"
      ]
    }),

    K.plate('newt', 'Salamandridae', {
      min: 2.5, mini: at('Salamandridae'),
      head: { name: 'Salamandridae', facts: 'newts · true salamanders' },
      panels: [
        I('ph_eft.jpg', 'Red eft · Judy Gallagher · CC BY 2.0', { label: 'keratinized skin' }),
        I('ph_Notophthalmus.jpg', '_Notophthalmus viridescens_', { label: 'aquatic adult' }),
        I('Wu2012_Fig5_Pachytriton-skull-frontosquamosal-arch.jpg', 'Wu, Wang & Hanken 2012', { label: 'frontosquamosal arch', at: 1 }),
        I('ph_newt-larva.jpg', 'eastern newt larva · Brian Gratwicke · iNaturalist · CC BY', { label: 'larva', at: 2 })
      ],
      foot: [{ text: 'Three stages: larva in the water → eft on land → adult back in the water', at: 2 }],
      notes: [
        "Keratinized, rough skin; desiccation-resistant",
        "Life cycle: aquatic larva → terrestrial eft → aquatic adult",
        "Frontosquamosal arch: bony bridge over the orbit (Wu, Wang & Hanken 2012)",
        [
          "Jugal absent, as in other salamanders"
        ],
        "_Salamandra_ (fire salamander): a salamandrid; \"newt\" in the narrow sense = pleurodelines",
        "Aquatic-adult photo: 2022 slides; source not recorded"
      ]
    }),

    /* ------------------------------------------------------------ skull */

    K.plate('ambystoma', 'Ambystomatidae', {
      min: 2, mini: at('Ambystomatidae'),
      head: { name: 'Ambystomatidae', facts: 'mole salamanders · axolotl' },
      panels: [
        I('ph_Ambystoma-tigrinum.jpg', '_A. mavortium_ · Yinan Li · iNaturalist · CC BY-NC', { label: 'tiger' }),
        I('ph_Ambystoma-opacum.jpg', '_A. opacum_ · Max Olson · iNaturalist · CC BY-NC', { label: 'marbled' }),
        I('ph_axolotl.jpg', '_A. mexicanum_, wild type · Juan Cruzado Cortés · iNaturalist · CC BY-SA', { label: 'axolotl' }),
        I('ph_Ambystoma-laterale.jpg', '_A. laterale_ · Nick Tepper · iNaturalist · CC BY-NC', { label: 'blue-spotted', at: 1 })
      ],
      foot: [{ text: 'Lay eggs in vernal pools, which have no fish' }, { text: 'Unisexual _Ambystoma_: all-female hybrids', at: 1 }, { text: 'Kleptogenesis: they use sperm from other species, and usually throw the genes away', at: 1 }],
      notes: [
        "Ambystomatidae: North America; mole salamanders; fossorial adults",
        "Breed in vernal pools; early breeding vs. freezing risk; late breeding vs. predation by earlier larvae and odonates",
        "Unisexual _Ambystoma_: all-female polyploid lineage, ~5 Myr (Bogart et al.)",
        [
          "Kleptogenesis: incorporate sperm genomes, mainly from blue-spotted and Jefferson salamanders"
        ],
        "Photo: _A. mavortium_ (barred tiger salamander), western split from _A. tigrinum_",
        "Axolotl: wild-type dark; pink = laboratory line"
      ]
    }),

    K.plate('dicampto', 'Dicamptodontidae', {
      min: 0.5, mini: at('Dicamptodontidae'),
      head: { name: 'Dicamptodontidae', facts: 'Pacific giant salamanders' },
      panels: [I('ph_Dicamptodon.jpg', '_D. tenebrosus_ · Tony Iwane · iNaturalist · CC BY-NC'), I('ph_Dicamptodon-stream.jpg', '_Dicamptodon_ larva · Todd Pierson')],
      foot: [{ text: 'Some metamorphose, some stay paedomorphic, depending on the stream (facultative paedomorphs)' }],
      notes: [
        "_Dicamptodon_: Pacific Northwest; adults to ~35 cm; vocalize",
        "Facultative paedomorphosis in some species"
      ]
    }),

    K.plate('proteid', 'Proteidae', {
      min: 2, mini: at('Proteidae'),
      head: { name: 'Proteidae', facts: '_Necturus_ · _Proteus_' },
      panels: [
        I('ph_Necturus.jpg', '_Necturus maculosus_ · Matt Keevil · iNaturalist · CC BY-NC', { label: 'mudpuppy' }),
        I('ph_Proteus.jpg', '_Proteus anguinus_', { label: 'olm' }),
        SF('c04e618ff93b4af18b0113f159503ed7', '"Necturus Skull (Labeled)" by jdb56 · Sketchfab · CC BY', { short: '_Necturus_ skull', at: 1, aspect: 1 }),
        I('Bauer1997_Fig3_Necturus-depressors.jpg', 'Bauer 1997', { label: 'ceratomandibularis: a jaw opener', m: 'a2', at: 2 })
      ],
      foot: [{ text: 'Two pairs of gill slits' }, { text: 'Three ceratobranchials' }],
      notes: [
        "_Necturus_ (mudpuppy): eastern North America; _Proteus_ (olm): Dinaric karst caves, SE Europe",
        "Two pairs of gill slits; three ceratobranchials",
        "Opisthotic separate from exoccipital: larval condition (Iordansky 2001)",
        "_Necturus_: complex ceratomandibularis, proteid autapomorphy (Bauer 1997)",
        "Olm: depigmented, eyes under the skin; predicted lifespan >100 years (Voituron et al. 2011)",
        "Olm photo: 2022 slides; source not recorded"
      ]
    }),

    K.plate('rhyaco', 'Rhyacotritonidae', {
      min: 0.5, mini: at('Rhyacotritonidae'),
      head: { name: 'Rhyacotritonidae', facts: 'Pacific Northwest' },
      panels: [I('ph_Rhyacotriton.jpg', '_R. kezeri_ · corndog · iNaturalist · CC BY-NC'), I('ph_Rhyacotriton-b.jpg', '_R. variegatus_ · spencer_riffle · iNaturalist · CC BY-NC')],
      foot: [{ text: 'Four species, Pacific Northwest' }, { text: 'Never paedomorphic' }],
      notes: [
        "Rhyacotritonidae (torrent salamanders): 4 species; Pacific Northwest",
        "Cold seeps and splash zones of small streams",
        "No paedomorphic species"
      ]
    }),

    K.plate('amphiuma', 'Amphiumidae', {
      min: 2, mini: at('Amphiumidae'),
      head: { name: 'Amphiumidae', facts: '_Amphiuma_' },
      panels: [
        I('ph_Amphiuma-limb.jpg', '_Amphiuma means_ · Clint Gibson · iNaturalist · CC BY-NC', { label: '_A. means_: 2 toes' }),
        SF('95e31f7b5cc14c8fbcc71cecd6e18ac8', '"Two-Toed Amphiuma, Amphiumidae" · Florida Museum · Sketchfab', { short: '_Amphiuma_', aspect: 16 / 10 }),
        I('Iordansky2001_Fig1_Amphiuma-skull.jpg', 'Iordansky 2001', { label: 'temporal crest', at: 1 })
      ],
      foot: [{ text: 'Tell the species apart by toe count: 1, 2 or 3' }, { text: 'Adults keep the larval jaw opener (ceratomandibularis)', m: 'a2', at: 2 }],
      notes: [
        "Three species, SE US; to ~1.2 m",
        [
          "_A. pholeter_ (1 toe), _A. means_ (2 toes), _A. tridactylum_ (3 toes)"
        ],
        "Four tiny limbs; one pair of gill slits; no external gills",
        "Females coil around their eggs",
        "Adult-type skull: temporal crest; pinnate adductors over a parietal \"pulley\" (Iordansky 2001)",
        "Larval ceratomandibularis retained in adults (Bauer 1997)"
      ]
    }),

    K.plate('pletho', 'Plethodontidae', {
      min: 3, mini: at('Plethodontidae'),
      head: { name: 'Plethodontidae', facts: 'lungless salamanders' },
      panels: [
        I('ph_Plethodon-yonahlossee.jpg', '_Plethodon yonahlossee_ · Ty Smith · iNaturalist · CC BY-NC', { label: 'no lungs' }),
        I('ph_Eurycea-cirri.jpg', '_Eurycea_, males', { label: 'nasolabial grooves and cirri: smell the trail', at: 1 }),
        I('ph_Plethodon-courtship.jpg', '_Plethodon_ courtship', { label: 'mental gland: courtship scent', at: 1 }),
        I('ph_Plethodon-eggs.jpg', '_Plethodon_ · davehuth.com', { label: 'direct development: hatch as tiny adults', at: 2 })
      ],
      notes: [
        "Plethodontidae: most species-rich salamander family; lungless",
        "Highest diversity: Mexico and Central America; also Appalachia, Amazonia, _Speleomantes_ (Europe), _Karsenia_ (Korea)",
        "Most species: direct development; terrestrial eggs, often guarded by the female",
        "Nasolabial groove: lip to nostril; delivers chemicals to the vomeronasal organ; family synapomorphy",
        "Cirri: downward extensions of the groove in males of some genera (_Eurycea_); do not contain the vomeronasal organ",
        "Courtship: tail-straddling walk; mental (chin) gland pheromone delivered to the female; single spermatophore",
        "Biomass: Hubbard Brook salamander biomass ≈ small mammals and > breeding birds (Burton & Likens 1975)",
        "Cirri and courtship photos: 2022 slides, sources not recorded; egg photo: davehuth.com, licence unknown"
      ]
    }),

    K.part('p-skull', 'Skull'),

    K.plate('schoch', 'Skull bone loss', {
      min: 3,
      head: { name: 'Temnospondyl → batrachian' },
      panels: [
        I('Schoch2014_Fig1_temnospondyl-to-batrachian-skull.jpg', 'Schoch 2014'),
        I('Schoch2014_Fig4_jaw-muscles-open-skull.jpg', 'Schoch 2014', { at: 3 })
      ],
      foot: [
        { text: 'Salamanders keep 19 of the 41 dermal skull bones' },
        { text: 'The bones that ossified last (jugal…) never form', at: 1 },
        { text: 'Some bones fuse instead of disappearing', at: 2 }
      ],
      side: true,
      notes: [
        "Schoch 2014: batrachian skulls keep ~19 of 41 temnospondyl dermal bones",
        "Never present: postfrontal, postorbital, jugal, tabular, ectopterygoid",
        [
          "The last to ossify in branchiosaurid temnospondyls: truncated ossification sequence"
        ],
        "Fused, not lost",
        [
          "Salamander \"parietal\" = parietal + postparietal",
          "Salamander \"squamosal\" = squamosal + supratemporal"
        ],
        "Palatopterygoid: toothed larval compound bone; anterior part resorbed at metamorphosis",
        "Gymnokrotaphy: cheek open into the orbit; adductors bulge through (Fig. 4)"
      ]
    }),

    K.plate('idskull', 'Salamander skull', {
      min: 2.5,
      head: { name: 'Salamander skull', facts: '_Ambystoma_ · _Dicamptodon_' },
      panels: [
        SF('d1f2a430dd8c45ce8708d3debcbe0ba8', '"Spotted Salamander Skull Anatomy" · Blackburn Lab · Sketchfab', { label: 'bones coloured', short: 'Spotted salamander skull', aspect: 16 / 10 }),
        I('CT_Dicamptodon-skull.jpg', '_Dicamptodon ensatus_ · DigiMorph', { at: 1 })
      ],
      foot: [{ text: 'No jugal' }, { text: 'Open cheek: no bone joins the maxilla and squamosal' }, { text: 'Two occipital condyles', at: 1 }, { text: 'Pedicellate teeth', at: 2 }, { text: 'Teeth on the vomer', at: 2 }, { text: 'Huge hyoid (hyobranchial) bones', at: 3 }],
      notes: [
        "No jugal; cheek open into the orbit",
        "Two occipital condyles (also mammals)",
        "Pedicellate teeth on upper and lower jaws (most frogs: upper only)",
        "Vomerine teeth",
        "Large hyobranchial skeleton in gilled forms",
        "3D model: spotted salamander (_Ambystoma maculatum_) skull"
      ]
    }),

    K.plate('eurycea', '_Eurycea rathbuni_', {
      min: 1.5,
      head: { name: '_Eurycea rathbuni_', facts: 'Texas blind salamander' },
      panels: [I('Clemen2009_Fig1_Eurycea-rathbuni-skull.jpg', 'Clemen, Sever & Greven 2009')],
      foot: [{ text: 'No maxillae' }, { text: '47–49 teeth on the premaxilla' }, { text: '~85 teeth on the dentary' }],
      side: true,
      notes: [
        "_Eurycea rathbuni_ (Texas blind salamander): broad, flat skull",
        "No maxillae; 47–49 premaxillary teeth; ~85 dentary teeth; single rows",
        "Pedicel dividing zone barely forms: teeth not fully pedicellate"
      ]
    }),

    /* ------------------------------------------------------------ jaws */
    K.part('p-jaw', 'Opening and closing the jaw'),

    K.plate('openers', 'Jaw openers', {
      min: 2.5,
      head: { name: 'Jaw openers', facts: 'second arch' },
      panels: [
        I('J1_salamander_jaw.gif', '_Plethodon glutinosus_ · ' + MS('UF Herp 3183', '000116731')),
        I('Bauer1997_Fig1_Triturus-larva-depressors.jpg', 'Larval _Triturus_ · Bauer 1997', { at: 2 })
      ],
      foot: [{ text: 'Adductor mandibulae closes the jaw', m: 'a1' }, { text: 'Depressor mandibulae opens it', m: 'a2', at: 1 }, { text: 'Ceratomandibularis opens it too', m: 'a2', at: 2 }],
      legend: SHORTEN,
      notes: [
        "Adductor mandibulae (arch 1, CN V3): inserts in front of the jaw joint; closes",
        "Depressor mandibulae (arch 2, CN VII): inserts on the retroarticular process behind the joint; opens",
        "Ceratomandibularis (arch 2, CN VII): ceratohyal → mandible; opens; larvae and paedomorphs",
        "DM and CM: ramus jugularis of VII (Bauer 1997)",
        "DM single in most adults; anterior + posterior parts in bolitoglossine plethodontids and _Amphiuma_"
      ]
    }),

    K.plate('desmog', '_Desmognathus_', {
      min: 3.5,
      head: { name: '_Desmognathus_' },
      panels: [
        I('ph_Desmognathus.jpg', '_D. amphileucus_ · Zach Lim · iNaturalist · CC BY-NC'),
        I('Deban2017_Fig1_desmognathus-QP-muscle.jpg', 'Deban & Richardson 2017', { label: 'quadratopectoralis: a piece split off the interhyoideus', m: 'a2', at: 1 }),
        I('Deban2017_Fig4_head-flexion-AM-ligament.jpg', 'Deban & Richardson 2017', { label: 'atlantomandibular ligament: atlas to lower jaw', at: 2 })
      ],
      foot: [{ text: 'Stalked occipital condyles: the head lifts without moving the neck', at: 3 }],
      notes: [
        "_Desmognathus_ (dusky salamanders): stream-side plethodontids; wedge under rocks; thick neck",
        "Opens the mouth by raising the skull",
        "Quadratopectoralis (QP): derived from the interhyoideus (CN VII); quadrate → pectoral girdle",
        "Atlanto-mandibular ligament: atlas → trochlea on the otic–parietal region → lower jaw",
        [
          "Head flexion tightens the ligament and closes the jaw"
        ],
        "Stalked occipital condyles: shorten the out-lever as the head flexes",
        "Deban & Richardson 2017, Fig. 4: raised, resting and flexed head positions"
      ]
    }),

    K.plate('bite', 'Head-flexion biting', {
      min: 2.5,
      head: { name: 'Head-flexion biting', facts: '_Desmognathus_' },
      panels: [
        I('J2_desmognathine_head_flexion_bite.gif', 'Schematic on _Plethodon glutinosus_ · ' + MS('UF Herp 3183', '000116731')),
        I('Deban2017_Fig7_bite-force-traces.jpg', 'Deban & Richardson 2017', { at: 1 })
      ],
      foot: [{ text: 'Quadratopectoralis supplies 73–85% of the bite force', m: 'a2', at: 1 }, { text: 'Bites ~13× harder than a _Pseudotriton_ the same size', at: 2 }, { text: 'Caecilians also close the jaw with a 2nd-arch muscle', m: 'a2', at: 3 }],
      legend: SHORTEN,
      notes: [
        "QP: 73% of bite moment at rest, 85% with head flexed",
        "Indirect route: ~5× the force of the three jaw levators combined",
        "_D. quadramaculatus_: mean 8.2 N, max 14.3 N; ~13× a same-sized _Pseudotriton_; comparable _Anolis_ ~11 N",
        "Context: burrowing and wedging favor a narrow head without bulky dorsal adductors",
        "Caecilians: interhyoideus posterior on the retroarticular process closes the jaw; homologous to QP (Deban & Richardson)"
      ]
    }),

    K.plate('paedo', 'Paedomorphic jaws', {
      min: 3,
      head: { name: 'Paedomorphic jaws' },
      panels: [
        I('Iordansky2001_Fig3_axolotl-jaw-muscles.jpg', 'Iordansky 2001', { label: 'axolotl' }),
        I('Iordansky2001_Fig2_Amphiuma-jaw-muscles.jpg', 'Iordansky 2001', { label: '_Amphiuma_', at: 1 })
      ],
      notes: [
        "Iordansky 2001: paedomorphic jaws ≠ enlarged larval jaws",
        [
          "Axolotl: simple adductors",
          "_Amphiuma_: complex pinnate adductors"
        ],
        "Neoteny: thyroid signal blocked physiologically; evolved paedomorphosis: fixed in the lineage"
      ]
    }),

    K.grid('paedo-t', 'Larval, adult, specialized', {
      min: 2, reveal: 'row',
      head: ['', 'larval', 'adult', 'specialized'],
      rows: [['_Siren_', '18', '8', '9'], ['_Amphiuma_', '6', '21', '9'], ['_Andrias_', '3', '23', '3'], ['axolotl', '12', '10', '*0*']],
      notes: [
        "Iordansky 2001 character tallies (_Andrias_ listed as _Megalobatrachus_)",
        "Axolotl: no specialized characters",
        "Hyobranchial skeleton larval in all perennibranchiates",
        "Ceratobranchials",
        [
          "4: _Siren_, cryptobranchids, _Amphiuma_, axolotl",
          "3: proteids",
          "1–2: metamorphosed salamanders"
        ]
      ]
    }),

    /* ------------------------------------------------------------ feeding, breathing */
    K.part('p-feed', 'Tongue, throat, heart'),

    K.plate('suction', 'Suction', {
      min: 2.5,
      head: { name: '_Pachytriton_', facts: 'suction feeding' },
      panels: [I('Wu2012_Fig9-10_Pachytriton-hyobranchial.jpg', 'Wu, Wang & Hanken 2012')],
      foot: [{ text: 'Basibranchial is bone, not cartilage' }, { text: 'Ceratobranchial 2 is bone, not cartilage' }, { text: 'Bowed epibranchial pulls forward and down to open the throat', at: 1 }],
      side: true,
      notes: [
        "_Pachytriton_ (Chinese stout newts): aquatic suction feeders",
        "Ossified basibranchial and ceratobranchial 2 (cartilaginous in terrestrial salamanders)",
        "Bowed epibranchial wraps the neck; pulled anteroventrally to expand the buccal cavity",
        "X-ray: ceratobranchials in yellow"
      ]
    }),

    K.plate('ballistic', 'Ballistic tongues', {
      min: 2.5,
      head: { name: 'Ballistic tongues', facts: 'bolitoglossine plethodontids' },
      panels: [
        I('ph_Bolitoglossa.jpg', '_Bolitoglossa splendida_ · Wouter Beukema · iNaturalist · CC BY', { label: 'bolitoglossine' }),
        I('fig_tongue-projection.jpg', 'tongue skeleton, 0–6 ms', { label: 'subarcualis rectus fires the tongue out', m: 'a3' }),
        I('ph_Hydromantes-tongue.jpg', '_Hydromantes_', { label: 'elastic recoil: the fastest motion of any vertebrate', at: 1 })
      ],
      foot: [{ text: 'Rectus cervicis reels the tongue back in', m: 'hb', at: 2 }],
      notes: [
        "Bolitoglossines (_Bolitoglossa_, _Hydromantes_): projectile tongues",
        "Subarcualis rectus (arch 3, CN IX): spirals around the epibranchials; squeezes them forward",
        [
          "Homolog: stylopharyngeus"
        ],
        "Elastic recoil of collagen in the muscle sheath; power output exceeds muscle alone (Deban et al. 2007)",
        "Rectus cervicis: retracts the tongue",
        "Among the most powerful movements (power per unit mass) measured in vertebrates; not the fastest",
        "Progenesis: fully webbed, pad-like feet",
        "_Bolitoglossa_: \"mushroom tongue\"",
        "Video: youtube.com/watch?v=Fu8zrLCxiH8",
        "0–6 ms figure and _Hydromantes_ photo: 2022 slides; sources not recorded (figure resembles Deban et al.)"
      ]
    }),

    K.plate('septum', 'Atrial septum', {
      min: 4,
      head: { name: 'Lungs and the atrial septum' },
      panels: [
        I('LewisHanken2017_Fig1_atrial-septum-schematic.jpg', 'Lewis & Hanken 2017', { label: 'AS1 · AS2' }),
        I('LewisHanken2017_Fig5_lunged-vs-lungless-atrium.jpg', 'Lewis & Hanken 2017', { label: 'lunged vs. lungless', at: 1 })
      ],
      foot: [{ text: 'Lungless salamanders lose part of the wall between the atria (AS2)', at: 2 }, { text: 'No pulmonary vein: no lungs to drain', at: 3 }],
      notes: [
        "Lungless salamanders: cutaneous + buccopharyngeal gas exchange",
        "Atrial septa (Lewis & Hanken 2017)",
        [
          "AS1: ~45° to the sagittal plane",
          "AS2: dorsoventral; dorsal wall of the left atrium",
          "Cryptobranchids, hynobiids: both"
        ],
        "Plethodontids: AS2 never forms; _Onychodactylus_ (lungless) also lacks AS2: two convergent losses",
        "Plethodontids: no pulmonary vein, no spiral valve",
        "Mammals: part of the atrial septum (dorsal mesenchymal protrusion) induced by the pulmonary vein",
        "Human atrial septal defects: Holt–Oram syndrome (_TBX5_)"
      ]
    }),

    K.plate('boundary', 'Head–trunk boundary', {
      min: 3,
      head: { name: 'Head–trunk boundary' },
      panels: [I('Sefton2016_Fig6_head-trunk-boundary.jpg', 'Sefton, Bhullar, Mohaddes & Hanken 2016')],
      foot: [{ text: 'Cucullaris becomes the trapezius', m: 'a3' }, { text: 'It grows from head mesoderm beside somites 1–3', at: 1 }],
      side: true,
      notes: [
        "Sefton et al. 2016: GFP grafts, axolotl",
        "Cucullaris (→ trapezius, sternocleidomastoid; CN XI) and posterior gill levators: from unsegmented cranial mesoderm beside somites 1–3",
        "Somite 3: posterior limit of head mesoderm",
        "Axolotl vs. chicken schematic"
      ]
    }),

    K.grid('nerves', 'Nerves and arches', {
      min: 3, reveal: 'row',
      head: ['', 'nerve', 'muscles'],
      rows: [
        ['1st arch', 'V₃', 'adductor mandibulae · intermandibularis'],
        ['2nd arch', 'VII', 'depressor mandibulae · interhyoideus · QP · sphincter colli'],
        ['3rd arch', 'IX', 'subarcualis rectus']
      ],
      notes: [
        "CN V: V1, V2 sensory; V3 sensory + motor",
        "CN VII branches: ophthalmicus and buccalis (lateral line); palatinus; hyomandibularis → mandibularis internus (= chorda tympani) + jugularis (motor)",
        "Sphincter colli (VII): throat sheet in salamanders; mammalian muscles of facial expression"
      ]
    }),

    K.plate('brain', 'Brain', {
      min: 2,
      head: { name: 'Axolotl brain' },
      panels: [
        SF('1a668bb1f4bf49cc9cf93ae6c13c0e83', '"Brain of Ambystoma mexicanum" · GigaScience · Sketchfab · CC BY', { short: 'Axolotl brain', aspect: 16 / 10 }),
        I('ph_axolotl.jpg', '_A. mexicanum_, wild type · Juan Cruzado Cortés · iNaturalist · CC BY-SA')
      ],
      foot: [{ text: 'Tiny cerebellum (~0.15 mm³)' }, { text: 'Myelin only in the back of the brain, none in the forebrain', at: 1 }, { text: 'Huge genome: ~10× the size of ours', at: 2 }],
      notes: [
        "Lazcano et al. 2021: axolotl MRI atlas",
        "Cerebellum ~0.15 mm³",
        "Myelin: medulla, cerebellum, tectum; none in olfactory bulb or telencephalon",
        "Axolotl genome ~32 Gb (~10× human); large, slow cells (unverified link to small brain regions)"
      ]
    }),

    /* ------------------------------------------------------------ newts, metamorphosis */
    K.part('p-life', 'Poison, ribs, metamorphosis'),

    K.plate('ttx', 'TTX', {
      min: 1.5,
      head: { name: 'Tetrodotoxin', facts: '_Taricha_ vs. _Thamnophis_' },
      panels: [
        I('ph_Taricha.jpg', '_Taricha granulosa_ · Elliot Janca · iNaturalist · CC BY-NC', { label: 'warning belly' }),
        I('ph_Thamnophis-Taricha.jpg', '_Thamnophis sirtalis_ eating _Taricha_', { at: 1 }),
        I('fig_TTX-matching.jpg', 'Hanifin, Brodie & Brodie 2008', { label: 'more toxic newts where the snakes are more resistant', at: 2 })
      ],
      notes: [
        "_Taricha_: tetrodotoxin (TTX) in the skin",
        "Unken reflex: arched posture, orange venter (aposematic)",
        "Arms race: _Taricha_ toxicity vs. _Thamnophis sirtalis_ resistance; geographic mosaic",
        "Poisonous: toxin taken in by touch or ingestion; venomous: toxin delivered by a wound",
        "Garter-snake photo and graph: 2022 slides; graph resembles Hanifin, Brodie & Brodie 2008 (PLoS Biol.)"
      ]
    }),

    K.plate('ribs', '_Pleurodeles_', {
      min: 2, rows: 1,
      head: { name: '_Pleurodeles waltl_', facts: 'Iberian ribbed newt' },
      panels: [
        SF('f64efc8889934a479a1701fa4a8fb2c4', '"Pleurodeles waltl" by 3DVirtualHerp · Sketchfab · CC BY', { short: '_Pleurodeles_', aspect: 16 / 10 }),
        I('fig_Pleurodeles-ribs-b.jpg', 'Heiss et al. 2010', { label: 'rib tips pushed out through the poison skin', at: 1 }),
        I('fig_Pleurodeles-ribs-CT.jpg', 'Heiss et al. 2010', { label: 'ribs rotate ~65°', at: 1 })
      ],
      notes: [
        "_Pleurodeles waltl_ (Heiss et al. 2010, J. Zool. 280:156)",
        "Ribs rotate forward up to ~65° on flexible costovertebral joints",
        "Rib tips pierce the body wall at poison-gland warts; ribs not broken",
        "Skin heals; defense repeatable",
        "Also in _Tylototriton_ and _Echinotriton_",
        "Toxin delivered by a self-made wound: borderline between poisonous and venomous"
      ]
    }),

    K.grid('thyroid', 'Thyroid hormone', {
      min: 2, reveal: 'row',
      head: ['', 'metamorphosis'],
      rows: [['marbled salamander', 'always'], ['tiger salamander', 'conditional'], ['axolotl · mudpuppy', 'obligate paedomorph'], ['regeneration', 'limbs · eyes · spinal cord · heart']],
      notes: [
        "Thyroid hormone (T₄ → T₃): trigger of metamorphosis",
        "Thyroid also controls brown-fat thermogenesis in mammals",
        "Axolotl metamorphosis inducible with T₄ (Huxley, c. 1920)",
        "TH treatment adds back ossification centers in newts and frogs (cited in Schoch 2014)"
      ]
    }),

    K.plate('regen', 'Regeneration', {
      min: 1.5,
      head: { name: 'Regeneration', facts: 'an old trait, kept' },
      panels: [
        I('ph_axolotl-regeneration.jpg', 'axolotl forelimb regrowing', { label: 'limbs · eyes · spinal cord · heart' }),
        I('fig_Micromelerpeton-regeneration.jpg', '_Micromelerpeton_ · Fröbisch, Bickelmann & Witzmann 2014', { label: 'regenerated limb, ~300 Ma', at: 1 })
      ],
      notes: [
        "Limb regeneration: retained ancestral condition",
        "Trade-off: regenerative flexibility vs. positional stability (extra limbs, digits)",
        "_Micromelerpeton_ (Permian temnospondyl): same regeneration abnormalities",
        "Frogs: lost after metamorphic climax",
        "Photo: 2022 slides; source not recorded"
      ]
    }),

    /* ------------------------------------------------------------ review */
    K.clues('giveaway', 'Key traits for identification', {
      min: 4,
      rows: [
        { c: ['no jugal', '2 occipital condyles', 'pedicellate teeth, both jaws', 'tail'], a: 'Caudata' },
        { c: ['forelimbs only', 'horny beak', 'external gills'], a: 'Sirenidae', more: true },
        { c: ['nasolabial grooves', 'no lungs', 'direct development'], a: 'Plethodontidae', more: true },
        { c: ['keratinized skin', 'frontosquamosal arch', 'eft'], a: 'Salamandridae', more: true },
        { c: ['giant', 'skin folds', 'Appalachian or Chinese stream'], a: 'Cryptobranchidae', more: true },
        { c: ['lungless', 'Asian'], a: '_Onychodactylus_' }
      ],
      notes: [
        "Lungless + Asian = _Onychodactylus_ (Hynobiidae), not a plethodontid",
        "Common genera: _Plethodon, Desmognathus, Ambystoma, Notophthalmus, Necturus, Siren, Cryptobranchus, Amphiuma_"
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 1,
      head: { name: 'Practice tree', facts: '11 tips · 10 nodes' },
      panels: [],
      foot: ['tree frog', 'midwife toad', '_Ascaphus_', 'hellbender', 'siren', 'mudpuppy', 'red-backed salamander', 'newt', 'caecilian', 'lizard', 'shark'].map((text) => ({ text })),
      notes: [
        "11 tips · 10 nodes",
        "Answer on the next slide"
      ]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 3, src: PRACTICE,
      steps: [{}, { hi: ['Batrachia'] }, { hi: ['Caudata'] }],
      notes: [
        "Order inside Salamandroidea: mudpuppy closer to red-backed salamander than either is to the newt (Hime et al. 2021)",
        "Midwife toad (Alytidae) closer to tree frogs than _Ascaphus_ is",
        "Order inside Salamandroidea: shown for context"
      ]
    }),

    K.models('models', '3D models', { notes: [
                                    "All 3D models in the deck, live (Sketchfab; needs the network)"
                                  ] })
  ];

  window.DECK = { title: 'Caudata', session: 50, minutes: 75, segments };
})();
