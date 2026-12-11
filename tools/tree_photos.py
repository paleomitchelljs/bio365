#!/usr/bin/env python3
"""The big tree's tip photos: shrink each to tree/img/<file> and write tree/js/photos.js.

usage: python3 tools/tree_photos.py

PHOTOS maps a tip's name in tree/js/data.js to a photo, "<deck>/<file in its img/>". Photos of
deck "tree" are fetched for the tree itself (tools/photos.tsv). Credits come from photos.tsv.
"""
import json, os, re, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PHOTOS = '''
Cephalochordata tree/ph_Branchiostoma
Urochordata tree/ph_Ciona
Myxini cyclostomata/ph_hagfish
Petromyzontida cyclostomata/ph_sea-lamprey
Holocephali chondrichthyes/ph_ratfish
Squalomorphi chondrichthyes/ph_deep-dogfish
Galeomorphi chondrichthyes/ph_white-shark
Batoidea chondrichthyes/ph_manta
Polypteriformes actinopterygii/ph_Polypterus
Chondrostei actinopterygii/ph_sturgeon
gars actinopterygii/ph_alligator-gar
bowfin actinopterygii/ph_bowfin
Osteoglossomorpha actinopterygii/ph_arowana
Elopomorpha actinopterygii/ph_moray
Clupeomorpha tree/ph_Alosa
Ostariophysi actinopterygii/ph_catfish
Lepidogalaxias actinopterygii/ph_Lepidogalaxias
Protacanthopterygii actinopterygii/ph_salmon
Acanthomorpha actinopterygii/ph_sunfish
Actinistia actinistia/ph_Latimeria-diver
Dipnoi dipnoi/ph_Neoceratodus
Rhinatrematidae tree/ph_Rhinatrema
Ichthyophiidae tree/ph_Ichthyophis
Scolecomorphidae tree/ph_Scolecomorphus
Caeciliidae tree/ph_Caecilia
Cryptobranchoidea caudata/ph_Cryptobranchus
Sirenidae caudata/ph_Siren
Salamandroidea caudata/ph_Notophthalmus
Ascaphus tree/ph_Ascaphus
Leiopelma tree/ph_Leiopelma
discoglossids tree/ph_Alytes
Pipidae tree/ph_Xenopus
Rhinophrynidae tree/ph_Rhinophrynus
Pelobatoidea tree/ph_Scaphiopus
Neobatrachia tree/ph_Dryophytes
Monotremata mammalia/ph_Ornithorhynchus
Metatheria mammalia/ph_Macropus
Atlantogenata mammalia/ph_Loxodonta
Boreoeutheria mammalia/ph_Pteropus
Sphenodon diapsida/ph_Sphenodon
Dibamidae squamata/ph_Dibamus
Gekkota squamata/ph_Gekko
Scincoidea squamata/ph_Tiliqua
Lacertoidea squamata/ph_Salvator
Iguania squamata/ph_Anolis
Anguimorpha squamata/ph_Varanus-komodoensis
Scolecophidia squamata/ph_Indotyphlops
boas_&_pythons squamata/ph_Morelia
Viperidae squamata/ph_Crotalus
Elapidae squamata/ph_Naja
Colubridae squamata/ph_Coluber
Pleurodira diapsida/ph_Chelus
Trionychidae diapsida/ph_Apalone
Testudinoidea diapsida/ph_Terrapene
Americhelydia diapsida/ph_Chelydra
Crocodylia diapsida/ph_Alligator
Palaeognathae aves/ph_Struthio
Galliformes highlights/ph_Meleagris
Anseriformes aves/ph_Anas
Neoaves aves/ph_Corvus-moneduloides
'''
credit = {}
for line in open(os.path.join(HERE, 'photos.tsv'), encoding='utf-8'):
    f = line.rstrip('\n').split('\t')
    if len(f) >= 4 and not line.startswith('#'):
        c = f[3]
        if ' — ' in c: c = ' · '.join(c.split(' — ')[1:])
        else:
            m = re.match(r'20\d\d L\d+ slide \d+[:;,]?\s*(.*)', c)
            c = m.group(1) if m else c
            c = 'Course slide; source not recorded' if 'not recorded' in c or 'web search' in c or not c else c
        credit[(f[0], f[1])] = c
out = {}
for line in PHOTOS.strip().split('\n'):
    tip, src = line.split()
    deck, stem = src.split('/')
    name = stem + '.jpg'
    dst = os.path.join(ROOT, 'tree', 'img', name)
    s = os.path.join(ROOT, deck, 'img', name)
    if deck != 'tree' and not os.path.exists(dst):
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '640', s, '--out', dst], check=True, stdout=subprocess.DEVNULL)
    if not os.path.exists(dst): raise SystemExit('no photo for ' + tip)
    out[tip.replace('_', ' ')] = ['img/' + name, credit.get((deck, name), '')]
with open(os.path.join(ROOT, 'tree', 'js', 'photos.js'), 'w', encoding='utf-8') as f:
    f.write('/* Written by tools/tree_photos.py: tip name → [photo, credit]. */\nwindow.TREE_PHOTOS = ' + json.dumps(out, indent=1, ensure_ascii=False) + ';\n')
print(len(out), 'photos')
