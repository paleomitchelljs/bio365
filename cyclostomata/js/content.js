/* Cyclostomata (hagfish and lampreys). Taught in lec09–lec12 (2026), with the organ-system material that
 * used them as the first examples.
 * Follows the 2026 BIOL 440 PowerPoint (Lec05_Agnatha) slide for slide, in its order; runs of slides that
 * add one picture at a time are one slide with builds here. Also from the 365 lectures 9–12 (2026), the
 * 440 lectures 17–18 and their notes, and the paper bank (Miyashita 2020; Pombal & Megías 2019).
 * Wording: slide text follows the 440 PowerPoints and the transcripts (see readme, Voice). */
(function () {
  'use strict';
  const K = window.Kit, I = K.img, M = K.sf;
  const SF = (name, by, lic) => `"${name}" by ${by} · Sketchfab${lic ? ' · ' + lic : ''}`;
  const L5 = (s) => `Picture${/[–,]/.test(String(s)) ? 's' : ''}: 2026 BIOL 440 slides (Lec05, slide${/[–,]/.test(String(s)) ? 's' : ''} ${s}); source not recorded`;

  const CYC = `
Vertebrata
  Cyclostomata | circle mouths
    Myxini | hagfish · ~80 sp
    Petromyzontida | lampreys · ~40 sp
  Gnathostomata | jaw mouths`;
  const cyc = (hi) => ({ src: CYC, hi });

  const PRACTICE = `
Chordata
  amphioxus
  .
    tunicate
    Vertebrata
      Cyclostomata
        hagfish
        Petromyzontida
          sea lamprey
          brook lamprey
      Gnathostomata
        shark
        Osteichthyes
          perch
          human`;

  const segments = [
    K.cover('Cyclostomata', {
      pic: 'img/ph_hagfish.jpg', cap: 'Hagfish',
      notes: [
        "Sections: hagfish · lampreys · cyclostome anatomy (gut, circulation, gills, kidney, muscles, nerves and brain)",
        "Picture: 2026 BIOL 440 slides (Lec05, slide 2); source not recorded"
      ]
    }),

    K.path('where', 'Where we are', {
      min: 0.5, root: 'Chordata', to: 'Cyclostomata',
      steps: [{}, { hi: ['Vertebrata'] }, { hi: ['Cyclostomata'] }],
      notes: [
        "Vertebrata: Cyclostomata + Gnathostomata (living)",
        "\"Agnatha\": jawless grade (cyclostomes + fossil ostracoderms); not a clade"
      ]
    }),

    K.plate('who', 'Jaw mouths, circle mouths', {
      min: 1.5,
      head: { name: 'Gnathostomata · Cyclostomata' },
      panels: [
        I('ph_box-turtle.jpg', 'Box turtle'),
        I('ph_eagle-ray.jpg', 'Eagle ray'),
        I('ph_hagfish.jpg', 'Hagfish'),
        I('ph_lamprey.jpg', 'Lamprey')
      ],
      rows: [2, 2],
      foot: [
        { text: 'Gnathostomata: jaw mouth', at: 1 },
        { text: 'Cyclostomata: circle mouth', at: 2 }
      ],
      notes: [
        "Gnathostomata = jaw mouth (turtle, ray); Cyclostomata = circle mouth (hagfish, lamprey)",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 2–4); sources not recorded"
      ]
    }),

    K.plate('vert-tree', 'Vertebrate tree', {
      min: 1, mini: cyc('Cyclostomata'),
      head: { name: 'Myxini ~80 species · Petromyzontiforms ~40 species' },
      panels: [I('fig_vert-tree-cyclo.jpg', 'Vertebrate tree')],
      side: true,
      notes: [L5('5–6')]
    }),

    K.tree('tree', 'Cyclostomata (~120 sp)', {
      min: 2, src: CYC, subs: true,
      steps: [{}, { hi: ['Cyclostomata'] }, { hi: ['Myxini'] }, { hi: ['Petromyzontida'] }],
      marks: [
        { on: 'Cyclostomata', text: 'Keratin teeth, pouched gills', at: 1 },
        { on: 'Myxini', text: 'Slime! No eye muscles', at: 2 },
        { on: 'Petromyzontida', text: 'Oral disc, ammocoete larva', at: 3 }
      ],
      notes: [
        "Cyclostome monophyly: molecular data (genes, microRNAs); older morphological trees put lampreys closer to gnathostomes",
        [
          "Hagfish are not the \"primitive\" vertebrate; many hagfish traits are losses"
        ],
        "Shared: no jaws; keratinous teeth on a protrusible lingual apparatus; pouch-shaped gills; single median nostril (nasohypophyseal); no paired fins",
        "Seven pharyngeal arches ancestral; hagfish up to 16 gill pouches (derived)"
      ]
    }),

    K.plate('fossils', 'Fossil cyclostomes', {
      min: 2, mini: cyc('Cyclostomata'),
      head: { name: 'Fossil cyclostomes', facts: 'soft bodies, rare fossils' },
      panels: [I('fig_cyclostome-fossils.jpg', '_Myxinikela_ and _Mayomyzon_, Mazon Creek')],
      side: true,
      foot: [
        { text: '~307 Ma hagfish + lamprey' },
        { text: 'Rare to fossilize, not rare animals', at: 1 }
      ],
      notes: [
        "Mazon Creek, Illinois: ~307 Ma (Pennsylvanian); the slide's 280 Ma is too young",
        [
          "_Myxinikela siroka_: stem hagfish (Miyashita 2020)",
          "_Mayomyzon pieckoensis_: lamprey"
        ],
        "Fossil record spotty because preservation conditions are rare, not because the animals were",
        L5(7)
      ]
    }),

    /* ============================================================ hagfish */
    K.part('p-hag', 'Myxini'),

    K.plate('two', 'Hagfish', {
      min: 1.5, mini: cyc('Myxini'),
      head: { name: 'Hagfish' },
      panels: [I('fig_hagfish-vs-lamprey.jpg', 'Hagfish (a) and lamprey (b)')],
      side: true,
      foot: [
        { text: 'Hagfish: tentacles, slime glands, many gill pouches' },
        { text: 'Lamprey: 7 gill openings, dorsal fins', at: 1 },
        { text: 'No jaws, no paired fins, no scales', at: 2 }
      ],
      notes: [
        "Eel-shaped; no paired fins; no scales; no bone",
        "Hagfish: barbels (\"tentacles\"), row of slime-gland pores, gill openings far back",
        "Lamprey: oral disc, eyes, 7 round gill openings behind the head, two dorsal fins",
        L5(8)
      ]
    }),

    K.plate('hagfish-skel', 'No vertebrae', {
      min: 1.5, mini: cyc('Myxini'),
      head: { name: 'Hagfish: skeleton' },
      panels: [
        I('fig_hagfish-skull-stained.jpg', 'Adult hagfish (A–C) and adult lamprey (D)'),
        I('fig_lamprey-skeleton-2.jpg', 'Lamprey skeleton', { at: 1 })
      ],
      foot: [
        { text: 'No vertebrae' },
        { text: 'Cartilage plates of unclear homology', at: 1 }
      ],
      notes: [
        "Notochord for life; hagfish: no neural arches; lampreys: arcualia (small cartilaginous neural arches)",
        "Rudimentary vertebral elements in the tail of _Eptatretus_ embryos (Ota et al. 2011): vertebrae lost, not never had",
        "Head cartilages: many plates whose homology with gnathostome skulls is unclear",
        "Lamprey skeleton labels: a annular cartilage, pi piston, br branchial basket, per pericardial cartilage",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 9–10); ResearchGate (bovine and lamprey cartilage paper)"
      ]
    }),

    K.plate('hagfish', 'Hagfish body', {
      min: 2.5, mini: cyc('Myxini'),
      head: { name: 'Myxini: Hagfish (~80 sp)' },
      panels: [I('fig_hagfish-labelled.jpg', 'Hagfish, external and sagittal')],
      foot: [
        { text: 'Eyes under the skin, no eye muscles' },
        { text: 'Barbels · one nostril', at: 1 },
        { text: 'Gills open by one pore', at: 2 }
      ],
      side: true,
      notes: [
        "Eyes: no lens, covered by skin; extraocular muscles and CN III, IV, VI lost",
        [
          "Organs that stop being used shrink until drift, not selection, controls them; costly muscles are lost entirely"
        ],
        "Barbels around the mouth and nostril: touch and chemosensing",
        "Single nostril opens into the pharynx; water drawn in by the velum",
        "Gills: 5–16 pairs of pouches",
        [
          "_Myxine_: all pouches drain to one external opening per side",
          "_Eptatretus_: separate openings"
        ],
        "Body fluids isosmotic with seawater (the only vertebrates that are)",
        "Direct development: large yolky eggs, no larva",
        L5(11)
      ]
    }),

    K.plate('cyclo-jaws', 'Cyclostome "jaws"', {
      min: 2, mini: cyc('Cyclostomata'),
      head: { name: 'Cyclostome "jaws"' },
      panels: [
        I('fig_cyclostome-jaws.jpg', 'Hagfish, lamprey, jawed vertebrate mouths'),
        I('ph_hagfish-mouth.jpg', 'Hagfish feeding', { at: 1 }),
        I('fig_hagfish-head-drawing.jpg', 'Hagfish head: tooth plates and barbels', { at: 2 }),
        I('ph_hagfish-teeth.jpg', '_Eptatretus cirrhatus_ · Zintzen et al.', { label: 'tooth plates everted', at: 2 })
      ],
      foot: [
        { text: 'No jaws: a tongue with teeth' },
        { text: 'Mouth opens sideways', at: 1 },
        { text: 'Keratin tooth plates', at: 2 }
      ],
      notes: [
        "Tooth plates (keratin) on a cartilaginous lingual apparatus; protractor and retractor muscles slide it; the plates fold open and grasp",
        "_Eptatretus cirrhatus_ (726 mm TL, ~85 slime pores): first five of 15 prebranchial and last five of 13 caudal slime pores marked; three pairs of barbels",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 12–14)"
      ]
    }),

    K.plate('hagfish-feed', 'Hagfish feeding', {
      min: 2, mini: cyc('Myxini'),
      head: { name: 'What does a hagfish eat?' },
      panels: [
        I('fig_hagfish-diet.jpg', 'Hagfish hunting in a burrow'),
        I('ph_hagfish-carcass.jpg', 'Hagfish in a carcass', { at: 1 }),
        I('fig_hagfish-toothplate.jpg', 'Tooth plate retracted, protracted', { at: 2 }),
        I('hagfish-knot.gif', 'Hagfish knotting', { at: 2 })
      ],
      foot: [
        { text: 'Hunt in burrows' },
        { text: 'Scavenge carcasses', at: 1 },
        { text: 'Tie a knot for leverage', at: 2 }
      ],
      notes: [
        "Hunt polychaetes and fish in burrows; scavenge carcasses (whale falls)",
        "Knotting: a knot slid down the body braces against the carcass to tear flesh; also strips off slime",
        "Absorb dissolved organic nutrients across the skin and gills (Glover et al. 2011)",
        "Videos: youtube.com/watch?v=cryCpUHdv-Y (slide 16)",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 13, 17, 59)"
      ]
    }),

    K.plate('slime', 'Slime', {
      min: 2.5, mini: cyc('Myxini'),
      head: { name: 'Slime Time' },
      panels: [
        I('ph_slime-people.jpg', 'Hagfish slime'),
        I('ph_slime-hands.jpg', 'Hagfish slime'),
        I('ph_slime-road.jpg', 'Oregon, July 2017', { label: 'hagfish truck crash', at: 1 }),
        I('ph_slime-road-2.jpg', 'Oregon, July 2017', { at: 1 }),
        I('ph_slime-car.jpg', 'Oregon, July 2017', { at: 1 })
      ],
      foot: [
        { text: 'Clogs a predator\'s gills' },
        { text: 'Gallons in minutes', at: 1 },
        { text: 'Protein goo: hose it off', at: 1 }
      ],
      notes: [
        "Released when attacked: fills the predator's mouth and gills; predator spits the hagfish out (Zintzen et al. 2011, video)",
        "Also used against prey in burrows",
        "~150 slime glands in rows along each side",
        "US-101, Oregon, July 2017: truck of ~3,400 kg of hagfish overturned; fire hoses needed",
        "Videos: youtube.com/watch?v=Bta18FdkVcA (1:00), youtube.com/watch?v=pmaal7Hf0WA",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 18–23); sources not recorded"
      ]
    }),

    K.plate('threads', 'Thread cells', {
      min: 2, mini: cyc('Myxini'),
      head: { name: 'Slime Time: thread cells' },
      panels: [
        I('fig_slime-gland.jpg', 'Slime gland'),
        I('fig_slime-gland-histology.jpg', 'Thread cells (GTC) and mucous cells (GMC)', { at: 1 }),
        I('fig_slime-shark.jpg', 'Shark bites hagfish, leaves choking', { at: 2 }),
        I('fig_thread-skein.jpg', 'Coiled thread skein', { at: 3 })
      ],
      foot: [
        { text: 'Gland thread cells + mucous cells', at: 1 },
        { text: 'Predation FAIL', at: 2 },
        { text: 'Unravels to ~15 cm in a split second', at: 3 }
      ],
      notes: [
        "Two cell types: gland thread cells (GTC) and gland mucous cells (GMC)",
        "Each GTC holds one thread: \"1–3 μm in diameter and approximately 150 mm in length\", coiled as a skein of nested conical loops",
        "\"The coiled thread (or skein) they produce unravels in a fraction of a second after being ejected from the slime gland\"",
        "Threads bind the mucus; seawater becomes slime (dilute ~10,000-fold)",
        "Thread protein: intermediate filament (keratin-like)",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 24–28); video stills from Zintzen et al. 2011"
      ]
    }),

    /* ============================================================ lampreys */
    K.part('p-lamp', 'Petromyzontida'),

    K.plate('disc', 'Oral disc', {
      min: 2, mini: cyc('Petromyzontida'),
      head: { name: 'Lamprey: Petromyzontiformes (~40 sp)', facts: '"stone sucker"' },
      panels: [
        I('ph_lamprey-discs.jpg', 'Lamprey oral discs'),
        M('76322ffdd14a419a8781f7062866ac2b', SF('Pacific lamprey', 'Idaho Virtualization Laboratory'), { label: 'Pacific lamprey', short: 'Pacific lamprey', at: 1, aspect: 2.4 })
      ],
      foot: [
        { text: 'Oral disc: suction' },
        { text: 'Tongue piston rasps flesh', at: 1 }
      ],
      notes: [
        "Piston cartilage drives the toothed tongue (lingual laminae) to rasp a hole",
        "Anticoagulant in buccal glands",
        "Petromyzon = \"stone sucker\": hold stones with the disc to build nests, and hold position in current",
        "Single dorsal nostril (nasohypophyseal opening) ends blind; pineal eye behind it",
        "Seven gill openings per side",
        L5(29),
        "Model: Idaho Virtualization Laboratory (Sketchfab)"
      ]
    }),

    K.plate('lamprey-fossils', 'Fossil lampreys', {
      min: 1, mini: cyc('Petromyzontida'),
      head: { name: '_Mayomyzon_', facts: 'Mazon Creek lamprey' },
      panels: [I('ph_lamprey-fossils.jpg', 'Fossil lampreys')],
      side: true,
      notes: [
        "_Mayomyzon pieckoensis_: Mazon Creek, Illinois, ~307 Ma",
        "Lampreys: body form little changed since the Devonian; Devonian–Carboniferous lamprey larvae differ from ammocoetes",
        "It's like playing the fossil lottery",
        L5(30)
      ]
    }),

    K.plate('lifecycle', 'Lamprey life cycle', {
      min: 2.5, mini: cyc('Petromyzontida'),
      head: { name: 'Petromyzontiformes: Life cycle' },
      panels: [
        I('fig_lamprey-lifecycle.jpg', 'Sea lamprey life cycle'),
        I('ph_lamprey-nest.jpg', 'Nest stones', { at: 1 }),
        I('fig_ammocoete.jpg', 'Ammocoete larva', { at: 2 })
      ],
      foot: [
        { text: 'Spawn once, then die', at: 1 },
        { text: 'Ammocoete: buried filter feeder, years', at: 2 },
        { text: 'Endostyle → thyroid at metamorphosis', at: 3 }
      ],
      notes: [
        "Upstream migration; nest of stones moved with the disc; spawn and die (lampreysurveys.com, brook lamprey spawning)",
        "Ammocoete: 3–7+ years (to ~17) buried in stream sediment; filter feeds with mucus and the endostyle",
        [
          "Looks like the ancestral chordate: tunicate larva, amphioxus"
        ],
        "Metamorphosis: eyes, oral disc, teeth develop; endostyle becomes the thyroid",
        "Parasitic phase: 12–20 months (sea lamprey); downstream to lake or sea",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 31–33, 36)"
      ]
    }),

    K.plate('parasite', 'Parasitic lampreys', {
      min: 1.5, mini: cyc('Petromyzontida'),
      head: { name: 'Petromyzontiformes: Parasites', facts: 'like a leech, but meaner' },
      panels: [
        I('fig_lamprey-lifecycle.jpg', 'Sea lamprey life cycle'),
        I('ph_sea-lamprey.jpg', 'Les Emery · U.S. Fish and Wildlife Service'),
        I('ph_lamprey-wounds.jpg', 'Lamprey wounds', { at: 1 })
      ],
      foot: [
        { text: 'Eat blood + flesh' },
        { text: 'Great Lakes invader', at: 1 }
      ],
      notes: [
        "Adult sea lampreys (_Petromyzon marinus_) attach to fish and feed on blood, fluids and tissue",
        "Great Lakes: entered via the Welland Canal; in all upper lakes by the late 1930s–40s; collapsed lake trout fisheries",
        [
          "Controlled with the larvicide TFM and barriers"
        ],
        "Lake Champlain and Finger Lakes populations may be native",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 34–35)"
      ]
    }),

    K.plate('disc-teeth', 'Keratin teeth', {
      min: 2, mini: cyc('Petromyzontida'),
      head: { name: 'Lamprey: "teeth" are keratin' },
      panels: [
        I('fig_lamprey-disc-teeth.jpg', '_Ichthyomyzon bdellium_', { label: 'tooth fields' }),
        I('fig_brook-lamprey-disc.jpg', '_Lampetra aepyptera_', { label: 'least brook lamprey', at: 1 })
      ],
      foot: [
        { text: '"Teeth" are keratin' },
        { text: '"Teeth" degenerate in non-parasitic species', at: 1 },
        { text: 'Evolved many times', at: 2 }
      ],
      notes: [
        "Oral disc of _Ichthyomyzon bdellium_: fields and types of teeth and laminae; circumoral and marginal rows, median anterior row (MA), lateral teeth (used to tell species apart)",
        "_Lampetra aepyptera_ (least brook lamprey): non-parasitic",
        "Brook lampreys: metamorphose, do not feed as adults, spawn within months and die",
        "Paired species: a parasitic species and a non-parasitic derivative (e.g. _Lampetra fluviatilis_ / _L. planeri_); non-parasitic lifestyles evolved repeatedly",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 37–38)"
      ]
    }),

    K.plate('ranges', 'Where lampreys live', {
      min: 1.5, mini: cyc('Petromyzontida'),
      head: { name: 'Lampreys: where they live' },
      panels: [
        I('fig_lamprey-range-1.jpg', 'Southern hemisphere'),
        I('fig_lamprey-range-2.jpg', 'Northern hemisphere', { at: 1 }),
        I('fig_lamprey-range-3.jpg', 'Lamprey distributions', { at: 1 })
      ],
      foot: [{ text: 'Cool temperate waters, both hemispheres' }, { text: 'Not in the tropics', at: 1 }],
      notes: [
        "Southern hemisphere: Geotriidae (_Geotria_, pouched lamprey) and Mordaciidae (_Mordacia_): Australia, New Zealand, Chile, Argentina",
        "Northern hemisphere: Petromyzontidae (~40 species): North America, Europe, Asia",
        "Antitropical: none in tropical waters",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 39–40); sources not recorded"
      ]
    }),

    K.plate('hag-tree', 'Hagfish through time', {
      min: 1.5, mini: cyc('Myxini'),
      head: { name: 'A Cretaceous hagfish' },
      panels: [I('fig_hagfish-tree.jpg', 'Miyashita et al. 2019', { label: '_Tethymyxine_' })],
      side: true,
      notes: [
        "_Tethymyxine tapirostrum_: Cretaceous (~100 Ma), Lebanon; keratinous teeth and slime-gland traces (Miyashita et al. 2019, _PNAS_ 116:2146, Fig. 3)",
        "Slime glands at least ~100 Myr old"
      ]
    }),

    /* ============================================================ anatomy */
    K.part('p-anat', 'Cyclostome anatomy'),

    K.plate('external', 'External anatomy', {
      min: 2,
      head: { name: 'External anatomy' },
      panels: [I('ph_hagfish-face.jpg', 'Hagfish'), I('ph_lamprey-mouth.jpg', 'Lamprey')],
      foot: [
        { text: 'Hagfish: barbels, degenerate eyes, one gill opening' },
        { text: 'Lamprey: seven gill pouches, always', at: 1 },
        { text: 'Both: one naris, keratin teeth, no paired fins', at: 2 }
      ],
      notes: [
        "Hagfish: degenerate eyes, barbels, single external gill opening leading to many gills (number varies by species), no jaw, mouth that everts laterally revealing keratinized teeth; single naris; no paired fins",
        "Lamprey: single naris, keratinized teeth, seven gill pouches always; well-developed eyes; dorsal fins",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 42–43); sources not recorded"
      ]
    }),

    K.plate('hag-sagittal', 'Inside a hagfish', {
      min: 2, mini: cyc('Myxini'),
      head: { name: 'Hagfish: sagittal' },
      panels: [
        I('fig_hagfish-body-sagittal.jpg', 'Hagfish, sagittal'),
        I('fig_hagfish-head-sagittal.jpg', 'Head, sagittal', { at: 1 }),
        I('fig_hagfish-head-skeleton.jpg', 'Head skeleton', { at: 2 })
      ],
      foot: [
        { text: 'Nostril → pharynx' },
        { text: 'Velum pumps water', at: 1 },
        { text: 'Lingual apparatus', at: 2 }
      ],
      notes: [
        "Nasohypophyseal canal opens into the pharynx: water in through the nostril",
        "Velum: scroll-like pump in the pharynx drives water to the gill pouches",
        "Head skeleton: nasal cartilages, palatal and parachordal cartilages, velar skeleton, lingual apparatus with a cartilaginous base for the keratinous teeth",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 44–45)"
      ]
    }),

    K.plate('lamprey-sagittal', 'Inside a lamprey', {
      min: 2, mini: cyc('Petromyzontida'),
      head: { name: 'Lamprey: sagittal' },
      panels: [I('fig_lamprey-skeleton.jpg', 'Lamprey skeleton'), I('fig_lamprey-sagittal.jpg', 'Lamprey, sagittal', { at: 1 })],
      foot: [
        { text: 'Branchial basket' },
        { text: 'Nostril ends blind', at: 1 },
        { text: 'Food tube + water tube', at: 1 }
      ],
      notes: [
        "Branchial basket: fused cartilage lattice outside the gill pouches; pericardial cartilage around the heart",
        "Nasohypophyseal canal blind: does not reach the pharynx",
        "Adult: oesophagus and respiratory (branchial) tube separate, closed off by the velum",
        L5(46)
      ]
    }),

    K.plate('heads', 'Inside the head', {
      min: 2,
      head: { name: 'Cyclostome heads', facts: 'hagfish · lamprey' },
      panels: [
        I('fig_oropharynx-comparison.jpg', 'Oropharyngeal anatomy across jawless vertebrates'),
        I('Miyashita2020_Fig5_cyclostome-chondrocrania.jpg', 'Miyashita 2020', { at: 1 })
      ],
      foot: [
        { text: 'Hagfish: velum pumps water' },
        { text: 'Lamprey adult: separate water tube', at: 0 },
        { text: 'Lamprey: tidal gill pumping', at: 1 }
      ],
      notes: [
        "At the crown vertebrate node, feeding and respiratory passages likely separate; the velum probably a pump",
        "Miyashita 2020, Fig. 5: _Myxine_ (A, B), _Eptatretus_, _Lampetra_ (D, E) chondrocrania and sagittal sections; cartilage in red",
        "Hagfish: nostril → nasopharyngeal duct → pharynx; velum scrolls to pump water to the gills",
        "Lamprey adult: while attached, water pumped in and out through the gill openings (tidal)",
        "Picture: 2026 BIOL 440 slides (Lec05, slide 47)"
      ]
    }),

    K.grid('compare', 'Hagfish vs. lamprey', {
      min: 3, reveal: 'row', px: 28,
      head: ['', 'Hagfish', 'Lamprey'],
      rows: [
        ['Gills', '5–16 pouches, few openings', '7 pouches, 7 openings'],
        ['Eyes', 'Under skin, no eye muscles', 'Good eyes, eye muscles'],
        ['Vertebrae', 'None', 'Arcualia'],
        ['Nostril', 'Opens into pharynx', 'Blind sac'],
        ['Fins', 'Tail fin fold', 'Dorsal fins'],
        ['Body fluids', 'Salty as seawater', 'Osmoregulate'],
        ['Young', 'Direct development', 'Ammocoete larva']
      ],
      notes: [
        "Hagfish: one semicircular canal (torus); lamprey: two; gnathostomes: three",
        "Lampreys: anadromous or freshwater; hagfish: strictly marine",
        "Table: after 2026 BIOL 440 slides (Lec05, slide 48)"
      ]
    }),

    K.plate('gut', 'Digestive tract', {
      min: 1.5,
      head: { name: 'Digestive tract anatomy', facts: 'typhlosole (spiral valve) through intestines' },
      panels: [I('fig_lamprey-gut.jpg', 'Hagfish gut and gill pouches')],
      side: true,
      foot: [{ text: 'No stomach' }, { text: 'Typhlosole: a fold for more surface', at: 1 }],
      notes: [
        "No stomach in cyclostomes; figure: hagfish (gallbladder, egg)",
        "Typhlosole: a fold of the intestinal lining hung into the lumen through most of the intestine's length; more absorptive surface",
        L5(49)
      ]
    }),

    K.plate('hearts', 'Hearts', {
      min: 2,
      head: { name: 'Circulatory system anatomy', facts: 'heart anatomy' },
      panels: [
        I('fig_lamprey-heart.jpg', '_Petromyzon_ heart, after Jollie'),
        I('fig_hagfish-heart-drawing.jpg', 'Hagfish branchial and portal hearts', { at: 1 }),
        I('fig_hagfish-hearts.jpg', 'Hagfish circulation', { at: 1 })
      ],
      foot: [
        { text: 'Sinus venosus → atrium → ventricle' },
        { text: 'Hagfish: extra hearts, no heart nerve', at: 1 }
      ],
      notes: [
        "Branchial heart: three chambers in series, sinus venosus → atrium → ventricle; to the gills",
        "Hagfish accessory hearts: portal heart (gut blood to the liver), cardinal hearts (head), caudal hearts (tail)",
        "Hagfish: no cardiac innervation (as in amphioxus); lamprey and gnathostomes: vagal cardiac branch",
        "Large blood sinuses; lowest blood pressure of any vertebrate",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 50–51)"
      ]
    }),

    K.plate('vessels', 'Vessels', {
      min: 1.5,
      head: { name: 'Circulatory system anatomy', facts: 'major vessels · afferent / efferent' },
      panels: [I('fig_hagfish-vessels.jpg', 'Hagfish veins (A) and arteries (B)'), I('fig_afferent-efferent.jpg', 'Afferent and efferent branchial arteries', { at: 1 })],
      foot: [{ text: 'Afferent: to the gills' }, { text: 'Efferent: away from the gills', at: 1 }],
      notes: [
        "Afferent branchial arteries: ventral aorta → gills (deoxygenated)",
        "Efferent branchial arteries: gills → dorsal aorta (oxygenated)",
        "Hagfish labels: cdh caudal heart, clh cardinal heart, cpv common portal vein, cv caudal vein",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 52–53)"
      ]
    }),

    K.plate('gill', 'Gills', {
      min: 1.5,
      head: { name: 'Respiratory system anatomy', facts: 'gills' },
      panels: [I('fig_hagfish-gill.jpg', 'Hagfish gill pouch'), I('fig_hagfish-dissected.jpg', 'Hagfish, sagittal', { at: 1 })],
      foot: [{ text: 'Counter-current flow' }, { text: 'Hagfish: velum pumps · lamprey: pouches pump', at: 1 }],
      notes: [
        "Water and blood flow in opposite directions across the lamellae (counter-current)",
        "Hagfish: velar pump creates a vacuum; water in the naris, back to the gills, out",
        "Lamprey: naris does not connect to the pharynx; mouth often attached to prey; muscular gill pouches pump water in and out",
        "Pictures: 2026 BIOL 440 slides (Lec05, slide 54)"
      ]
    }),

    K.plate('kidney', 'Urogenital', {
      min: 1.5,
      head: { name: 'Urogenital anatomy' },
      panels: [I('fig_hagfish-urogenital.jpg', 'Hagfish (a) and lamprey (b) kidneys')],
      side: true,
      foot: [{ text: 'Hagfish: pronephric + mesonephric' }, { text: 'Archinephric duct', at: 1 }],
      notes: [
        "Hagfish: functional mesonephric kidney nearly the length of the body cavity; 30+ renal corpuscles",
        "Renal corpuscles filter blood into a Bowman's capsule; short tubule to the archinephric duct",
        "Pronephros persists at the front in hagfish",
        "Kidneys: pronephros, mesonephros, metanephros (amniotes)",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 55–56)"
      ]
    }),

    K.plate('myomeres', 'Muscles', {
      min: 1.5,
      head: { name: 'Musculoskeletal anatomy', facts: 'myomeres' },
      panels: [I('fig_hagfish-myomeres.jpg', 'Epaxial and hypaxial: gnathostome vs. lamprey')],
      side: true,
      foot: [{ text: 'Myomeres: no horizontal septum' }, { text: 'Gnathostomes: epaxial + hypaxial', at: 1 }],
      notes: [
        "Cyclostome myomeres not split by a horizontal septum",
        "Gnathostomes: horizontal myoseptum (HMS) divides epaxial (above) and hypaxial (below)",
        L5(57)
      ]
    }),

    K.plate('head-muscles', 'Head muscles', {
      min: 1.5,
      head: { name: 'Musculoskeletal anatomy', facts: 'head muscles' },
      panels: [
        I('fig_Myxine-muscles.jpg', '_Myxine glutinosa_ head muscles'),
        I('fig_lamprey-head-muscles-1.jpg', 'Lamprey head muscles', { at: 1 }),
        I('fig_lamprey-head-muscles-2.jpg', 'Lamprey head muscles', { at: 1 })
      ],
      notes: [
        "_Myxine glutinosa_: lateral and ventral views; superficial to deep layers; tentacularis posterior and palatosubnasalis reflected; muscles stained with iodide",
        "Lamprey: annularis, basilaris and other oral disc muscles; constrictores branchiales around the gill pouches",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 58, 60)"
      ]
    }),

    K.plate('spinal', 'Spinal cord', {
      min: 1.5,
      head: { name: 'Nervous system anatomy', facts: 'spinal cord' },
      panels: [I('fig_spinal-cord.jpg', 'Spinal nerves: cyclostome vs. gnathostome')],
      side: true,
      foot: [
        { text: 'Dorsal root: sensory (A)' },
        { text: 'Ventral root: motor (E)', at: 1 },
        { text: 'Gnathostomes: roots join (A + E)', at: 2 }
      ],
      notes: [
        "Dorsal root: afferent (sensory); ventral root: efferent (motor)",
        "Lampreys: dorsal and ventral roots stay separate; gnathostomes: they join into mixed spinal nerves",
        "Dorsal ramus: epaxial muscles and back skin; ventral ramus: everything else",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 61–63)"
      ]
    }),

    K.plate('brains', 'Parts of the brain', {
      min: 2,
      head: { name: 'Nervous system anatomy', facts: 'parts of the brain' },
      panels: [
        I('fig_brains-hagfish-lamprey-mouse.jpg', 'Hagfish · lamprey · mouse'),
        I('fig_Myxine-brain.jpg', '_Myxine glutinosa_ brain', { at: 1 }),
        I('ph_brain-dissection.jpg', 'Cerebrum in a dissection', { at: 2 })
      ],
      foot: [
        { text: 'Same parts, different sizes' },
        { text: 'Telencephalon: cerebrum', at: 1 },
        { text: 'Medial ganglionic eminence (MGE)', at: 1 }
      ],
      notes: [
        "Telencephalon – cerebrum and lateral ventricles; coordination centre",
        "Medial ganglionic eminence (MGE) present in lampreys and hagfish as in mammals",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 64–66)"
      ]
    }),

    K.plate('brain-parts', 'Brain regions', {
      min: 2,
      head: { name: 'Nervous system anatomy', facts: 'parts of the brain' },
      panels: [
        I('fig_lamprey-brain-side.jpg', '_Petromyzon_ brain, side view'),
        I('fig_brain-parts.jpg', 'Brain regions', { at: 1 }),
        I('fig_brain-dorsal-ventral.jpg', '_Petromyzon_ brain, dorsal and ventral', { at: 2 })
      ],
      foot: [
        { text: 'Telencephalon · diencephalon', at: 1 },
        { text: 'Tectum · medulla', at: 1 },
        { text: 'Cranial nerves I–X off the brain', at: 2 }
      ],
      notes: [
        "Telencephalon: cerebrum · diencephalon: thalamus, hypothalamus",
        "Tectum (mesencephalon): visual and balance (vestibulocochlear) functions",
        "Medulla: brain stem; all cranial nerves from V back come off it",
        "Pituitary (hypophysis) below the diencephalon; pineal (epiphysis) above",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 67–70); Parker & Haswell, after Ahlborn and Kaensche"
      ]
    }),

    K.plate('pituitary', 'Pituitary', {
      min: 2,
      head: { name: 'Parts of the brain: Pituitary' },
      panels: [
        I('fig_pituitary-section.jpg', 'Pituitary section'),
        I('fig_pituitary-development.jpg', 'Pituitary development', { at: 1 }),
        I('fig_pituitary-cells.jpg', 'Pituitary cell types', { at: 2 }),
        I('fig_pituitary-hormones.jpg', 'Pituitary hormones', { at: 3 })
      ],
      foot: [
        { text: 'Neurohypophysis: brain' },
        { text: 'Adenohypophysis: from the mouth (Rathke\'s pouch)', at: 1 }
      ],
      notes: [
        "III V = third ventricle · NH = neurohypophysis · AH = adenohypophysis · CT = connective tissue",
        "Adenohypophysis grows up from the roof of the mouth; neurohypophysis grows down from the diencephalon",
        "Adenohypophysis (mammals): GH, TSH, ACTH, FSH, LH, prolactin",
        "Neurohypophysis (mammals): oxytocin, antidiuretic hormone (vasopressin)",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 71–74)"
      ]
    }),

    K.grid('cranial', 'Cranial nerves', {
      min: 2.5, reveal: 'row',
      head: ['', 'nerve', 'kind'],
      rows: [
        ['I', 'Olfactory', 'Special sense'],
        ['II', 'Optic', 'Special sense'],
        ['III, IV, VI', 'Oculomotor, trochlear, abducens', 'Eye movers'],
        ['V', 'Trigeminal', 'Arch 1'],
        ['VII', 'Facial', 'Arch 2'],
        ['VIII', 'Vestibulocochlear', 'Special sense'],
        ['IX, X', 'Glossopharyngeal, vagus', 'Arches 3+'],
        ['ALL, PLL', 'Anterior + posterior lateral line', 'Special sense']
      ],
      notes: [
        "Special senses: I, II, VIII, lateral lines · eye movers: III, IV, VI · arch nerves: V, VII, IX, X",
        "Cranial nerves always written in Roman numerals",
        "2026 BIOL 440 slides (Lec05, slide 75)"
      ]
    }),

    K.plate('nerves-gills', 'Lamprey branchial nerves', {
      min: 2, mini: cyc('Petromyzontida'),
      head: { name: 'Cranial nerves', facts: 'NOT how gnathostomes work' },
      panels: [I('fig_cranial-nerves-gnathostome.jpg', 'Sensory and motor cranial nerves'), I('fig_cranial-nerves-lamprey-gills.jpg', 'Lamprey: V, VII, IX, X to the gills', { at: 1 })],
      foot: [{ text: 'Lamprey: one nerve per gill', at: 1 }, { text: 'VII · IX · X · X · X · X · X', at: 1 }],
      notes: [
        "Lamprey gill pouches G1–G7: VII to G1, IX to G2, vagal branches to G3–G7",
        "Source: _Neuroscience_ (S0306452203006018)",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 75–76)"
      ]
    }),

    K.plate('nerves', 'Lamprey cranial nerves', {
      min: 2, mini: cyc('Petromyzontida'),
      head: { name: 'Cranial nerves: Lamprey' },
      panels: [
        I('ph_lamprey-brain-ventral.jpg', 'Lamprey brain, ventral'),
        I('fig_lamprey-brain.jpg', 'Lamprey brain, lateral'),
        I('ph_lamprey-brain-dorsal.jpg', 'Lamprey brain, dorsal'),
        I('Pombal2019_Fig1_lamprey-cranial-nerves.jpg', 'Pombal & Megías 2019', { at: 1 })
      ],
      notes: [
        "Pombal & Megías 2019, Fig. 1: sensory (A) and motor (B) components, colour-coded",
        "Lampreys: all gnathostome cranial nerves plus anterior and posterior lateral-line nerves",
        "Brain: olfactory bulb (OB), telencephalon, diencephalon, optic tectum, small cerebellum",
        "Pictures: 2026 BIOL 440 slides (Lec05, slide 77)"
      ]
    }),

    K.plate('nerve-dev', 'Branchial nerves develop', {
      min: 1.5, mini: cyc('Petromyzontida'),
      head: { name: 'Lamprey cranial (branchial) nerves' },
      panels: [I('fig_lamprey-nerve-development.jpg', 'Lamprey embryos, stages 25–27')],
      side: true,
      notes: [
        "Early development of the cranial nerves in the lamprey (as in Kuratani et al. 1997)",
        "Stage 25: maxillomandibular, facial, glossopharyngeal, vagus visible; stage 26: four branchial branches; stage 27: five, plus the intestinal branch of the vagus",
        "V1 ophthalmic; V2/3 maxillomandibular; VII facial; IX; X vagus; pll posterior lateral-line nerve",
        L5(78)
      ]
    }),

    K.plate('eye-nerves', 'Eye muscles and ears', {
      min: 1.5, mini: cyc('Petromyzontida'),
      head: { name: 'Cranial nerves: Lamprey', facts: 'eye muscles · balance' },
      panels: [
        I('fig_lamprey-nerves-table.jpg', 'Lamprey ocular muscles and nerves'),
        I('fig_lamprey-ear-nerves.jpg', 'Lamprey eye muscles', { at: 1 }),
        I('fig_inner-ears.jpg', 'Inner ears: hagfish, lamprey, zebrafish', { at: 2 })
      ],
      foot: [
        { text: 'Six eye muscles: III, IV, VI', at: 0 },
        { text: 'Semicircular canals: balance', at: 2 },
        { text: 'Hagfish 1 · lamprey 2 · fish 3', at: 2 }
      ],
      notes: [
        "Lamprey ocular muscles: dorsal, rostral, ventral, caudal recti; rostral and caudal obliques (Fritzsch et al. 1990)",
        "Vestibulocochlear (VIII): semicircular canals control balance; how you know if you're upside-down; canals perpendicular",
        "The slide's phylogeny is outdated: cyclostomes are monophyletic, not paraphyletic",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 79–81)"
      ]
    }),

    K.plate('ix-x', 'Glossopharyngeal and vagus', {
      min: 1.5,
      head: { name: 'Glossopharyngeal (IX) and vagus (X)' },
      panels: [
        I('fig_hypoglossal-hagfish.jpg', 'Hypoglossal and accessory: hagfish vs. others'),
        I('fig_vagal-cardiac.jpg', 'Vagal cardiac nerve', { at: 1 }),
        I('fig_heart-nerve-evolution.jpg', 'Heart and vagal cardiac nerve', { at: 2 })
      ],
      foot: [
        { text: 'Vagus: the wanderer' },
        { text: 'Vagus to the heart', at: 1 },
        { text: 'Heart nerve came with jaws', at: 2 }
      ],
      notes: [
        "Vertebrates generally: hypoglossal (XII) along the back edge of the pharynx, medial to XI where XI exists; hagfish differ",
        "Vagal cardiac branch: lamprey, chondrichthyans, mouse; venous branch absent only in the lamprey",
        "Heart under the posterior gills, next to the vagus; amphioxus and hagfish: no heart nerve",
        "Osteostracans (_Norselaspis_) and placoderms reconstructed for the origin of cardiac innervation",
        "Pictures: 2026 BIOL 440 slides (Lec05, slides 82–84)"
      ]
    }),

    K.grid('hag-nerves', 'Cranial nerves: hagfish', {
      min: 1.5, reveal: 'row',
      head: ['', 'nerve', 'hagfish'],
      rows: [
        ['I', 'Olfactory', 'present'],
        ['II', 'Optic', '*reduced*'],
        ['III, IV, VI', 'Eye movers', '*absent*'],
        ['V, VII, IX, X', 'Arch nerves', 'present'],
        ['VIII', 'Vestibulocochlear', 'present'],
        ['ALL, PLL', 'Lateral line', 'present']
      ],
      notes: [
        "Hagfish lost the eye muscles and so the nerves that run them; optic nerve reduced with the eye",
        "2026 BIOL 440 slides (Lec05, slide 85)"
      ]
    }),

    /* ============================================================ review */
    K.clues('pairs', 'Smallest clade?', {
      min: 1.5,
      rows: [
        { c: ['hagfish + lamprey'], a: 'Cyclostomata' },
        { c: ['lamprey + shark'], a: 'Vertebrata' },
        { c: ['hagfish + human'], a: 'Vertebrata' },
        { c: ['lamprey + tunicate'], a: 'tunicates + vertebrates' }
      ],
      notes: ["Lampreys are not closer to gnathostomes than hagfish are", "Tunicates sister to vertebrates; amphioxus outside both"]
    }),

    K.clues('giveaway', 'Key traits for identification', {
      min: 2,
      rows: [
        { c: ['No jaws', 'Keratin teeth', 'Pouched gills', 'One nostril'], a: 'Cyclostomata' },
        { c: ['Slime', 'Barbels', 'Eyes under skin'], a: 'Myxini' },
        { c: ['Oral disc', '7 gill openings', 'Ammocoete larva'], a: 'Petromyzontida' }
      ]
    }),

    K.plate('practice', 'Practice tree', {
      min: 0.5,
      head: { name: 'Practice tree', facts: '8 tips · 7 nodes' },
      panels: [],
      foot: ['human', 'brook lamprey', 'tunicate', 'shark', 'hagfish', 'perch', 'amphioxus', 'sea lamprey'].map((text) => ({ text })),
      notes: ["8 tips · 7 nodes", "Answer on the next slide"]
    }),

    K.tree('practice-a', 'Practice tree: answer', {
      min: 1.5, src: PRACTICE,
      steps: [{}, { hi: ['Vertebrata'] }, { hi: ['Cyclostomata'] }, { hi: ['Gnathostomata'] }],
      notes: [
        "amphioxus outside; tunicate sister to Vertebrata",
        "Cyclostomata: hagfish + (sea lamprey + brook lamprey)",
        "Gnathostomata: shark + (perch + human)"
      ]
    }),

    K.models('models', '3D models', { notes: ["All 3D models in the deck, live (Sketchfab; needs the network)"] })
  ];

  window.DECK = { title: 'Cyclostomata', session: 50, minutes: 83, segments };
})();
