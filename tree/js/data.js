/* The whole course on one tree: every living group from the lectures, birds and mammals included.
 * Follows the course tree (shared/js/coursetree.js; jonsmitchell.com/phylo), living groups only.
 * tests/tree.test.js checks the two against each other.
 *
 * One node per line, two spaces per level:
 *   Name | common name | other names and groups inside it | traits; traits | animals
 *   ?Name   the name was not used in lecture (shown in italics)
 *   +Label  a node with no standard name: the label says what it holds
 *   ~       before the name: branching order not settled (drawn as one split)
 * An other name starting with = is a synonym; the rest are groups inside.
 */
window.TREE_DATA = `
Chordata | chordates | | notochord; dorsal hollow nerve cord; pharyngeal slits; post-anal tail
  Cephalochordata | amphioxus | =lancelets | notochord runs to the tip of the snout; filter feeder | amphioxus
  ?Olfactores | tunicates + vertebrates
    Urochordata | tunicates | =Tunicata, =sea squirts | cellulose tunic; most adults lose the notochord and attach to the bottom | tunicate
    Vertebrata | vertebrates | | neural crest; vertebrae; cranium
      Cyclostomata | hagfish + lampreys | | keratin teeth on a tongue-like apparatus
        Myxini | hagfish | | slime glands; one semicircular canal; vertebrae reduced | hagfish
        Petromyzontida | lampreys | | suction-cup mouth; two semicircular canals | sea lamprey, brook lamprey
      Gnathostomata | jawed vertebrates | | jaws; paired fins; three semicircular canals
        Chondrichthyes | cartilaginous fish | | tessellated cartilage; placoid scales; claspers
          Holocephali | chimaeras | | upper jaw fused to the braincase; tooth plates; one gill opening per side | ratfish, elephant shark
          Elasmobranchii | sharks + rays | | gill slits open separately (chimaeras: one covered opening)
            Selachii | sharks | | rostrum in front of the nasal capsule; side gill slits (ancestral)
              Squalomorphi | dogfish sharks | Squaliformes, Hexanchiformes, Squatiniformes, Pristiophoriformes | no anal fin in most | spiny dogfish, cookie cutter shark, frilled shark, angel shark, saw shark
              Galeomorphi | most sharks | Heterodontiformes, Orectolobiformes, Lamniformes, Carcharhiniformes | anal fin kept (ancestral) | horn shark, whale shark, wobbegong, great white shark, basking shark, goblin shark, tiger shark, hammerhead
            Batoidea | rays | Rajidae, Pristidae | gill slits on the underside; pectoral fins fused to the head; crushing teeth | skate, torpedo, sawfish, guitarfish, stingray, manta
        Osteichthyes | bony fish | | bony endoskeleton; lungs or swim bladder
          Actinopterygii | ray-finned fish | | fins supported by thin bony rays
            Polypteriformes | bichirs | | row of dorsal finlets; ancestral: lungs, ganoid scales | bichir, reedfish
            ~?Actinopteri | all other ray-fins | | the order of these four branches is not settled
              Chondrostei | sturgeons + paddlefish | =Acipenseriformes | mostly cartilage skeleton; long snout with electroreceptors | sturgeon, paddlefish
              gars | gars | =Lepisosteidae | long snout with needle teeth; ball-and-socket vertebrae | longnose gar, alligator gar
              bowfin | bowfin | =Amia | long dorsal fin | bowfin
              Teleostei | teleosts | | protrusible upper jaw in most; symmetrical tail fin
                Osteoglossomorpha | bony-tongues | | teeth on the tongue | arawana, arapaima, African knifefish, mormyrid
                ?Elopocephala | all other teleosts
                  Elopomorpha | eels + tarpon | | leptocephalus larva | tarpon, moray, American eel, gulper eel
                  ?Clupeocephala | all teleosts but bony-tongues and eels
                    ?Otocephala | herrings + catfish and kin | =Otomorpha | swim bladder connected to the ear
                      Clupeomorpha | herrings | | swim bladder reaches into the braincase; recessus lateralis | herring, shad
                      Ostariophysi | catfish + minnows | | Weberian apparatus (vertebrae carry sound to the ear) | catfish, minnow, zebrafish, tetra, piranha, cavefish, American knifefish, electric eel
                    Euteleostei | salmon, perch and kin
                      Lepidogalaxias | salamanderfish | | bends its neck; estivates | salamanderfish
                      +Protacanthopterygii + Acanthomorpha | all other euteleosts
                        Protacanthopterygii | salmon + pike | | no fin spines (ancestral); adipose fin in many | salmon, trout, pike, smelt
                        Acanthomorpha | spiny-rayed fish | | fin spines; pelvic fins moved forward | yellow perch, walleye, largemouth bass, sunfish, seahorse, opah, cichlid, flounder, tuna, flying fish, swamp eel, anglerfish, wrasse, pufferfish
          Sarcopterygii | lobe-finned fish + tetrapods | | fleshy lobed fins: one bone joins the girdle
            Actinistia | coelacanths | =Latimeria | three-lobed tail; rostral organ | coelacanth
            ?Rhipidistia | lungfish + tetrapods
              Dipnoi | lungfish | | tooth plates; dorsal and tail fins joined | Australian lungfish, African lungfish, South American lungfish
              Tetrapoda | four-limbed vertebrates | | limbs with digits; stapes; sacrum
                Lissamphibia | amphibians | | gas exchange through the skin; pedicellate teeth
                  Gymnophiona | caecilians | =Apoda | limbless; tentacle; interhyoideus closes the jaw
                    Rhinatrematidae | tailed caecilians | | true tail (ancestral) | tailed caecilian
                    ?Stegokrotaphia | all other caecilians
                      Ichthyophiidae | Asian caecilians | | short tail (ancestral); eggs on land, aquatic larva | Asian caecilian
                      Teresomata | tailless caecilians | | no tail
                        Scolecomorphidae | buried-eye caecilians | | no stapes; the eye moves out with the tentacle | buried-eye caecilian
                        Caeciliidae | common caecilians | | eye under skin | common caecilian
                  Batrachia | frogs + salamanders
                    Caudata | salamanders | =Urodela | no jugal; four limbs and a tail (ancestral)
                      Cryptobranchoidea | giant + Asian salamanders | Cryptobranchidae, Hynobiidae | external fertilization (ancestral) | hellbender, Chinese giant salamander
                      Diadectosalamandroidei | sirens + most salamanders
                        Sirenidae | sirens | | no hind limbs; external gills | siren
                        Salamandroidea | most salamanders | Salamandridae, Ambystomatidae, Proteidae, Amphiumidae, Plethodontidae | internal fertilization with a spermatophore | mudpuppy, olm, axolotl, tiger salamander, amphiuma, red-backed salamander, eastern newt
                    Anura | frogs | =Salientia | urostyle; fused frontoparietal; no lower teeth
                      Ascaphus | tailed frog | | "tail" is an intromittent organ | tailed frog
                      +all frogs but Ascaphus | | | Ascaphus + Leiopelma as one clade is also accepted
                        Leiopelma | New Zealand frogs | | young hatch without a free-swimming tadpole stage | Leiopelma
                        ?Lalagobatrachia | all other frogs
                          discoglossids | fire-bellied + midwife toads | Alytidae, Bombinatoridae | disc-shaped tongue | fire-bellied toad, midwife toad
                          ?Pipanura | all frogs but the first three branches
                            ?Pipoidea | clawed frogs + burrowing toad | =Xenoanura
                              Pipidae | Xenopus, Pipa | | no tongue; fully aquatic | African clawed frog, Surinam toad
                              Rhinophrynidae | burrowing toad | =Rhinophrynus | burrows; eats ants and termites | burrowing toad
                            ?Acosmanura | spadefoots + most frogs
                              Pelobatoidea | spadefoots | | keratin spade on the hind foot | spadefoot toad
                              Neobatrachia | most frogs | Ranidae, Bufonidae, Hylidae | about 95% of frog species | bullfrog, leopard frog, wood frog, American toad, gray tree frog, spring peeper, poison dart frog, horned frog, glass frog, flying frog
                Amniota | amniotes | | amniotic egg; metanephric kidney
                  Mammalia | mammals | =Synapsida (living members) | hair; milk; dentary–squamosal jaw joint; three ear ossicles; diaphragm
                    Monotremata | monotremes | | electroreceptors in the snout; adults toothless; ankle spur in males; ancestral: eggs, cloaca, interclavicle, epipubic bones | platypus, echidna
                    Theria | live-bearing mammals | | live birth; nipples
                      Metatheria | marsupials | =Marsupialia | inflected angular process; palatal vacuities; only the third premolar is replaced | opossum, kangaroo, koala, wombat, Tasmanian devil, numbat, marsupial mole
                      Eutheria | placentals | =Placentalia | long-lived placenta; epipubic bones lost
                        Atlantogenata | xenarthrans + afrotherians | Xenarthra, Afrotheria | Xenarthra: extra vertebral joints, no tooth enamel; Afrotheria: elephants, manatees, aardvark, golden moles | armadillo, sloth, anteater, elephant, manatee, hyrax, aardvark, golden mole
                        Boreoeutheria | most placentals | Laurasiatheria, Euarchontoglires, Chiroptera, Cetartiodactyla, Carnivora, Perissodactyla, Pholidota, Eulipotyphla, Archonta, Glires | Laurasiatheria: moles, bats, whales, hoofed mammals, pangolins, carnivorans; Euarchontoglires: primates, rodents, rabbits | human, monkey, tree shrew, colugo, mouse, squirrel, beaver, rabbit, pika, shrew, mole, hedgehog, fruit bat, vampire bat, camel, cow, deer, hippo, whale, horse, rhino, tapir, pangolin, dog, cat, bear, seal
                  Diapsida | reptiles, birds included | =Sauria | two temporal openings (closed in turtles)
                    Lepidosauria | tuatara + squamates | | transverse cloacal slit; skin shed whole
                      Sphenodon | tuatara | | lower teeth bite between two upper rows; complete lower temporal bar | tuatara
                      Squamata | lizards + snakes | | paired hemipenes; movable quadrate
                        Dibamidae | blind lizards | | limbless; eyes under scales | blind lizard
                        ?Bifurcata | all other squamates
                          Gekkota | geckos | | adhesive toe pads and no eyelids in most | leopard gecko, tokay gecko
                          ?Unidentata | all squamates but dibamids and geckos
                            Scincoidea | skinks | | osteoderms under smooth scales in skinks | five-lined skink, blue-tongued skink
                            ?Episquamata | Lacertoidea + Toxicofera
                              Lacertoidea | tegus, amphisbaenians | Teiidae, Lacertidae, Amphisbaenia | amphisbaenians are limbless burrowers | tegu, amphisbaenian, wall lizard
                              Toxicofera | venom bearers | | venom glands in the jaws of the common ancestor
                                Iguania | iguanas, chameleons | Agamidae, Chamaeleonidae, Iguanidae | fleshy tongue | green iguana, chameleon, anole, bearded dragon
                                +Anguimorpha + Serpentes | monitors + snakes | | forked tongue
                                  Anguimorpha | monitors and kin | | osteoderms in many | Komodo dragon, Gila monster, glass lizard
                                  Serpentes | snakes | | limbless; no mandibular symphysis
                                    Scolecophidia | blind snakes | | tiny eyes under scales; burrow | blind snake
                                    Alethinophidia | all other snakes
                                      boas & pythons | boas + pythons | =Booidea | rows of heat-sensing pits in many; vestigial hind-limb spurs (ancestral) | boa, python
                                      ?Caenophidia | advanced snakes
                                        Viperidae | vipers | | long, hinged front fangs | rattlesnake, copperhead
                                        +Elapidae + Colubridae | cobras + racers
                                          Elapidae | cobras, coral snakes | | short, fixed front fangs | cobra, coral snake
                                          Colubridae | racers, garter snakes | | no front fangs; rear fangs in some | racer, garter snake, kingsnake
                    Archelosauria | turtles + archosaurs | | turtles as sister to Lepidosauria is also accepted
                      Testudines | turtles | | shell; girdles inside the ribs; no teeth
                        Pleurodira | side-necked turtles | | neck folds sideways; pelvis fused to the shell | matamata
                        Cryptodira | hidden-necked turtles | | neck pulls straight back
                          Trionychidae | soft-shells | =Trionychia | leathery shell without scutes | soft-shell turtle
                          Durocryptodira | hard-shelled cryptodires
                            Testudinoidea | tortoises, pond turtles | | | box turtle, painted turtle, desert tortoise
                            Americhelydia | snapping, musk + sea turtles | =feisty water turtles | | snapping turtle, musk turtle, sea turtle
                      Archosauria | crocodylians + birds | =Crurotarsi + Ornithodira | thecodont (socketed) teeth; antorbital fenestra in the common ancestor; four-chambered heart
                        Crocodylia | crocodylians | Alligatoridae, Longirostres | osteoderms; bony secondary palate; foramen of Panizza | alligator, caiman, crocodile, gharial
                        Aves | birds | | feathers; toothless beak; furcula; carpometacarpus; pygostyle
                          Palaeognathae | ratites + tinamous | | palaeognathous palate; keel lost in ratites | ostrich, emu, kiwi, tinamou, rhea
                          Neognathae | all other birds | | neognathous palate
                            Galloanserae | landfowl + waterfowl
                              Galliformes | landfowl | | strong scratching feet | chicken, peacock, turkey
                              Anseriformes | waterfowl | | lamellate bill; webbed feet | duck, goose, swan
                            Neoaves | most birds | Passeriformes, Telluraves | about 95% of bird species | crow, robin, tyrant flycatcher, parrot, kookaburra, belted kingfisher, pelican, loon, penguin, hummingbird, pigeon, owl, hawk
`;
/* Branch colours: each named clade colours everything in it, until a clade inside it has its own. */
window.TREE_COLORS = [
  ['Cyclostomata', 'cyc'], ['Chondrichthyes', 'cho'], ['Actinopterygii', 'act'], ['Actinistia', 'sar'], ['Dipnoi', 'sar'],
  ['Lissamphibia', 'amp'], ['Mammalia', 'mam'], ['Lepidosauria', 'lep'], ['Testudines', 'tes'], ['Crocodylia', 'cro'], ['Aves', 'ave']
];
/* The jump buttons. */
window.TREE_JUMPS = ['Cyclostomata', 'Chondrichthyes', 'Actinopterygii', 'Lissamphibia', 'Squamata', 'Testudines', 'Aves', 'Mammalia'];
