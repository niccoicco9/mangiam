/* Generato da apparecchia.json con strumenti/prepara.js: modificare quel file, non questo. */
window.DATI = {
 "versione": 2,
 "aggiornato": "2026-12-23",
 "note": {
  "prezzi": "prezzo.fonte \"Conad online\" = letto sul sito di Conad nella data indicata (pagina del sito o sua copia recente); \"stima\" = ipotesi di Claude, da correggere con lo scontrino. Gli altri supermercati si ottengono con negozi[].indice. listini[negozio] = prezzi veri dagli scontrini, con il solo mese: valgono più di tutto il resto per quel supermercato (scontrini/aggiorna.js).",
  "indici": "Indagine Altroconsumo 2026, classifica dei prodotti più economici, riportata a Conad = 1. Fonte: https://www.tariffando.it/supermercati-piu-convenienti-2026-altroconsumo/",
  "nutrizione": "Valori per 100 g di parte edibile. nutr.fonte: CREA, etichetta, stima, trascurabile.",
  "pesi": "Le ricette usano grammi puliti a persona. ed = parte edibile: per la spesa si divide per ed. pz = grammi puliti di un pezzo.",
  "avanzi": "Gli avanzi vanno in frigorifero entro due ore, in un contenitore chiuso, e si mangiano entro il giorno dopo. Il riso va raffreddato in fretta e riscaldato fino a farlo fumare."
 },
 "negozi": [
  {
   "id": "esselunga",
   "nome": "Esselunga",
   "indice": 0.92
  },
  {
   "id": "coop",
   "nome": "Coop",
   "indice": 0.95
  },
  {
   "id": "conad",
   "nome": "Conad",
   "indice": 1
  },
  {
   "id": "carrefour",
   "nome": "Carrefour",
   "indice": 1.04
  },
  {
   "id": "penny",
   "nome": "Penny Market",
   "indice": 0.83
  },
  {
   "id": "lidl",
   "nome": "Lidl",
   "indice": 0.78
  },
  {
   "id": "eurospin",
   "nome": "Eurospin",
   "indice": 0.77
  },
  {
   "id": "aldi",
   "nome": "Aldi",
   "indice": 0.79
  },
  {
   "id": "altro",
   "nome": "Un altro",
   "indice": 1
  }
 ],
 "reparti": [
  "Frutta e verdura",
  "Carne",
  "Pesce",
  "Latticini e uova",
  "Pasta, riso e pane",
  "Scatolame e conserve",
  "Surgelati",
  "Altro"
 ],
 "allergeni": {
  "glutine": "Glutine",
  "latte": "Latte",
  "uova": "Uova",
  "pesce": "Pesce",
  "crostacei": "Crostacei",
  "guscio": "Frutta a guscio",
  "soia": "Soia",
  "sedano": "Sedano",
  "senape": "Senape",
  "solfiti": "Solfiti"
 },
 "ingredienti": {
  "spaghetti": {
   "nome": "Spaghetti",
   "rep": 4,
   "kcal": 341,
   "p": 13.5,
   "c": 72.7,
   "f": 1.2,
   "conf": 500,
   "eur": 0.59,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000800"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Pasta di semola Conad 500 g",
    "url": "https://spesaonline.conad.it/c/pasta-di-semola--1004"
   }
  },
  "penne": {
   "nome": "Penne",
   "rep": 4,
   "kcal": 341,
   "p": 13.5,
   "c": 72.7,
   "f": 1.2,
   "conf": 500,
   "eur": 0.59,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000800"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Penne Conad 500 g",
    "url": "https://spesaonline.conad.it/c/pasta-di-semola--1004"
   }
  },
  "orecchiette": {
   "nome": "Orecchiette secche",
   "rep": 4,
   "kcal": 341,
   "p": 13.5,
   "c": 72.7,
   "f": 1.2,
   "conf": 500,
   "eur": 1.59,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000800"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "riso": {
   "nome": "Riso Carnaroli",
   "rep": 4,
   "kcal": 334,
   "p": 6.7,
   "c": 80.4,
   "f": 0.4,
   "conf": 1000,
   "eur": 2.79,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000100"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Carnaroli Conad 1 kg",
    "url": "https://spesaonline.conad.it/c/riso--1005"
   }
  },
  "basmati": {
   "nome": "Riso basmati",
   "rep": 4,
   "kcal": 334,
   "p": 6.7,
   "c": 80.4,
   "f": 0.4,
   "conf": 500,
   "eur": 1.89,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000100"
   },
   "verifica": "tracce, se condito o precotto",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "farro": {
   "nome": "Farro perlato",
   "rep": 4,
   "kcal": 353,
   "p": 14.6,
   "c": 69.3,
   "f": 2.4,
   "conf": 500,
   "eur": 1.99,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000020"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "couscous": {
   "nome": "Couscous",
   "rep": 4,
   "kcal": 361,
   "p": 13.7,
   "c": 76.5,
   "f": 1.1,
   "conf": 500,
   "eur": 1.39,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000045"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "gnocchi": {
   "nome": "Gnocchi di patate",
   "rep": 4,
   "kcal": 164,
   "p": 3.9,
   "c": 37.9,
   "f": 0.3,
   "conf": 500,
   "eur": 0.99,
   "all": [
    "glutine",
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/006590"
   },
   "verifica": "uova e soia",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Gnocchi di patate Conad 500 g",
    "url": "https://spesaonline.conad.it/p/conad-gnocchi-di-patate-500-g--208602"
   }
  },
  "polenta": {
   "nome": "Farina per polenta istantanea",
   "rep": 4,
   "kcal": 323,
   "p": 8,
   "c": 72.7,
   "f": 0.7,
   "conf": 500,
   "eur": 1.29,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000075"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "pane": {
   "nome": "Pane casereccio",
   "rep": 4,
   "kcal": 268,
   "p": 8.1,
   "c": 59.5,
   "f": 0.5,
   "conf": 500,
   "eur": 2.2,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000530"
   },
   "verifica": "latte, soia, sesamo",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "piadina": {
   "nome": "Piadine all'olio",
   "rep": 4,
   "kcal": 310,
   "p": 8,
   "c": 50,
   "f": 8,
   "conf": 360,
   "pz": 120,
   "eur": 1.89,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "stima"
   },
   "verifica": "che siano all’olio, senza strutto",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "ceci": {
   "nome": "Ceci lessati",
   "nota": "peso sgocciolato",
   "rep": 5,
   "kcal": 111,
   "p": 6.7,
   "c": 13.9,
   "f": 2.3,
   "conf": 240,
   "eur": 0.89,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/004010"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Ceci Conad 360 g",
    "url": "https://spesaonline.conad.it/c/altri-legumi-vegetali--080701"
   }
  },
  "borlotti": {
   "nome": "Fagioli borlotti lessati",
   "nota": "peso sgocciolato",
   "rep": 5,
   "kcal": 102,
   "p": 6.7,
   "c": 15.9,
   "f": 0.5,
   "conf": 240,
   "eur": 0.89,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/004130"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Fagioli borlotti Conad 360 g",
    "url": "https://spesaonline.conad.it/c/fagioli--080703"
   }
  },
  "cannellini": {
   "nome": "Fagioli cannellini lessati",
   "nota": "peso sgocciolato",
   "rep": 5,
   "kcal": 86,
   "p": 6,
   "c": 12.5,
   "f": 0.6,
   "conf": 240,
   "eur": 0.79,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/004210"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "lenticchie": {
   "nome": "Lenticchie secche",
   "rep": 5,
   "kcal": 319,
   "p": 22.7,
   "c": 51.1,
   "f": 1,
   "conf": 500,
   "eur": 1.99,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/004500"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "passata": {
   "nome": "Passata di pomodoro",
   "rep": 5,
   "kcal": 21,
   "p": 1.3,
   "c": 3,
   "f": 0.2,
   "conf": 700,
   "eur": 0.85,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/006670"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Passata classica Conad 700 g",
    "url": "https://spesaonline.conad.it/p/conad-passata-di-pomodoro-classica-700-g--109725"
   }
  },
  "pelati": {
   "nome": "Pomodori pelati",
   "rep": 5,
   "kcal": 22,
   "p": 1.2,
   "c": 3,
   "f": 0.5,
   "conf": 1200,
   "eur": 1.65,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/006680"
   },
   "formato": "3 lattine da 400 g",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Pomodori pelati Conad 3 × 400 g",
    "url": "https://spesaonline.conad.it/c/pelati-e-pomodorini--080404"
   }
  },
  "tonno": {
   "nome": "Tonno al naturale",
   "nota": "peso sgocciolato",
   "rep": 5,
   "kcal": 103,
   "p": 25.1,
   "c": 0,
   "f": 0.3,
   "conf": 168,
   "eur": 2.49,
   "all": [
    "pesce"
   ],
   "tipo": "f",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/123550"
   },
   "formato": "3 lattine da 80 g",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Tonno al naturale Conad 3 × 80 g",
    "url": "https://spesaonline.conad.it/p/conad-tonno-al-naturale-3-x-80-g--168233"
   }
  },
  "acciughe": {
   "nome": "Acciughe sott'olio",
   "rep": 5,
   "kcal": 206,
   "p": 25.9,
   "c": 0.2,
   "f": 11.3,
   "conf": 48,
   "eur": 2.29,
   "all": [
    "pesce"
   ],
   "tipo": "f",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/120020"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "olive": {
   "nome": "Olive nere denocciolate",
   "rep": 5,
   "kcal": 129,
   "p": 1.3,
   "c": 1.5,
   "f": 13,
   "conf": 150,
   "eur": 1.69,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "etichetta",
    "url": "https://spesaonline.conad.it/p/conad-olive-nere-snocciolate-in-salamoia-350-g--229710"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "pesto": {
   "nome": "Pesto alla genovese",
   "rep": 5,
   "kcal": 480,
   "p": 5,
   "c": 7,
   "f": 47,
   "conf": 190,
   "eur": 2.19,
   "all": [
    "latte",
    "guscio"
   ],
   "tipo": "c",
   "nutr": {
    "fonte": "stima"
   },
   "verifica": "tipo di frutta secca e di formaggio",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "cocco": {
   "nome": "Latte di cocco",
   "rep": 5,
   "kcal": 180,
   "p": 1.6,
   "c": 2.5,
   "f": 18,
   "conf": 400,
   "eur": 1.79,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "uova": {
   "nome": "Uova",
   "rep": 3,
   "kcal": 128,
   "p": 12.4,
   "c": 0,
   "f": 8.7,
   "conf": 330,
   "pz": 55,
   "eur": 1.79,
   "all": [
    "uova"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/181100"
   },
   "formato": "6 uova",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "6 uova medie da allevamento a terra Conad",
    "url": "https://spesaonline.conad.it/p/conad-percorso-qualita-6-uova-fresche-medie-da-galline-allevate-a-terra--349582"
   }
  },
  "mozzarella": {
   "nome": "Mozzarella",
   "rep": 3,
   "kcal": 253,
   "p": 18.7,
   "c": 0.7,
   "f": 19.5,
   "conf": 125,
   "eur": 1.09,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/164820"
   },
   "verifica": "caglio, se siete vegetariani",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Mozzarella Conad 125 g",
    "url": "https://spesaonline.conad.it/c/mozzarelle-e-burrate--040102"
   }
  },
  "feta": {
   "nome": "Feta",
   "rep": 3,
   "kcal": 250,
   "p": 15.6,
   "c": 1.5,
   "f": 20.2,
   "conf": 200,
   "eur": 2.99,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/162000"
   },
   "verifica": "caglio, se siete vegetariani",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Feta DOP Conad 200 g",
    "url": "https://spesaonline.conad.it/c/formaggi--0401"
   }
  },
  "ricotta": {
   "nome": "Ricotta",
   "rep": 3,
   "kcal": 146,
   "p": 8.8,
   "c": 3.5,
   "f": 10.9,
   "conf": 250,
   "eur": 1.09,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/166820"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-10-05",
    "prodotto": "Ricotta Conad 250 g",
    "url": "https://spesaonline.conad.it/p/conad-ricotta-250-g--296138"
   }
  },
  "parmigiano": {
   "nome": "Parmigiano Reggiano",
   "rep": 3,
   "kcal": 397,
   "p": 32.4,
   "c": 0,
   "f": 29.7,
   "conf": 100,
   "eur": 2.19,
   "all": [
    "latte"
   ],
   "tipo": "c",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/166000"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Parmigiano Reggiano DOP Conad 100 g",
    "url": "https://spesaonline.conad.it/c/grana--040101"
   }
  },
  "pecorino": {
   "nome": "Pecorino romano",
   "rep": 3,
   "kcal": 409,
   "p": 26,
   "c": 1.8,
   "f": 33.1,
   "conf": 200,
   "eur": 4.19,
   "all": [
    "latte"
   ],
   "tipo": "c",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/166060"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "stracchino": {
   "nome": "Stracchino o crescenza",
   "rep": 3,
   "kcal": 300,
   "p": 18.5,
   "c": 0,
   "f": 25.1,
   "conf": 165,
   "eur": 1.59,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/167250"
   },
   "verifica": "caglio, se siete vegetariani",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Crescenza Conad 165 g",
    "url": "https://spesaonline.conad.it/c/formaggi--0401"
   }
  },
  "scamorza": {
   "nome": "Scamorza affumicata",
   "rep": 3,
   "kcal": 334,
   "p": 25,
   "c": 1,
   "f": 25.6,
   "conf": 250,
   "eur": 2.49,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/167200"
   },
   "verifica": "caglio, se siete vegetariani",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Scamorza affumicata Conad 250 g",
    "url": "https://spesaonline.conad.it/c/da-tavola--040103"
   }
  },
  "yogurt": {
   "nome": "Yogurt greco",
   "rep": 3,
   "kcal": 95,
   "p": 8.5,
   "c": 4,
   "f": 5,
   "conf": 170,
   "eur": 1.19,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "etichetta",
    "url": "https://spesaonline.conad.it/p/piacersi-conad-yogurt-greco-bianco-intero-170-g--403960"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "pollo": {
   "nome": "Petto di pollo",
   "rep": 1,
   "kcal": 100,
   "p": 23.3,
   "c": 0,
   "f": 0.8,
   "conf": 400,
   "eur": 3.7,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/106500"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Filetti di petto di pollo Conad 400 g",
    "url": "https://spesaonline.conad.it/c/carne-di-pollo-e-tacchino--0204"
   }
  },
  "macinato": {
   "nome": "Macinato di bovino",
   "rep": 1,
   "kcal": 170,
   "p": 20,
   "c": 0,
   "f": 10,
   "conf": 400,
   "eur": 4.99,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "salsiccia": {
   "nome": "Salsiccia di maiale",
   "rep": 1,
   "kcal": 304,
   "p": 15.4,
   "c": 0.6,
   "f": 26.7,
   "conf": 400,
   "eur": 3.99,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/110710"
   },
   "verifica": "latte (lattosio) e glutine",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "lonza": {
   "nome": "Fettine di lonza",
   "rep": 1,
   "kcal": 146,
   "p": 20.7,
   "c": 0,
   "f": 7,
   "conf": 200,
   "eur": 2.5,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/105210"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-10-21",
    "prodotto": "Fettine sottili di lonza Conad 200 g",
    "url": "https://spesaonline.conad.it/c/carne-di-suino--0203"
   }
  },
  "guanciale": {
   "nome": "Guanciale",
   "rep": 1,
   "kcal": 655,
   "p": 6.5,
   "c": 0,
   "f": 69,
   "conf": 150,
   "eur": 2.79,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "crudo": {
   "nome": "Prosciutto crudo",
   "rep": 1,
   "kcal": 235,
   "p": 27.8,
   "c": 0.1,
   "f": 13.7,
   "conf": 100,
   "eur": 2.99,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/110535"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "salmone": {
   "nome": "Tranci di salmone",
   "rep": 2,
   "kcal": 185,
   "p": 18.4,
   "c": 1,
   "f": 12,
   "conf": 250,
   "eur": 6.49,
   "all": [
    "pesce"
   ],
   "tipo": "f",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/122400"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "merluzzo": {
   "nome": "Filetti di merluzzo",
   "rep": 6,
   "kcal": 71,
   "p": 17,
   "c": 0,
   "f": 0.3,
   "conf": 500,
   "eur": 4.65,
   "all": [
    "pesce"
   ],
   "tipo": "f",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/121410"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-12-23",
    "prodotto": "Filetti di merluzzo surgelati Conad 500 g",
    "url": "https://spesaonline.conad.it/c/pesce-al-naturale-surgelato--1102"
   }
  },
  "gamberi": {
   "nome": "Code di gambero sgusciate",
   "rep": 6,
   "kcal": 71,
   "p": 13.6,
   "c": 2.9,
   "f": 0.6,
   "conf": 300,
   "eur": 5.49,
   "all": [
    "crostacei",
    "solfiti"
   ],
   "tipo": "f",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/128100"
   },
   "verifica": "solfiti",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "piselli": {
   "nome": "Piselli",
   "rep": 6,
   "kcal": 61,
   "p": 5.4,
   "c": 6.5,
   "f": 0.3,
   "conf": 450,
   "eur": 1.69,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/004730"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "spinaci": {
   "nome": "Spinaci in cubetti",
   "rep": 6,
   "kcal": 15,
   "p": 2.8,
   "c": 0,
   "f": 0,
   "conf": 450,
   "eur": 1.59,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005710"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "pomodorini": {
   "nome": "Pomodorini",
   "rep": 0,
   "kcal": 37,
   "p": 1.1,
   "c": 7.2,
   "f": 0.4,
   "conf": 500,
   "eur": 1.99,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/006650"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "patate": {
   "nome": "Patate",
   "rep": 0,
   "kcal": 72,
   "p": 2,
   "c": 16,
   "f": 0.1,
   "conf": null,
   "eur": 1.4,
   "all": [],
   "tipo": "v",
   "ed": 0.83,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/006500"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "carote": {
   "nome": "Carote",
   "rep": 0,
   "kcal": 41,
   "p": 1.1,
   "c": 7.6,
   "f": 0.2,
   "conf": null,
   "eur": 1.3,
   "all": [],
   "tipo": "v",
   "ed": 0.95,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005150"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "cipolla": {
   "nome": "Cipolle",
   "rep": 0,
   "kcal": 28,
   "p": 1,
   "c": 5.7,
   "f": 0.1,
   "conf": null,
   "eur": 1.5,
   "all": [],
   "tipo": "v",
   "ed": 0.83,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005300"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "sedano": {
   "nome": "Sedano",
   "rep": 0,
   "kcal": 23,
   "p": 2.3,
   "c": 2.4,
   "f": 0.2,
   "conf": null,
   "eur": 1.8,
   "all": [
    "sedano"
   ],
   "tipo": "v",
   "ed": 0.8,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005680"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "porri": {
   "nome": "Porri",
   "rep": 0,
   "kcal": 35,
   "p": 2.1,
   "c": 5.2,
   "f": 0.1,
   "conf": null,
   "eur": 2.5,
   "all": [],
   "tipo": "v",
   "ed": 0.77,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005650"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "broccoli": {
   "nome": "Broccoli",
   "rep": 0,
   "kcal": 33,
   "p": 3,
   "c": 3.1,
   "f": 0.4,
   "conf": null,
   "eur": 2.5,
   "all": [],
   "tipo": "v",
   "ed": 0.51,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005110"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "cavolfiore": {
   "nome": "Cavolfiore",
   "rep": 0,
   "kcal": 30,
   "p": 3.2,
   "c": 2.7,
   "f": 0.2,
   "conf": null,
   "eur": 2.2,
   "all": [],
   "tipo": "v",
   "ed": 0.66,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005160"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "zucca": {
   "nome": "Zucca",
   "rep": 0,
   "kcal": 29,
   "p": 1.1,
   "c": 3.5,
   "f": 0.1,
   "conf": null,
   "eur": 1.9,
   "all": [],
   "tipo": "v",
   "ed": 0.81,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005720"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "finocchi": {
   "nome": "Finocchi",
   "rep": 0,
   "kcal": 15,
   "p": 1.2,
   "c": 1.5,
   "f": 0,
   "conf": null,
   "eur": 2.2,
   "all": [],
   "tipo": "v",
   "ed": 0.59,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005320"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "radicchio": {
   "nome": "Radicchio",
   "rep": 0,
   "kcal": 19,
   "p": 1.4,
   "c": 1.6,
   "f": 0.1,
   "conf": null,
   "eur": 2.9,
   "all": [],
   "tipo": "v",
   "ed": 0.72,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005440"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "cime": {
   "nome": "Cime di rapa",
   "rep": 0,
   "kcal": 28,
   "p": 2.9,
   "c": 2,
   "f": 0.3,
   "conf": null,
   "eur": 2.8,
   "all": [],
   "tipo": "v",
   "ed": 0.6,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005090"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "cavolonero": {
   "nome": "Cavolo nero",
   "rep": 0,
   "kcal": 38,
   "p": 3.3,
   "c": 4,
   "f": 0.7,
   "conf": null,
   "eur": 3.2,
   "all": [],
   "tipo": "v",
   "ed": 0.6,
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "funghi": {
   "nome": "Funghi champignon",
   "rep": 0,
   "kcal": 24,
   "p": 3.7,
   "c": 0.8,
   "f": 0.2,
   "conf": 300,
   "eur": 1.99,
   "all": [],
   "tipo": "v",
   "ed": 0.95,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/006000"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "rucola": {
   "nome": "Rucola",
   "rep": 0,
   "kcal": 30,
   "p": 2.6,
   "c": 3.9,
   "f": 0.3,
   "conf": 100,
   "eur": 1.19,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005460"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "limone": {
   "nome": "Limoni",
   "rep": 0,
   "kcal": 16,
   "p": 0.6,
   "c": 2.5,
   "f": 0,
   "conf": null,
   "pz": 80,
   "eur": 2.3,
   "all": [],
   "tipo": "v",
   "ed": 0.64,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/008030"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "arancia": {
   "nome": "Arance",
   "rep": 0,
   "kcal": 37,
   "p": 0.7,
   "c": 7.8,
   "f": 0.2,
   "conf": null,
   "pz": 160,
   "eur": 1.7,
   "all": [],
   "tipo": "v",
   "ed": 0.8,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/008000"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "tofu": {
   "nome": "Tofu",
   "rep": 7,
   "kcal": 125,
   "p": 13,
   "c": 1.5,
   "f": 7.5,
   "conf": 250,
   "eur": 2.29,
   "all": [
    "soia"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "salsasoia": {
   "nome": "Salsa di soia",
   "rep": 7,
   "kcal": 66,
   "p": 8.7,
   "c": 8.3,
   "f": 0,
   "conf": 250,
   "eur": 2.19,
   "all": [
    "soia",
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/509020"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "noci": {
   "nome": "Noci sgusciate",
   "rep": 7,
   "kcal": 702,
   "p": 14.3,
   "c": 5.1,
   "f": 68.1,
   "conf": 150,
   "eur": 2.99,
   "all": [
    "guscio"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/008570"
   },
   "verifica": "altra frutta a guscio e arachidi",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "olio": {
   "nome": "Olio extravergine d'oliva",
   "kcal": 899,
   "p": 0,
   "c": 0,
   "f": 99.9,
   "base": true,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/009210"
   }
  },
  "burro": {
   "nome": "Burro",
   "kcal": 758,
   "p": 0.8,
   "c": 1.1,
   "f": 83.4,
   "base": true,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/190010"
   }
  },
  "aglio": {
   "nome": "Aglio",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "rosmarino": {
   "nome": "Rosmarino",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "salvia": {
   "nome": "Salvia",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "origano": {
   "nome": "Origano",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "peperoncino": {
   "nome": "Peperoncino",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "curry": {
   "nome": "Curry in polvere",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [
    "senape",
    "sedano"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   },
   "verifica": "senape, sedano e glutine"
  },
  "paprika": {
   "nome": "Paprika dolce",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   },
   "verifica": "tracce di allergeni"
  },
  "capperi": {
   "nome": "Capperi",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "brodo": {
   "nome": "Brodo vegetale",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [
    "sedano"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   },
   "verifica": "sedano, glutine e latte"
  },
  "sale": {
   "nome": "Sale e pepe",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "pennesg": {
   "nome": "Penne senza glutine",
   "rep": 4,
   "kcal": 358,
   "p": 6.5,
   "c": 79,
   "f": 1.5,
   "conf": 400,
   "eur": 1.99,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "etichetta",
    "url": "https://spesaonline.conad.it/p/barilla-pasta-penne-rigate-senza-glutine-400-g--10699359"
   },
   "verifica": "soia e senape",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "quinoa": {
   "nome": "Quinoa",
   "rep": 4,
   "conf": 400,
   "eur": 2.49,
   "all": [],
   "tipo": "v",
   "kcal": 376,
   "p": 15.4,
   "c": 57.8,
   "f": 8.1,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000096"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-09-27",
    "prodotto": "Quinoa Conad 400 g",
    "url": "https://spesaonline.conad.it/p/conad-quinoa-400-g--404086"
   }
  },
  "farinaceci": {
   "nome": "Farina di ceci",
   "rep": 4,
   "kcal": 350,
   "p": 21,
   "c": 50,
   "f": 6,
   "conf": 500,
   "eur": 1.99,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "stima"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "stima"
   }
  },
  "verza": {
   "nome": "Verza",
   "rep": 0,
   "conf": null,
   "eur": 1.9,
   "all": [],
   "tipo": "v",
   "kcal": 29,
   "p": 2,
   "c": 3.8,
   "f": 0.1,
   "ed": 0.92,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005210"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "mandorle": {
   "nome": "Mandorle sgusciate",
   "rep": 7,
   "conf": 100,
   "eur": 1.79,
   "all": [
    "guscio"
   ],
   "tipo": "v",
   "kcal": 628,
   "p": 22,
   "c": 4.6,
   "f": 55.3,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/008540"
   },
   "verifica": "altra frutta a guscio e arachidi",
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-10-21",
    "prodotto": "Mandorle sgusciate Conad 100 g",
    "url": "https://spesaonline.conad.it/c/frutta-secca--0102"
   }
  },
  "tamari": {
   "nome": "Salsa tamari senza glutine",
   "rep": 7,
   "conf": 250,
   "eur": 3.49,
   "all": [
    "soia"
   ],
   "tipo": "v",
   "kcal": 66,
   "p": 8.7,
   "c": 8.3,
   "f": 0,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/509020"
   },
   "verifica": "dicitura “senza glutine”, se vi serve",
   "prezzo": {
    "fonte": "stima"
   }
  }
 },
 "ricette": [
  {
   "id": "carbonara",
   "nome": "Spaghetti alla carbonara",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "spag",
    "#f2c84b",
    [
     "#a8432f",
     "#3a2a20",
     "#fff3c9"
    ]
   ],
   "ing": {
    "spaghetti": 90,
    "guanciale": 40,
    "uova": 82,
    "pecorino": 20,
    "sale": 1
   },
   "passi": [
    "Taglia il guanciale a listarelle e fallo rosolare a fuoco medio in padella, senza olio, per circa 8 minuti. Spegni e tieni da parte il grasso.",
    "Sbatti uova e pecorino con abbondante pepe fino ad avere una crema densa.",
    "Cuoci gli spaghetti in acqua poco salata e scolali un minuto prima, tenendo una tazza d'acqua di cottura.",
    "Salta la pasta nella padella del guanciale per un minuto, poi spegni il fuoco.",
    "Aspetta 30 secondi, versa la crema di uova e mescola in fretta. Aggiungi poca acqua di cottura finché il condimento vela gli spaghetti."
   ]
  },
  {
   "id": "orecchiette",
   "nome": "Orecchiette alle cime di rapa",
   "min": 25,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "corta",
    "#f0dfae",
    [
     "#2f7a3b",
     "#3f8f45",
     "#c23b2a"
    ]
   ],
   "ing": {
    "orecchiette": 90,
    "cime": 200,
    "acciughe": 8,
    "olio": 12,
    "aglio": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Pulisci le cime di rapa tenendo foglie tenere e infiorescenze.",
    "Porta a bollore l'acqua salata e cuoci insieme orecchiette e cime per il tempo indicato sulla pasta.",
    "Scalda l'olio con aglio, peperoncino e acciughe a fuoco basso finché le acciughe si sciolgono.",
    "Scola, versa tutto in padella e salta 2 minuti con un mestolo d'acqua di cottura."
   ]
  },
  {
   "id": "norcina",
   "nome": "Penne salsiccia e funghi",
   "min": 25,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "corta",
    "#efd59a",
    [
     "#8f4a32",
     "#b98a62",
     "#6e4a34"
    ]
   ],
   "ing": {
    "penne": 90,
    "salsiccia": 80,
    "funghi": 100,
    "cipolla": 30,
    "parmigiano": 10,
    "olio": 5,
    "sale": 1
   },
   "passi": [
    "Fai appassire la cipolla tritata nell'olio per 5 minuti.",
    "Unisci la salsiccia sbriciolata senza pelle e falla dorare a fuoco vivo.",
    "Aggiungi i funghi a fette, sala poco e cuoci finché la loro acqua è evaporata, circa 8 minuti.",
    "Scola le penne al dente, saltale nel sugo con poca acqua di cottura e finisci con il parmigiano."
   ]
  },
  {
   "id": "pastaceci",
   "nome": "Pasta e ceci al rosmarino",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#d99a4e",
    [
     "#f1d58c",
     "#f1d58c",
     "#4d7a3c",
     "#e9c06a"
    ]
   ],
   "ing": {
    "penne": 60,
    "ceci": 120,
    "passata": 60,
    "cipolla": 30,
    "olio": 10,
    "rosmarino": 1,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Soffriggi cipolla, aglio e rosmarino nell'olio per 5 minuti.",
    "Aggiungi i ceci scolati e la passata, copri con 350 ml di acqua a persona e fai sobbollire 10 minuti.",
    "Frulla circa un terzo dei ceci e rimettili in pentola: servono a dare cremosità.",
    "Versa la pasta e cuocila direttamente nella zuppa, mescolando spesso e aggiungendo acqua calda se serve.",
    "Lascia riposare 3 minuti e servi con un filo d’olio."
   ]
  },
  {
   "id": "pestopatate",
   "nome": "Spaghetti al pesto con patate",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "spag",
    "#8fb04a",
    [
     "#f0dc92",
     "#f0dc92",
     "#4f8033"
    ]
   ],
   "ing": {
    "spaghetti": 80,
    "pesto": 35,
    "patate": 80,
    "sale": 1
   },
   "passi": [
    "Taglia le patate a cubetti di un centimetro e buttale nell'acqua bollente salata.",
    "Dopo 3 minuti aggiungi gli spaghetti e cuoci tutto insieme.",
    "Stempera il pesto in una ciotola con due cucchiai d'acqua di cottura.",
    "Scola pasta e patate e condiscile nella ciotola, lontano dal fuoco."
   ]
  },
  {
   "id": "pomodoro",
   "nome": "Penne al pomodoro e ricotta",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "corta",
    "#e2603a",
    [
     "#fff8ea",
     "#fff8ea",
     "#3f8f45"
    ]
   ],
   "ing": {
    "penne": 90,
    "passata": 150,
    "ricotta": 60,
    "olio": 8,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Scalda l'olio con l'aglio schiacciato, versa la passata, sala e cuoci 12 minuti.",
    "Cuoci le penne e scolale al dente.",
    "Lavora metà della ricotta con un cucchiaio d'acqua di cottura e uniscila al sugo a fuoco spento.",
    "Condisci la pasta e completa con il resto della ricotta a fiocchi."
   ]
  },
  {
   "id": "tonnolimone",
   "nome": "Spaghetti tonno, limone e capperi",
   "min": 15,
   "stile": [],
   "box": 1,
   "img": [
    "spag",
    "#f1d98a",
    [
     "#c98f7a",
     "#d9a38c",
     "#4d6b35",
     "#f7e04b"
    ]
   ],
   "ing": {
    "spaghetti": 90,
    "tonno": 84,
    "limone": 40,
    "olio": 12,
    "capperi": 1,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Fai insaporire olio, aglio e capperi sciacquati per 2 minuti a fuoco basso.",
    "Grattugia la scorza del limone e spremi il succo.",
    "Scola gli spaghetti e saltali in padella con un po' d'acqua di cottura.",
    "A fuoco spento aggiungi tonno sgocciolato, scorza e succo. Mescola e servi subito."
   ]
  },
  {
   "id": "cavolfiore",
   "nome": "Pasta con cavolfiore, olive e acciughe",
   "min": 30,
   "stile": [],
   "box": 1,
   "img": [
    "corta",
    "#efdcae",
    [
     "#fff6e0",
     "#fff6e0",
     "#3b2f3f",
     "#a8653f"
    ]
   ],
   "ing": {
    "penne": 85,
    "cavolfiore": 180,
    "olive": 25,
    "acciughe": 8,
    "olio": 12,
    "aglio": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Lessa le cimette di cavolfiore in acqua salata per 10 minuti e raccoglile con la schiumarola: l'acqua serve per la pasta.",
    "Sciogli le acciughe in olio con aglio e peperoncino.",
    "Unisci cavolfiore e olive e schiaccia una parte delle cimette con il cucchiaio.",
    "Cuoci la pasta nella stessa acqua, scolala al dente e saltala nel condimento."
   ]
  },
  {
   "id": "gnocchisorr",
   "nome": "Gnocchi alla sorrentina",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "gnocchi",
    "#d9482e",
    [
     "#fff6e6",
     "#fff6e6",
     "#3f8f45"
    ]
   ],
   "ing": {
    "gnocchi": 250,
    "passata": 175,
    "mozzarella": 62,
    "parmigiano": 10,
    "olio": 8,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Prepara un sugo veloce con olio, aglio e passata: 12 minuti a fuoco medio.",
    "Accendi il grill del forno a 220 °C.",
    "Lessa gli gnocchi e scolali appena vengono a galla.",
    "Mescolali al sugo in una pirofila, copri con mozzarella ben sgocciolata e parmigiano.",
    "Gratina 5 minuti, finché la superficie è dorata."
   ]
  },
  {
   "id": "gnocchizucca",
   "nome": "Gnocchi crema di zucca e noci",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "gnocchi",
    "#ef9a34",
    [
     "#fbe7b5",
     "#8a5a35",
     "#a8713f",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "gnocchi": 250,
    "zucca": 200,
    "cipolla": 30,
    "noci": 15,
    "olio": 10,
    "salvia": 1,
    "sale": 1
   },
   "passi": [
    "Rosola la cipolla nell'olio, aggiungi la zucca a cubetti e mezzo bicchiere d'acqua. Copri e cuoci 15 minuti.",
    "Frulla la zucca fino a ottenere una crema liscia e regola di sale.",
    "Tosta le noci spezzettate in padella con la salvia per 2 minuti.",
    "Lessa gli gnocchi, condiscili con la crema e completa con noci e salvia."
   ]
  },
  {
   "id": "risozucca",
   "nome": "Risotto zucca e scamorza",
   "min": 35,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "riso",
    "#f0a63c",
    [
     "#e07a24",
     "#e07a24",
     "#fff0cf"
    ]
   ],
   "ing": {
    "riso": 85,
    "zucca": 180,
    "cipolla": 30,
    "scamorza": 35,
    "burro": 10,
    "olio": 5,
    "brodo": 1,
    "sale": 1
   },
   "passi": [
    "Stufa cipolla e zucca a cubetti piccoli nell'olio per 10 minuti.",
    "Aggiungi il riso e tostalo 2 minuti.",
    "Tieni pronti circa 350 ml di brodo caldo a persona e versalo un mestolo alla volta, per 16-18 minuti.",
    "Spegni, manteca con burro e scamorza a dadini e lascia riposare 2 minuti coperto."
   ]
  },
  {
   "id": "risoradicchio",
   "nome": "Risotto al radicchio e noci",
   "min": 35,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "riso",
    "#c98aa0",
    [
     "#7c1f3d",
     "#7c1f3d",
     "#a8713f"
    ]
   ],
   "ing": {
    "riso": 85,
    "radicchio": 120,
    "cipolla": 30,
    "noci": 12,
    "burro": 10,
    "parmigiano": 12,
    "olio": 5,
    "brodo": 1,
    "sale": 1
   },
   "passi": [
    "Fai appassire la cipolla nell'olio e aggiungi il radicchio a striscioline per 5 minuti.",
    "Unisci il riso, tostalo, poi versa poco alla volta il brodo caldo, circa 350 ml a persona.",
    "Cuoci 16-18 minuti mescolando.",
    "Manteca fuori dal fuoco con burro e parmigiano e finisci con le noci."
   ]
  },
  {
   "id": "risilimone",
   "nome": "Risotto limone e gamberi",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "riso",
    "#f6e6a4",
    [
     "#ef8a63",
     "#ef8a63",
     "#f7d831"
    ]
   ],
   "ing": {
    "riso": 85,
    "gamberi": 100,
    "limone": 40,
    "cipolla": 30,
    "burro": 10,
    "olio": 5,
    "brodo": 1,
    "sale": 1
   },
   "passi": [
    "Sposta i gamberi dal freezer al frigorifero la mattina, poi asciugali bene.",
    "Rosola la cipolla nell'olio, tosta il riso e cuocilo per circa 16 minuti con il brodo caldo, circa 350 ml a persona.",
    "Salta i gamberi in padella rovente un minuto per lato.",
    "Manteca il riso con burro, scorza e succo di limone. Servi con i gamberi sopra."
   ]
  },
  {
   "id": "farrofeta",
   "nome": "Farro tiepido con zucca e feta",
   "min": 35,
   "stile": [],
   "box": 1,
   "img": [
    "riso",
    "#d9b274",
    [
     "#ef8b2c",
     "#ef8b2c",
     "#ffffff",
     "#4f8a3f"
    ]
   ],
   "ing": {
    "farro": 80,
    "zucca": 200,
    "feta": 50,
    "rucola": 25,
    "olio": 10,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Taglia la zucca a cubetti, condiscila con metà olio e rosmarino e inforna a 200 °C per 25 minuti.",
    "Lessa il farro in acqua salata per il tempo indicato sulla confezione, poi scolalo.",
    "Mescola farro, zucca e il resto dell'olio e lascia intiepidire.",
    "Aggiungi rucola e feta sbriciolata al momento di servire."
   ]
  },
  {
   "id": "couscousceci",
   "nome": "Couscous speziato con ceci e carote",
   "min": 20,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "riso",
    "#e8bd57",
    [
     "#ef7f2d",
     "#f3dca0",
     "#f3dca0",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "couscous": 75,
    "ceci": 120,
    "carote": 100,
    "cipolla": 40,
    "olio": 10,
    "curry": 1,
    "sale": 1
   },
   "passi": [
    "Rosola cipolla e carote a dadini nell'olio con il curry per 8 minuti.",
    "Aggiungi i ceci scolati e falli insaporire 3 minuti.",
    "Versa sul couscous lo stesso peso di acqua bollente salata, copri 5 minuti e sgrana con una forchetta.",
    "Unisci le verdure e servi caldo o a temperatura ambiente."
   ]
  },
  {
   "id": "minestrone",
   "nome": "Minestrone d'inverno con farro",
   "min": 50,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#b9813f",
    [
     "#ef7f2d",
     "#3f8f45",
     "#f3dca0",
     "#8c3f35",
     "#2f6b38"
    ]
   ],
   "ing": {
    "farro": 40,
    "borlotti": 100,
    "carote": 60,
    "sedano": 40,
    "patate": 100,
    "cavolonero": 60,
    "cipolla": 30,
    "olio": 10,
    "sale": 1
   },
   "passi": [
    "Taglia tutte le verdure a pezzetti regolari.",
    "Fai un soffritto con olio, cipolla, carote e sedano per 6 minuti.",
    "Aggiungi patate, cavolo nero e 400 ml d'acqua a persona. Cuoci 15 minuti.",
    "Unisci farro e borlotti e prosegui per circa 20 minuti.",
    "Aggiusta di sale e servi con un filo d’olio a crudo."
   ]
  },
  {
   "id": "lenticchie",
   "nome": "Zuppa di lenticchie e carote",
   "min": 45,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#8f5a34",
    [
     "#5f3a22",
     "#5f3a22",
     "#ef7f2d",
     "#4d7a3c"
    ]
   ],
   "ing": {
    "lenticchie": 80,
    "carote": 70,
    "cipolla": 30,
    "pelati": 100,
    "pane": 50,
    "olio": 10,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Sciacqua le lenticchie sotto acqua corrente.",
    "Rosola cipolla e carote a dadini nell'olio con il rosmarino.",
    "Aggiungi le lenticchie e 400 ml d'acqua a persona e cuoci 20 minuti a fuoco dolce.",
    "Unisci i pelati schiacciati e cuoci altri 15 minuti: se li metti prima, le lenticchie restano dure.",
    "Sala solo alla fine e servi con il pane tostato."
   ]
  },
  {
   "id": "vellutata",
   "nome": "Vellutata di porri e patate",
   "min": 35,
   "stile": [],
   "box": 1,
   "img": [
    "zuppa",
    "#e6dba0",
    [
     "#7fae55",
     "#c98f4a",
     "#c98f4a"
    ]
   ],
   "ing": {
    "porri": 180,
    "patate": 200,
    "pane": 60,
    "yogurt": 40,
    "olio": 10,
    "brodo": 1,
    "sale": 1
   },
   "passi": [
    "Affetta i porri sottili e stufali nell'olio per 8 minuti senza farli colorire.",
    "Aggiungi le patate a cubetti, copri di brodo e cuoci 18 minuti.",
    "Frulla e regola la densità con altro brodo.",
    "Servi con un cucchiaio di yogurt e crostini di pane tostato."
   ]
  },
  {
   "id": "ribollita",
   "nome": "Zuppa toscana di cannellini e cavolo nero",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#a98a45",
    [
     "#2f6b38",
     "#2f6b38",
     "#f6ebcb",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "cannellini": 140,
    "cavolonero": 120,
    "carote": 50,
    "cipolla": 30,
    "passata": 50,
    "pane": 70,
    "olio": 12,
    "sale": 1
   },
   "passi": [
    "Soffriggi cipolla e carote nell'olio per 6 minuti.",
    "Aggiungi il cavolo nero senza coste e fallo appassire.",
    "Versa passata, cannellini e 350 ml d'acqua a persona. Cuoci 25 minuti.",
    "Metti il pane a pezzi nei piatti, versa la zuppa e aspetta 5 minuti prima di mangiare."
   ]
  },
  {
   "id": "dahl",
   "nome": "Dahl di lenticchie al cocco",
   "min": 45,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#dc9a32",
    [
     "#b56a24",
     "#b56a24",
     "#fff4dc",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "lenticchie": 70,
    "basmati": 50,
    "cocco": 80,
    "pelati": 100,
    "cipolla": 40,
    "curry": 1,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Rosola cipolla, aglio e curry con un cucchiaio della parte densa del latte di cocco.",
    "Aggiungi le lenticchie sciacquate e 300 ml d'acqua a persona. Copri e cuoci 20 minuti.",
    "Unisci i pelati schiacciati e il resto del latte di cocco, sala e cuoci scoperto altri 15 minuti.",
    "Servi con il riso basmati lessato a parte."
   ]
  },
  {
   "id": "pollocurry",
   "nome": "Pollo al curry con basmati",
   "min": 25,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "riso",
    "#fbf4e2",
    [
     "#e3a02f",
     "#e3a02f",
     "#d18a22",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "pollo": 150,
    "basmati": 70,
    "cocco": 80,
    "cipolla": 50,
    "olio": 6,
    "curry": 1,
    "sale": 1
   },
   "passi": [
    "Metti a cuocere il riso basmati.",
    "Rosola la cipolla affettata nell'olio con il curry per 4 minuti.",
    "Aggiungi il pollo a bocconcini e fallo dorare su tutti i lati.",
    "Versa il latte di cocco e cuoci 8 minuti, finché il pollo è cotto anche al centro.",
    "Servi sul riso."
   ]
  },
  {
   "id": "pollobroccoli",
   "nome": "Pollo saltato con broccoli e soia",
   "min": 20,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "riso",
    "#fbf4e2",
    [
     "#3f8f45",
     "#3f8f45",
     "#b0733a",
     "#b0733a"
    ]
   ],
   "ing": {
    "pollo": 150,
    "broccoli": 180,
    "basmati": 65,
    "salsasoia": 15,
    "olio": 8,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Cuoci il riso. Sbollenta le cimette di broccoli per 3 minuti e scolale.",
    "Taglia il pollo a strisce e saltalo in padella rovente con olio e aglio per 5 minuti.",
    "Aggiungi i broccoli e la salsa di soia e salta ancora 2 minuti.",
    "Servi con il riso. Assaggia prima di salare."
   ]
  },
  {
   "id": "pollolimone",
   "nome": "Pollo al limone con patate",
   "min": 45,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "fetta",
    "#e2ad5c",
    [
     "#f0cf6a",
     "#f0cf6a",
     "#f7e04b",
     "#4d7a3c"
    ]
   ],
   "ing": {
    "pollo": 160,
    "patate": 250,
    "limone": 40,
    "olio": 12,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le patate a spicchi, condiscile con metà olio, rosmarino e sale. Inforna a 200 °C per 35 minuti.",
    "Rosola il petto di pollo a fette nel resto dell’olio, 3 minuti per lato.",
    "Versa il succo di limone e due cucchiai d'acqua e lascia restringere la salsa.",
    "Servi il pollo con la sua salsa e le patate."
   ]
  },
  {
   "id": "polpette",
   "nome": "Polpette al sugo con piselli",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "gnocchi",
    "#c9432b",
    [
     "#7a3f28",
     "#6fae4c",
     "#6fae4c"
    ]
   ],
   "ing": {
    "macinato": 120,
    "pane": 50,
    "uova": 27.5,
    "passata": 175,
    "piselli": 80,
    "parmigiano": 10,
    "olio": 8,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Ammolla metà del pane in acqua e strizzalo.",
    "Impasta il macinato con pane ammollato, uovo e parmigiano. Forma polpette grandi come una noce.",
    "Rosolale nell'olio con l'aglio schiacciato, su tutti i lati, poi togli l'aglio.",
    "Aggiungi passata e piselli e cuoci coperto 20 minuti.",
    "Servi con il resto del pane."
   ]
  },
  {
   "id": "chili",
   "nome": "Chili di manzo e fagioli",
   "min": 35,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#a83a22",
    [
     "#5e2418",
     "#5e2418",
     "#f6ebcb",
     "#e9b23c"
    ]
   ],
   "ing": {
    "macinato": 100,
    "borlotti": 120,
    "pelati": 150,
    "cipolla": 40,
    "basmati": 50,
    "olio": 6,
    "paprika": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Rosola la cipolla nell'olio con paprika e peperoncino.",
    "Aggiungi il macinato e fallo dorare a fuoco vivo.",
    "Unisci pelati e fagioli e cuoci 25 minuti a fuoco medio-basso.",
    "Servi con il riso lessato."
   ]
  },
  {
   "id": "lonzafunghi",
   "nome": "Scaloppine di lonza ai funghi",
   "min": 25,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#d9a877",
    [
     "#b98a62",
     "#b98a62",
     "#f0dc92",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "lonza": 150,
    "funghi": 150,
    "patate": 200,
    "burro": 8,
    "olio": 6,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Lessa le patate a pezzi per 15 minuti e schiacciale con metà del burro.",
    "Salta i funghi a fette con olio e aglio finché sono dorati, poi mettili da parte.",
    "Nella stessa padella cuoci la lonza nel burro rimasto, 2 minuti per lato.",
    "Rimetti i funghi, aggiungi due cucchiai d'acqua, scalda un minuto e servi con le patate."
   ]
  },
  {
   "id": "polentasals",
   "nome": "Polenta con salsiccia e cavolo nero",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#a3492f",
    [
     "#f6cf4a",
     "#f6cf4a",
     "#2f6b38",
     "#2f6b38"
    ]
   ],
   "ing": {
    "polenta": 70,
    "salsiccia": 100,
    "cavolonero": 120,
    "olio": 6,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Rosola la salsiccia a pezzi in padella finché è cotta e dorata, circa 12 minuti.",
    "Aggiungi il cavolo nero a strisce con l'aglio e poca acqua. Copri per 8 minuti.",
    "Versa la farina a pioggia in 300 ml d'acqua salata bollente a persona e mescola per il tempo indicato sulla confezione.",
    "Servi la polenta con sopra salsiccia e cavolo."
   ]
  },
  {
   "id": "polentafunghi",
   "nome": "Polenta con funghi trifolati",
   "min": 25,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#f3c63f",
    [
     "#a87850",
     "#a87850",
     "#8a5f3f",
     "#4d7a3c"
    ]
   ],
   "ing": {
    "polenta": 80,
    "funghi": 200,
    "olio": 14,
    "aglio": 1,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Salta i funghi a fette in olio e aglio a fuoco vivo finché sono asciutti e dorati.",
    "Profuma con rosmarino tritato, sala e tieni in caldo.",
    "Cuoci la polenta in 330 ml d'acqua salata a persona, mescolando.",
    "Servi la polenta morbida con i funghi e un filo d’olio."
   ]
  },
  {
   "id": "salmonefinocchi",
   "nome": "Salmone al forno con finocchi e arancia",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "fetta",
    "#f08a62",
    [
     "#eaf0cf",
     "#eaf0cf",
     "#f59a23",
     "#7fae55"
    ]
   ],
   "ing": {
    "salmone": 125,
    "finocchi": 200,
    "arancia": 80,
    "pane": 50,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Affetta sottili i finocchi, condiscili con metà olio e sale e inforna a 200 °C per 12 minuti.",
    "Appoggia il salmone sui finocchi, aggiungi l’altra metà dell’olio e cuoci altri 12 minuti.",
    "Pela l'arancia al vivo e tagliala a fettine.",
    "Completa con l'arancia e servi con il pane."
   ]
  },
  {
   "id": "merluzzo",
   "nome": "Merluzzo con pomodorini e olive",
   "min": 25,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#fdf3e2",
    [
     "#e0452e",
     "#e0452e",
     "#3b2f3f",
     "#3f8f45"
    ]
   ],
   "ing": {
    "merluzzo": 200,
    "pomodorini": 150,
    "olive": 25,
    "patate": 200,
    "olio": 10,
    "capperi": 1,
    "origano": 1,
    "sale": 1
   },
   "passi": [
    "Sposta il merluzzo dal freezer al frigorifero la mattina. Lessa le patate a fette spesse per 12 minuti.",
    "Scalda l'olio e fai appassire i pomodorini tagliati a metà con olive e capperi per 6 minuti.",
    "Adagia il merluzzo asciugato, copri e cuoci 8 minuti senza girarlo, finché si sfalda.",
    "Spolvera di origano e servi con le patate."
   ]
  },
  {
   "id": "gamberiwok",
   "nome": "Riso saltato gamberi e piselli",
   "min": 25,
   "stile": [
    "asporto"
   ],
   "box": 0,
   "img": [
    "riso",
    "#f5e2ae",
    [
     "#ef8a63",
     "#ef8a63",
     "#6fae4c",
     "#f2c02c"
    ]
   ],
   "ing": {
    "basmati": 80,
    "gamberi": 100,
    "piselli": 70,
    "uova": 55,
    "salsasoia": 12,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Sposta i gamberi dal freezer al frigorifero la mattina. Lessa il riso al dente, scolalo e allargalo su un piatto a raffreddare.",
    "Strapazza le uova in padella con poco olio e mettile da parte.",
    "Salta piselli e gamberi a fuoco vivo per 4 minuti.",
    "Aggiungi riso, uova e salsa di soia e salta ancora 2 minuti."
   ]
  },
  {
   "id": "frittata",
   "nome": "Frittata al forno di patate e cipolle",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "tondo",
    "#f3c448",
    [
     "#e0a63a",
     "#c98a3a",
     "#7fae55"
    ]
   ],
   "ing": {
    "uova": 110,
    "patate": 180,
    "cipolla": 60,
    "parmigiano": 10,
    "pane": 40,
    "olio": 10,
    "sale": 1
   },
   "passi": [
    "Affetta sottili patate e cipolle e cuocile in padella con olio e poca acqua per 12 minuti.",
    "Sbatti le uova con parmigiano, sale e pepe.",
    "Mescola tutto, versa in una teglia piccola con carta forno e cuoci a 190 °C per 18 minuti.",
    "Servi tiepida, con il pane."
   ]
  },
  {
   "id": "shakshuka",
   "nome": "Uova in purgatorio con ceci",
   "min": 25,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "uova",
    "#d0432a",
    [
     "#f3dca0",
     "#f3dca0",
     "#3f8f45"
    ]
   ],
   "ing": {
    "uova": 110,
    "pelati": 200,
    "ceci": 80,
    "pane": 70,
    "cipolla": 30,
    "olio": 8,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Soffriggi la cipolla nell'olio con il peperoncino.",
    "Aggiungi pelati schiacciati e ceci e cuoci 12 minuti: il sugo deve restare denso.",
    "Fai delle conche con il cucchiaio e rompi un uovo in ognuna.",
    "Copri e cuoci 5 minuti, o di più se preferisci il tuorlo sodo. Servi con il pane."
   ]
  },
  {
   "id": "piadinacrudo",
   "nome": "Piadina crudo, stracchino e rucola",
   "min": 10,
   "stile": [
    "classici",
    "asporto"
   ],
   "box": 0,
   "img": [
    "tondo",
    "#ecd2a0",
    [
     "#c9574a",
     "#c9574a",
     "#ffffff",
     "#3f8f45"
    ]
   ],
   "ing": {
    "piadina": 120,
    "crudo": 50,
    "stracchino": 55,
    "rucola": 25
   },
   "passi": [
    "Scalda la piadina in una padella antiaderente, un minuto per lato.",
    "Spalma lo stracchino mentre è ancora calda.",
    "Aggiungi rucola e prosciutto, piega a metà e servi subito."
   ]
  },
  {
   "id": "piadinaceci",
   "nome": "Piadina con ceci croccanti e yogurt",
   "min": 25,
   "stile": [
    "asporto"
   ],
   "box": 0,
   "img": [
    "tondo",
    "#ecd2a0",
    [
     "#d79a45",
     "#d79a45",
     "#ffffff",
     "#3f8f45"
    ]
   ],
   "ing": {
    "piadina": 120,
    "ceci": 120,
    "yogurt": 60,
    "rucola": 25,
    "olio": 6,
    "paprika": 1,
    "sale": 1
   },
   "passi": [
    "Asciuga bene i ceci, condiscili con olio, paprika e sale e inforna a 210 °C per 20 minuti.",
    "Mescola lo yogurt con sale e pepe.",
    "Scalda la piadina, spalma lo yogurt e farcisci con rucola e ceci."
   ]
  },
  {
   "id": "tofuwok",
   "nome": "Tofu croccante con broccoli",
   "min": 25,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "riso",
    "#fbf4e2",
    [
     "#e3b058",
     "#e3b058",
     "#3f8f45",
     "#3f8f45"
    ]
   ],
   "ing": {
    "tofu": 125,
    "broccoli": 180,
    "basmati": 70,
    "salsasoia": 18,
    "olio": 10,
    "aglio": 1
   },
   "passi": [
    "Premi il tofu tra due fogli di carta da cucina per 5 minuti e taglialo a cubi.",
    "Cuoci il riso e sbollenta i broccoli per 3 minuti.",
    "Rosola il tofu nell'olio senza muoverlo troppo, finché ogni lato è dorato.",
    "Aggiungi aglio, broccoli e salsa di soia, salta 2 minuti e servi sul riso."
   ]
  },
  {
   "id": "insfinocchi",
   "nome": "Insalata di finocchi, arance, olive e tonno",
   "min": 15,
   "stile": [],
   "box": 1,
   "img": [
    "insalata",
    "#e4ecc4",
    [
     "#f59a23",
     "#f59a23",
     "#3b2f3f",
     "#c98f7a"
    ]
   ],
   "ing": {
    "finocchi": 200,
    "arancia": 160,
    "olive": 25,
    "tonno": 84,
    "pane": 70,
    "olio": 12,
    "sale": 1
   },
   "passi": [
    "Affetta i finocchi sottilissimi e tienili 5 minuti in acqua fredda perché restino croccanti.",
    "Pela le arance al vivo e tagliale a rondelle.",
    "Unisci olive e tonno sgocciolato, condisci con olio, sale e pepe.",
    "Servi con il pane."
   ]
  },
  {
   "id": "insfagioli",
   "nome": "Insalata di cannellini, radicchio e noci",
   "min": 10,
   "stile": [],
   "box": 1,
   "img": [
    "insalata",
    "#8a2545",
    [
     "#f6ebcb",
     "#f6ebcb",
     "#a8713f",
     "#c44a6a"
    ]
   ],
   "ing": {
    "cannellini": 200,
    "radicchio": 100,
    "noci": 20,
    "pane": 70,
    "limone": 20,
    "olio": 10,
    "sale": 1
   },
   "passi": [
    "Sciacqua e scola i cannellini.",
    "Taglia il radicchio a strisce sottili.",
    "Prepara il condimento con olio, succo di limone, sale e pepe.",
    "Mescola tutto con le noci spezzettate e servi con il pane tostato."
   ]
  },
  {
   "id": "patatespinaci",
   "nome": "Crocchette al forno di patate e spinaci",
   "min": 65,
   "stile": [],
   "box": 1,
   "img": [
    "gnocchi",
    "#eef3dc",
    [
     "#c99a3d",
     "#5c8a3e",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "patate": 250,
    "spinaci": 120,
    "pane": 50,
    "ceci": 80,
    "olio": 12,
    "sale": 1
   },
   "passi": [
    "Lessa le patate con la buccia per 25 minuti, pelale e schiacciale.",
    "Scongela gli spinaci in padella e strizzali molto bene.",
    "Schiaccia i ceci e mescolali con patate, spinaci e sale. Forma le crocchette.",
    "Passale nel pane tostato e sbriciolato, ungile d'olio e cuoci a 200 °C per 18 minuti, girandole a metà."
   ]
  },
  {
   "id": "zuccacannellini",
   "nome": "Zucca arrosto con crema di cannellini",
   "min": 35,
   "stile": [],
   "box": 1,
   "img": [
    "fetta",
    "#ef8b2c",
    [
     "#f8efd4",
     "#f8efd4",
     "#a8713f",
     "#4d7a3c"
    ]
   ],
   "ing": {
    "zucca": 300,
    "cannellini": 200,
    "noci": 15,
    "pane": 60,
    "olio": 12,
    "limone": 20,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Taglia la zucca a fette di 2 cm, condiscila con metà olio e rosmarino e inforna a 200 °C per 28 minuti.",
    "Frulla i cannellini con il resto dell'olio, succo di limone e un po' d'acqua.",
    "Tosta le noci in padella per 2 minuti.",
    "Stendi la crema nel piatto, appoggia la zucca e finisci con le noci. Servi con il pane."
   ]
  },
  {
   "id": "pennebroccoli",
   "nome": "Penne senza glutine con broccoli e mandorle",
   "min": 25,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "corta",
    "#e9d08c",
    [
     "#3f8f45",
     "#2f7a3b",
     "#c99a6a"
    ]
   ],
   "ing": {
    "pennesg": 85,
    "broccoli": 180,
    "mandorle": 15,
    "olio": 12,
    "aglio": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Lessa le cimette di broccoli in abbondante acqua salata per 6 minuti e raccoglile con la schiumarola: l'acqua serve per la pasta.",
    "Tosta le mandorle tritate grosse in padella per 2 minuti e mettile da parte.",
    "Nella stessa padella scalda l'olio con aglio e peperoncino, unisci i broccoli e schiacciane una metà con il cucchiaio.",
    "Cuoci le penne nell'acqua dei broccoli, scolale al dente tenendo da parte una tazza d'acqua e saltale nel condimento.",
    "Completa con le mandorle."
   ]
  },
  {
   "id": "ragulenticchie",
   "nome": "Penne senza glutine al ragù di lenticchie",
   "min": 45,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "corta",
    "#e2a05a",
    [
     "#5f3a22",
     "#8f5a34",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "pennesg": 80,
    "lenticchie": 40,
    "passata": 120,
    "carote": 40,
    "cipolla": 30,
    "olio": 10,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Sciacqua le lenticchie e lessale in acqua non salata per 25 minuti, finché sono tenere. Scolale.",
    "Intanto rosola cipolla e carote tritate fini nell'olio con il rosmarino per 8 minuti.",
    "Aggiungi la passata e le lenticchie, sala e cuoci 12 minuti a fuoco basso.",
    "Cuoci le penne, scolale al dente e condiscile con il ragù e poca acqua di cottura."
   ]
  },
  {
   "id": "pennepomodorini",
   "nome": "Penne senza glutine con pomodorini, olive e capperi",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "corta",
    "#efc47a",
    [
     "#e0452e",
     "#e0452e",
     "#3b2f3f",
     "#4d6b35"
    ]
   ],
   "ing": {
    "pennesg": 90,
    "pomodorini": 150,
    "olive": 30,
    "olio": 10,
    "capperi": 1,
    "origano": 1,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Scalda l'olio con l'aglio e fai saltare i pomodorini tagliati a metà per 6 minuti a fuoco vivo.",
    "Unisci olive e capperi sciacquati e cuoci altri 3 minuti.",
    "Scola le penne al dente e finisci la cottura in padella con un mestolo d'acqua.",
    "Spegni e profuma con l’origano."
   ]
  },
  {
   "id": "farinata",
   "nome": "Farinata di ceci e cipolle con finocchi",
   "min": 70,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "tondo",
    "#e8b83c",
    [
     "#f3dca0",
     "#c98a3a",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "farinaceci": 70,
    "cipolla": 80,
    "finocchi": 150,
    "olio": 15,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Versa a filo 210 ml d'acqua a persona sulla farina di ceci mescolando con una frusta, sala e lascia riposare almeno 30 minuti. Se puoi, prepara la pastella la mattina.",
    "Accendi il forno a 240 °C con la teglia dentro.",
    "Togli la schiuma dalla pastella e unisci due terzi dell'olio, le cipolle a fette sottili e il rosmarino.",
    "Ungi la teglia calda, versa la pastella in uno strato alto mezzo centimetro e cuoci 22-25 minuti, finché è dorata.",
    "Servi a spicchi con i finocchi affettati sottili, conditi con il resto dell'olio e sale."
   ]
  },
  {
   "id": "quinoazucca",
   "nome": "Quinoa con zucca, ceci e rucola",
   "min": 35,
   "stile": [],
   "box": 1,
   "img": [
    "riso",
    "#ead9ac",
    [
     "#ef8b2c",
     "#ef8b2c",
     "#f3dca0",
     "#4f8a3f"
    ]
   ],
   "ing": {
    "quinoa": 65,
    "zucca": 200,
    "ceci": 100,
    "rucola": 25,
    "limone": 20,
    "olio": 12,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Taglia la zucca a cubetti, condiscila con metà olio e rosmarino e inforna a 200 °C per 25 minuti. Negli ultimi 10 minuti aggiungi i ceci scolati.",
    "Sciacqua molto bene la quinoa sotto l’acqua corrente: toglie il sapore amaro.",
    "Cuocila coperta nel doppio del suo peso d'acqua salata per 15 minuti, poi sgranala.",
    "Mescola tutto con il resto dell'olio e il succo di limone. Aggiungi la rucola al momento di servire."
   ]
  },
  {
   "id": "quinoabroccoli",
   "nome": "Quinoa con broccoli, cannellini e limone",
   "min": 25,
   "stile": [],
   "box": 1,
   "img": [
    "riso",
    "#ece0b8",
    [
     "#3f8f45",
     "#3f8f45",
     "#f6ebcb",
     "#f7e04b"
    ]
   ],
   "ing": {
    "quinoa": 65,
    "broccoli": 180,
    "cannellini": 120,
    "limone": 40,
    "olio": 12,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Sciacqua la quinoa e cuocila coperta nel doppio del suo peso d'acqua salata per 15 minuti.",
    "Sbollenta le cimette di broccoli per 4 minuti e scolale.",
    "Scalda l'olio con l'aglio e salta broccoli e cannellini scolati per 4 minuti.",
    "Unisci la quinoa, la scorza grattugiata e il succo di limone."
   ]
  },
  {
   "id": "risolenticchie",
   "nome": "Riso e lenticchie con cipolle dorate",
   "min": 45,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "riso",
    "#e6cf9a",
    [
     "#5f3a22",
     "#5f3a22",
     "#c98a3a",
     "#e0a63a"
    ]
   ],
   "ing": {
    "basmati": 60,
    "lenticchie": 50,
    "cipolla": 150,
    "olio": 15,
    "paprika": 1,
    "sale": 1
   },
   "passi": [
    "Affetta sottili le cipolle e cuocile nell'olio a fuoco medio-basso per 25 minuti, mescolando spesso, finché sono ben dorate.",
    "Lessa le lenticchie in abbondante acqua per 20 minuti.",
    "Sala, aggiungi il riso nella stessa pentola e cuoci altri 10-12 minuti. Scola bene.",
    "Mescola con metà delle cipolle e la paprika e copri con le altre."
   ]
  },
  {
   "id": "cecispinaci",
   "nome": "Curry di ceci e spinaci",
   "min": 25,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#cf8a2e",
    [
     "#f3dca0",
     "#f3dca0",
     "#3f7a3b",
     "#3f7a3b"
    ]
   ],
   "ing": {
    "ceci": 140,
    "spinaci": 120,
    "pelati": 100,
    "cocco": 60,
    "basmati": 60,
    "cipolla": 40,
    "olio": 6,
    "curry": 1,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Metti a cuocere il riso basmati.",
    "Rosola cipolla e aglio nell'olio con il curry per 5 minuti.",
    "Aggiungi i pelati schiacciati, i ceci scolati e gli spinaci ancora surgelati. Copri e cuoci 10 minuti.",
    "Versa il latte di cocco e fai addensare 4 minuti. Servi con il riso."
   ]
  },
  {
   "id": "cavolfiorecurry",
   "nome": "Cavolfiore e piselli al cocco",
   "min": 30,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#e6b54a",
    [
     "#fff6e0",
     "#fff6e0",
     "#6fae4c",
     "#6fae4c"
    ]
   ],
   "ing": {
    "cavolfiore": 200,
    "piselli": 100,
    "cocco": 80,
    "basmati": 65,
    "cipolla": 40,
    "olio": 6,
    "curry": 1,
    "sale": 1
   },
   "passi": [
    "Rosola la cipolla nell'olio con il curry per 4 minuti.",
    "Aggiungi il cavolfiore a cimette piccole e mezzo bicchiere d'acqua a persona. Copri e cuoci 12 minuti.",
    "Intanto lessa il riso.",
    "Unisci piselli e latte di cocco e cuoci scoperto 6 minuti. Servi con il riso."
   ]
  },
  {
   "id": "risoporri",
   "nome": "Risotto ai porri e mandorle",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "riso",
    "#eee6b8",
    [
     "#8fb04a",
     "#8fb04a",
     "#c99a6a"
    ]
   ],
   "ing": {
    "riso": 85,
    "porri": 150,
    "mandorle": 15,
    "limone": 20,
    "olio": 12,
    "brodo": 1,
    "sale": 1
   },
   "passi": [
    "Affetta i porri sottili e stufali con due terzi dell'olio e poca acqua per 8 minuti.",
    "Tieni pronti circa 350 ml di brodo caldo a persona. Aggiungi il riso ai porri e tostalo 2 minuti.",
    "Versa il brodo un mestolo alla volta e cuoci 16-18 minuti.",
    "Spegni, manteca con il resto dell'olio e la scorza di limone e completa con le mandorle tostate."
   ]
  },
  {
   "id": "verzariso",
   "nome": "Minestra di riso, verza e borlotti",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#c9a45c",
    [
     "#8fbf6a",
     "#8fbf6a",
     "#8c3f35",
     "#fbf4e2"
    ]
   ],
   "ing": {
    "riso": 45,
    "verza": 200,
    "borlotti": 120,
    "passata": 40,
    "cipolla": 30,
    "olio": 12,
    "sale": 1
   },
   "passi": [
    "Fai appassire cipolla e verza a strisce sottili nell'olio per 10 minuti.",
    "Aggiungi la passata e 400 ml d'acqua a persona, sala e cuoci 10 minuti.",
    "Unisci riso e borlotti scolati e cuoci altri 16 minuti.",
    "Lascia riposare 3 minuti. Il giorno dopo si addensa: allungala con acqua calda quando la scaldi."
   ]
  },
  {
   "id": "zuppaporri",
   "nome": "Zuppa di porri, patate e cannellini",
   "min": 35,
   "stile": [],
   "box": 1,
   "img": [
    "zuppa",
    "#e3d49a",
    [
     "#7fae55",
     "#f6ebcb",
     "#f6ebcb",
     "#e9c06a"
    ]
   ],
   "ing": {
    "porri": 120,
    "patate": 200,
    "cannellini": 140,
    "olio": 12,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Stufa i porri a rondelle in metà olio per 8 minuti.",
    "Aggiungi patate a cubetti, rosmarino e 350 ml d'acqua a persona. Sala e cuoci 15 minuti.",
    "Unisci i cannellini scolati e cuoci altri 5 minuti.",
    "Schiaccia qualche patata contro il bordo per addensare e servi con il resto dell'olio a crudo."
   ]
  },
  {
   "id": "chilifagioli",
   "nome": "Chili di borlotti e lenticchie",
   "min": 45,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#b2452a",
    [
     "#8c3f35",
     "#8c3f35",
     "#5f3a22",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "borlotti": 120,
    "lenticchie": 35,
    "pelati": 150,
    "carote": 40,
    "cipolla": 40,
    "basmati": 50,
    "olio": 10,
    "paprika": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Lessa le lenticchie in acqua non salata per 20 minuti e scolale.",
    "Rosola cipolla e carote a dadini nell'olio con paprika e peperoncino per 6 minuti.",
    "Aggiungi pelati schiacciati, lenticchie e borlotti scolati. Sala e cuoci 18 minuti.",
    "Servi con il riso lessato."
   ]
  },
  {
   "id": "tofucurry",
   "nome": "Tofu al curry con piselli",
   "min": 25,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#e0a53a",
    [
     "#fff4dc",
     "#fff4dc",
     "#6fae4c"
    ]
   ],
   "ing": {
    "tofu": 125,
    "piselli": 100,
    "cocco": 70,
    "basmati": 60,
    "cipolla": 40,
    "olio": 6,
    "curry": 1,
    "sale": 1
   },
   "passi": [
    "Metti a cuocere il riso. Asciuga il tofu e taglialo a cubi.",
    "Rosola il tofu nell'olio finché è dorato, circa 6 minuti, e mettilo da parte.",
    "Nella stessa padella cuoci la cipolla con il curry per 4 minuti.",
    "Aggiungi piselli e latte di cocco, cuoci 6 minuti e rimetti il tofu a scaldare. Servi con il riso."
   ]
  },
  {
   "id": "polentalenticchie",
   "nome": "Polenta con lenticchie in umido",
   "min": 45,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#f3c63f",
    [
     "#5f3a22",
     "#5f3a22",
     "#c9432b",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "polenta": 65,
    "lenticchie": 60,
    "passata": 100,
    "carote": 40,
    "cipolla": 30,
    "olio": 12,
    "salvia": 1,
    "sale": 1
   },
   "passi": [
    "Lessa le lenticchie in acqua non salata per 25 minuti e scolale.",
    "Rosola cipolla e carote a dadini nell'olio con la salvia per 6 minuti.",
    "Unisci lenticchie e passata, sala e cuoci 12 minuti.",
    "Versa la farina a pioggia in 280 ml d'acqua salata bollente a persona, mescola per il tempo indicato sulla confezione e servi con le lenticchie."
   ]
  },
  {
   "id": "polentaborlotti",
   "nome": "Polenta con borlotti e cavolo nero",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#f5cb4c",
    [
     "#8c3f35",
     "#8c3f35",
     "#2f6b38",
     "#2f6b38"
    ]
   ],
   "ing": {
    "polenta": 65,
    "borlotti": 140,
    "cavolonero": 100,
    "passata": 60,
    "cipolla": 30,
    "olio": 12,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Rosola cipolla e aglio nell'olio per 4 minuti.",
    "Aggiungi il cavolo nero senza coste, a strisce, e mezzo bicchiere d'acqua. Copri e cuoci 10 minuti.",
    "Unisci borlotti scolati e passata, sala e cuoci 8 minuti.",
    "Versa la farina a pioggia in 280 ml d'acqua salata bollente a persona, mescola per il tempo indicato sulla confezione e servi con i fagioli."
   ]
  },
  {
   "id": "stufatoceci",
   "nome": "Stufato di ceci, patate e cavolo nero",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#c8602f",
    [
     "#f3dca0",
     "#f0cf6a",
     "#2f6b38",
     "#2f6b38"
    ]
   ],
   "ing": {
    "ceci": 140,
    "patate": 180,
    "cavolonero": 80,
    "pelati": 100,
    "cipolla": 30,
    "olio": 12,
    "paprika": 1,
    "sale": 1
   },
   "passi": [
    "Rosola la cipolla nell'olio con la paprika per 4 minuti.",
    "Aggiungi patate a cubetti, cavolo nero a strisce e 200 ml d'acqua a persona. Sala e cuoci coperto 15 minuti.",
    "Unisci pelati schiacciati e ceci scolati e cuoci scoperto altri 12 minuti.",
    "Spegni e lascia riposare 5 minuti."
   ]
  },
  {
   "id": "tegliafinocchi",
   "nome": "Teglia di patate, finocchi e cannellini",
   "min": 50,
   "stile": [],
   "box": 1,
   "img": [
    "fetta",
    "#e8d9a0",
    [
     "#f0cf6a",
     "#eaf0cf",
     "#f6ebcb",
     "#3b2f3f"
    ]
   ],
   "ing": {
    "patate": 220,
    "finocchi": 180,
    "cannellini": 140,
    "olive": 25,
    "olio": 14,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Accendi il forno a 200 °C. Taglia le patate a spicchi sottili e i finocchi a spicchi.",
    "Condiscili con l'olio, rosmarino e sale e inforna per 30 minuti, girandoli a metà.",
    "Aggiungi cannellini scolati e olive e cuoci altri 8 minuti.",
    "Servi calda o a temperatura ambiente."
   ]
  },
  {
   "id": "frittataspinaci",
   "nome": "Frittata al forno con spinaci e feta",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "tondo",
    "#f1c94e",
    [
     "#3f7a3b",
     "#3f7a3b",
     "#ffffff"
    ]
   ],
   "ing": {
    "uova": 110,
    "spinaci": 120,
    "feta": 40,
    "patate": 180,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Lessa le patate a cubetti per 10 minuti e scolale.",
    "Scongela gli spinaci in padella con metà olio e falli asciugare bene.",
    "Sbatti le uova con poco sale e pepe: la feta è già salata.",
    "Mescola tutto con la feta sbriciolata, versa in una teglia piccola con carta forno, ungi e cuoci a 190 °C per 20 minuti, finché il centro è sodo."
   ]
  },
  {
   "id": "risouova",
   "nome": "Riso saltato con uova, carote e piselli",
   "min": 25,
   "stile": [
    "asporto"
   ],
   "box": 0,
   "img": [
    "riso",
    "#f5e2ae",
    [
     "#ef7f2d",
     "#6fae4c",
     "#f2c02c",
     "#f2c02c"
    ]
   ],
   "ing": {
    "basmati": 75,
    "uova": 110,
    "piselli": 80,
    "carote": 60,
    "tamari": 12,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Lessa il riso al dente, scolalo e allargalo su un piatto a raffreddare.",
    "Strapazza le uova in padella con poco olio e mettile da parte.",
    "Salta carote a dadini piccoli e piselli nel resto dell'olio per 6 minuti.",
    "Aggiungi riso, uova e tamari e salta 2 minuti a fuoco vivo."
   ]
  },
  {
   "id": "zuccafeta",
   "nome": "Teglia di zucca, ceci e feta",
   "min": 40,
   "stile": [],
   "box": 1,
   "img": [
    "fetta",
    "#ef8b2c",
    [
     "#f3dca0",
     "#f3dca0",
     "#ffffff",
     "#c98aa0"
    ]
   ],
   "ing": {
    "zucca": 250,
    "ceci": 130,
    "feta": 50,
    "cipolla": 60,
    "olio": 10,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Accendi il forno a 200 °C. Taglia la zucca a fette e la cipolla a spicchi.",
    "Condiscile con l'olio e il rosmarino e inforna per 20 minuti.",
    "Aggiungi i ceci scolati e asciugati e cuoci altri 10 minuti.",
    "Sbriciola sopra la feta e rimetti in forno 3 minuti."
   ]
  },
  {
   "id": "patatetonno",
   "nome": "Insalata tiepida di patate, tonno e borlotti",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "insalata",
    "#f0dc92",
    [
     "#f0cf6a",
     "#8c3f35",
     "#c98f7a",
     "#c98aa0"
    ]
   ],
   "ing": {
    "patate": 220,
    "tonno": 84,
    "borlotti": 100,
    "cipolla": 20,
    "olio": 12,
    "origano": 1,
    "sale": 1
   },
   "passi": [
    "Lessa le patate a tocchetti per 15 minuti, finché la forchetta entra senza sforzo.",
    "Tieni la cipolla a fettine sottili in acqua fredda per 10 minuti: diventa più delicata.",
    "Scola e sciacqua i borlotti, scola il tonno.",
    "Mescola tutto con olio, origano e sale mentre le patate sono ancora tiepide."
   ]
  },
  {
   "id": "pollocacciatora",
   "nome": "Pollo alla cacciatora con patate",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "fetta",
    "#d9884c",
    [
     "#c9432b",
     "#3b2f3f",
     "#f0cf6a",
     "#f0cf6a"
    ]
   ],
   "ing": {
    "pollo": 150,
    "patate": 200,
    "pelati": 150,
    "olive": 20,
    "cipolla": 40,
    "olio": 10,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Lessa le patate a pezzi per 15 minuti.",
    "Rosola il pollo a bocconi grandi nell'olio, 2 minuti per lato, e mettilo da parte.",
    "Nella stessa padella cuoci la cipolla con il rosmarino per 5 minuti, poi unisci pelati e olive e cuoci 10 minuti.",
    "Rimetti il pollo e cuoci coperto 6-8 minuti, finché è bianco anche al centro. Servi con le patate."
   ]
  },
  {
   "id": "salmonequinoa",
   "nome": "Salmone con quinoa e spinaci",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "fetta",
    "#f08a62",
    [
     "#ece0b8",
     "#ece0b8",
     "#3f7a3b",
     "#f7e04b"
    ]
   ],
   "ing": {
    "salmone": 125,
    "quinoa": 60,
    "spinaci": 120,
    "limone": 40,
    "olio": 6,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Sciacqua la quinoa e cuocila coperta nel doppio del suo peso d'acqua salata per 15 minuti.",
    "Salta gli spinaci con olio e aglio finché l'acqua è evaporata.",
    "Cuoci il salmone in padella antiaderente, 5 minuti dal lato della pelle e 3 dall’altro.",
    "Mescola quinoa, spinaci e scorza di limone e servi con il salmone e il succo."
   ]
  },
  {
   "id": "cremazucca",
   "nome": "Crema di zucca e lenticchie al curry",
   "min": 40,
   "stile": [],
   "box": 1,
   "img": [
    "zuppa",
    "#ef9a34",
    [
     "#5f3a22",
     "#fff4dc",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "zucca": 250,
    "lenticchie": 60,
    "cocco": 50,
    "cipolla": 40,
    "olio": 8,
    "curry": 1,
    "sale": 1
   },
   "passi": [
    "Rosola la cipolla nell'olio con il curry per 4 minuti.",
    "Aggiungi la zucca a cubetti, le lenticchie sciacquate e 400 ml d'acqua a persona. Cuoci 28 minuti, finché le lenticchie sono tenere.",
    "Sala, unisci il latte di cocco e frulla metà della zuppa.",
    "Rimescola e servi con qualche lenticchia intera in superficie."
   ]
  },
  {
   "id": "minestraquinoa",
   "nome": "Minestra di quinoa, verza e carote",
   "min": 40,
   "stile": [],
   "box": 1,
   "img": [
    "zuppa",
    "#d9c06a",
    [
     "#8fbf6a",
     "#ef7f2d",
     "#f6ebcb",
     "#f0cf6a"
    ]
   ],
   "ing": {
    "quinoa": 45,
    "verza": 150,
    "carote": 60,
    "patate": 100,
    "cannellini": 100,
    "cipolla": 30,
    "olio": 12,
    "sale": 1
   },
   "passi": [
    "Fai appassire cipolla e carote a dadini nell'olio per 6 minuti.",
    "Aggiungi verza a strisce, patate a cubetti e 400 ml d'acqua a persona. Sala e cuoci 12 minuti.",
    "Unisci la quinoa ben sciacquata e cuoci 15 minuti.",
    "Aggiungi i cannellini scolati, scalda 3 minuti e servi."
   ]
  },
  {
   "id": "insceci",
   "nome": "Insalata di ceci, finocchi e arancia",
   "min": 15,
   "stile": [],
   "box": 1,
   "img": [
    "insalata",
    "#e4ecc4",
    [
     "#f3dca0",
     "#f3dca0",
     "#f59a23",
     "#c99a6a"
    ]
   ],
   "ing": {
    "ceci": 160,
    "finocchi": 180,
    "arancia": 80,
    "mandorle": 20,
    "olive": 20,
    "olio": 10,
    "sale": 1
   },
   "passi": [
    "Affetta i finocchi sottilissimi e tienili 5 minuti in acqua fredda.",
    "Pela l'arancia al vivo e tagliala a pezzetti.",
    "Tosta le mandorle tritate grosse in padella per 2 minuti.",
    "Scola e sciacqua i ceci, mescolali con finocchi, arancia, olive e mandorle e condisci con olio, sale e pepe."
   ]
  }
 ]
};
