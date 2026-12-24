/* Generato da apparecchia.json con strumenti/prepara.js: modificare quel file, non questo. */
window.DATI = {
 "versione": 2,
 "aggiornato": "2026-12-24",
 "note": {
  "prezzi": "prezzo.fonte \"Conad online\" = letto sul sito di Conad nella data indicata (pagina del sito o sua copia recente); \"stima\" = ipotesi di Claude, da correggere con lo scontrino. Gli altri supermercati si ottengono con negozi[].indice. listini[negozio] = prezzi veri dagli scontrini, con il solo mese: valgono più di tutto il resto per quel supermercato (scontrini/aggiorna.js). rilevati[negozio] = prezzi pieni visti in quel supermercato (conf null = al chilo), con indizio: true se in offerta o di un altro formato; si rigenerano con prezzi/applica.js. Dove non c'è niente l'app stima mettendo insieme tutto questo: vedi stima() in logica.js.",
  "indici": "Livello di prezzo, Conad = 1. Esselunga, Coop e Carrefour: indagine Altroconsumo 2026, classifica dei prodotti più economici (https://www.tariffando.it/supermercati-piu-convenienti-2026-altroconsumo/). Penny ed Eurospin: misurato sui 40 confronti con i prezzi letti da Conad (0,91 e 0,83; tra loro due 1,00 su 70 prodotti), quindi 0,87 per entrambi. Lidl e Aldi: la stessa correzione applicata alla classifica. discount: i discount si somigliano tra loro più che ai supermercati.",
  "nutrizione": "Valori per 100 g di parte edibile. nutr.fonte: CREA, etichetta, stima, trascurabile.",
  "pesi": "Le ricette usano grammi puliti a persona. ed = parte edibile: per la spesa si divide per ed. pz = grammi puliti di un pezzo.",
  "avanzi": "Gli avanzi vanno in frigorifero entro due ore, in un contenitore chiuso, e si mangiano entro il giorno dopo. Il riso va raffreddato in fretta e riscaldato fino a farlo fumare.",
  "stagioni": "ingredienti[].mesi = [primo, ultimo] mese in cui si trova fresco in Italia (può passare l'anno: [9,2]). ricette[].stag = estate (maggio-settembre) o inverno (ottobre-aprile); senza, va bene sempre.",
  "oltre": "contorni: come le ricette, 40-250 kcal a porzione, amido = accanto a pasta e riso si evita. colazione.bere e colazione.cibo: grammi a persona. frutta: grammi puliti di una porzione; la stagione è in ingredienti[].mesi."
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
   "indice": 0.87,
   "discount": true
  },
  {
   "id": "lidl",
   "nome": "Lidl",
   "indice": 0.85,
   "discount": true
  },
  {
   "id": "eurospin",
   "nome": "Eurospin",
   "indice": 0.87,
   "discount": true
  },
  {
   "id": "aldi",
   "nome": "Aldi",
   "indice": 0.85,
   "discount": true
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
  "Altro",
  "Colazione"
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.55,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.65,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.55,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.65,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.99,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.99,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 2.99,
     "conf": 1000,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.99,
     "conf": 1000,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 4.49,
     "conf": 2000,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.49,
     "conf": 1000,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.19,
     "conf": 300,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.99,
     "conf": 300,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 2.19,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.99,
     "conf": 300,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.89,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.89,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.65,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.65,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.69,
     "conf": 400,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.09,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.95,
     "conf": 300,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.49,
     "conf": 240,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.49,
     "conf": 240,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.49,
     "conf": 240,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.99,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.09,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.85,
     "conf": 700,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.85,
     "conf": 700,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.09,
     "conf": 800,
     "formato": "1 lattina da 800 g",
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.09,
     "conf": 800,
     "formato": "1 lattina da 800 g",
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.99,
     "conf": 112,
     "formato": "1 lattina da 160 g",
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.99,
     "conf": 168,
     "formato": "3 lattine da 80 g",
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.79,
     "conf": 44,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.99,
     "conf": 150,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.99,
     "conf": 150,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.19,
     "conf": 190,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.19,
     "conf": 190,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 2.49,
     "conf": 550,
     "formato": "10 uova",
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.49,
     "conf": 550,
     "formato": "10 uova",
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.85,
     "conf": 125,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.85,
     "conf": 125,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.99,
     "conf": 150,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.39,
     "conf": 200,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.75,
     "conf": 250,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.75,
     "conf": 250,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 5.99,
     "conf": 300,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 5.99,
     "conf": 300,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 4.39,
     "conf": 250,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 3.49,
     "conf": 200,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.19,
     "conf": 200,
     "formato": "2 da 100 g",
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": 200,
     "formato": "2 da 100 g",
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 2.49,
     "conf": 300,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.49,
     "conf": 300,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.89,
     "conf": 150,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 4.2,
     "conf": 400,
     "data": "2026-11"
    },
    "eurospin": {
     "eur": 4.2,
     "conf": 400,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 7,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 3.79,
     "conf": 450,
     "data": "2026-10"
    },
    "eurospin": {
     "eur": 3.6,
     "conf": 400,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 3.8,
     "conf": 400,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.99,
     "conf": 100,
     "data": "2026-11"
    },
    "eurospin": {
     "eur": 1.59,
     "conf": 100,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.79,
     "conf": 100,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.79,
     "conf": 100,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 5.99,
     "conf": 300,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 5.99,
     "conf": 250,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 4.49,
     "conf": 400,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 4.49,
     "conf": 400,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 3.99,
     "conf": 350,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 3.99,
     "conf": 350,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.09,
     "conf": 450,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.79,
     "conf": 1000,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.89,
     "conf": 1000,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.19,
     "conf": 600,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.99,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.99,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.69,
     "conf": 1000,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": null,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.29,
     "conf": 1000,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.19,
     "conf": 1000,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.19,
     "conf": 1000,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.19,
     "conf": 1000,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.59,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "mesi": [
    9,
    4
   ],
   "rilevati": {
    "penny": {
     "eur": 2.49,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "mesi": [
    10,
    4
   ],
   "rilevati": {
    "penny": {
     "eur": 1.29,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "mesi": [
    10,
    4
   ]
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
   },
   "mesi": [
    9,
    2
   ],
   "rilevati": {
    "penny": {
     "eur": 1.49,
     "conf": 450,
     "formato": "già tagliata, 450 g",
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": null,
     "data": "2026-12"
    }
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
   },
   "mesi": [
    10,
    5
   ],
   "rilevati": {
    "penny": {
     "eur": 1.59,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    }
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
   },
   "mesi": [
    9,
    4
   ],
   "rilevati": {
    "penny": {
     "eur": 0.99,
     "conf": 180,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.49,
     "conf": 400,
     "data": "2026-12"
    }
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
   },
   "mesi": [
    10,
    3
   ]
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
   },
   "mesi": [
    10,
    3
   ],
   "rilevati": {
    "eurospin": {
     "eur": 2.49,
     "conf": null,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.99,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.39,
     "conf": 350,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 0.99,
     "conf": 125,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": 200,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.59,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    },
    "eurospin": {
     "eur": 2.49,
     "conf": null,
     "data": "2026-12"
    }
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
   },
   "mesi": [
    11,
    4
   ],
   "rilevati": {
    "penny": {
     "eur": 1.99,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    },
    "eurospin": {
     "eur": 1.75,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.49,
     "conf": 200,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.85,
     "conf": 250,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.09,
     "conf": 250,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.65,
     "conf": 250,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 2.49,
     "conf": 250,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.89,
     "conf": 100,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.09,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.09,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "penny": {
     "eur": 3.49,
     "conf": 400,
     "data": "2026-12"
    }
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
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.79,
     "conf": 500,
     "data": "2026-12"
    }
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
   },
   "mesi": [
    10,
    4
   ]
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
   },
   "rilevati": {
    "penny": {
     "eur": 1.49,
     "conf": 100,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": 100,
     "data": "2026-12"
    }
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
  },
  "zucchine": {
   "nome": "Zucchine",
   "rep": 0,
   "kcal": 16,
   "p": 1.5,
   "c": 1.7,
   "f": 0.1,
   "conf": null,
   "eur": 2.3,
   "all": [],
   "tipo": "v",
   "ed": 0.88,
   "mesi": [
    5,
    10
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005730"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 2.99,
     "conf": 600,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.99,
     "conf": 600,
     "data": "2026-12"
    }
   }
  },
  "melanzane": {
   "nome": "Melanzane",
   "rep": 0,
   "kcal": 23,
   "p": 1,
   "c": 2.6,
   "f": 0.4,
   "conf": null,
   "eur": 2.2,
   "all": [],
   "tipo": "v",
   "ed": 0.92,
   "mesi": [
    6,
    10
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005500"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.59,
     "conf": null,
     "data": "2026-11",
     "indizio": true
    }
   }
  },
  "peperoni": {
   "nome": "Peperoni",
   "rep": 0,
   "kcal": 35,
   "p": 0.9,
   "c": 6.7,
   "f": 0.3,
   "conf": null,
   "eur": 2.9,
   "all": [],
   "tipo": "v",
   "ed": 0.81,
   "mesi": [
    6,
    10
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005610"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.99,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    },
    "eurospin": {
     "eur": 2.99,
     "conf": 500,
     "data": "2026-12"
    }
   }
  },
  "pomodori": {
   "nome": "Pomodori da insalata",
   "rep": 0,
   "kcal": 19,
   "p": 1.2,
   "c": 2.8,
   "f": 0.2,
   "conf": null,
   "eur": 2.5,
   "all": [],
   "tipo": "v",
   "ed": 0.95,
   "mesi": [
    5,
    10
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/006600"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 2.99,
     "conf": 600,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 2.99,
     "conf": null,
     "data": "2026-12"
    }
   }
  },
  "cetrioli": {
   "nome": "Cetrioli",
   "rep": 0,
   "kcal": 16,
   "p": 0.7,
   "c": 1.8,
   "f": 0.5,
   "conf": null,
   "eur": 1.9,
   "all": [],
   "tipo": "v",
   "ed": 0.77,
   "mesi": [
    5,
    9
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005220"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.99,
     "conf": 300,
     "data": "2026-12"
    }
   }
  },
  "fagiolini": {
   "nome": "Fagiolini",
   "rep": 0,
   "kcal": 24,
   "p": 2.1,
   "c": 2.4,
   "f": 0.1,
   "conf": null,
   "eur": 4.2,
   "all": [],
   "tipo": "v",
   "ed": 0.95,
   "mesi": [
    5,
    10
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/004310"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.79,
     "conf": 500,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.79,
     "conf": 500,
     "data": "2026-12"
    }
   }
  },
  "melone": {
   "nome": "Meloni",
   "rep": 0,
   "kcal": 34,
   "p": 0.8,
   "c": 7.4,
   "f": 0.2,
   "conf": null,
   "eur": 1.9,
   "all": [],
   "tipo": "v",
   "ed": 0.47,
   "pz": 560,
   "mesi": [
    6,
    9
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007230"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.99,
     "conf": null,
     "data": "2026-12"
    }
   }
  },
  "avocado": {
   "nome": "Avocado",
   "rep": 0,
   "kcal": 238,
   "p": 4.4,
   "c": 1.8,
   "f": 23,
   "conf": null,
   "eur": 5.9,
   "all": [],
   "tipo": "v",
   "ed": 0.76,
   "pz": 150,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007490"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.99,
     "conf": 300,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.49,
     "conf": 200,
     "data": "2026-12"
    }
   }
  },
  "mais": {
   "nome": "Mais in scatola",
   "rep": 5,
   "kcal": 105,
   "p": 3.4,
   "c": 20.5,
   "f": 1.3,
   "conf": 420,
   "eur": 2.19,
   "all": [],
   "tipo": "v",
   "nota": "peso sgocciolato",
   "formato": "3 lattine da 160 g",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000070"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 0.79,
     "conf": 285,
     "formato": "1 lattina da 285 g",
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.79,
     "conf": 285,
     "formato": "1 lattina da 285 g",
     "data": "2026-12"
    }
   }
  },
  "bresaola": {
   "nome": "Bresaola",
   "rep": 1,
   "kcal": 152,
   "p": 33.1,
   "c": 0.4,
   "f": 2,
   "conf": 60,
   "eur": 2.69,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/110020"
   },
   "prezzo": {
    "fonte": "Conad online",
    "data": "2026-10-05",
    "prodotto": "Bresaola della Valtellina IGP Conad 60 g",
    "url": "https://spesaonline.conad.it/p/conad-freschi-soffici-bresaola-della-valtellina-igp-60-g--348382"
   },
   "rilevati": {
    "penny": {
     "eur": 3.99,
     "conf": 80,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 3.19,
     "conf": 80,
     "data": "2026-12"
    }
   }
  },
  "salmoneaff": {
   "nome": "Salmone affumicato",
   "rep": 2,
   "kcal": 147,
   "p": 25.4,
   "c": 1.2,
   "f": 4.5,
   "conf": 100,
   "eur": 4.49,
   "all": [
    "pesce"
   ],
   "tipo": "f",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/122410"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 3.99,
     "conf": 100,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 3.99,
     "conf": 100,
     "data": "2026-12"
    }
   }
  },
  "ravioli": {
   "nome": "Ravioli freschi ricotta e spinaci",
   "rep": 4,
   "kcal": 265,
   "p": 10.6,
   "c": 40.7,
   "f": 7.3,
   "conf": 250,
   "eur": 1.79,
   "all": [
    "glutine",
    "latte",
    "uova"
   ],
   "tipo": "c",
   "verifica": "frutta a guscio e soia",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000875"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 2.65,
     "conf": 550,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.79,
     "conf": 250,
     "data": "2026-12"
    }
   }
  },
  "spaghettiriso": {
   "nome": "Spaghetti di riso",
   "rep": 4,
   "kcal": 360,
   "p": 6,
   "c": 80,
   "f": 0.6,
   "conf": 250,
   "eur": 1.89,
   "all": [],
   "tipo": "v",
   "verifica": "glutine: serve la scritta “senza glutine”",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 2.99,
     "conf": 250,
     "data": "2026-12"
    }
   }
  },
  "basilico": {
   "nome": "Basilico",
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
  "menta": {
   "nome": "Menta",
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
  "aceto": {
   "nome": "Aceto di vino",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [
    "solfiti"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "latte": {
   "nome": "Latte parzialmente scremato",
   "rep": 3,
   "kcal": 46,
   "p": 3.5,
   "c": 5,
   "f": 1.5,
   "conf": 1000,
   "eur": 1.39,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/135020"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.19,
     "conf": 1000,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.39,
     "conf": 1000,
     "data": "2026-12"
    }
   }
  },
  "panna": {
   "nome": "Panna da cucina",
   "rep": 3,
   "kcal": 233,
   "p": 2.7,
   "c": 4,
   "f": 23,
   "conf": 200,
   "eur": 1.09,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/140400"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 0.89,
     "conf": 200,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.75,
     "conf": 200,
     "data": "2026-12"
    }
   }
  },
  "robiola": {
   "nome": "Robiola",
   "rep": 3,
   "kcal": 338,
   "p": 20,
   "c": 2.3,
   "f": 27.7,
   "conf": 100,
   "eur": 1.49,
   "all": [
    "latte"
   ],
   "tipo": "c",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/166850"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.19,
     "conf": 100,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.79,
     "conf": 200,
     "formato": "2 da 100 g",
     "data": "2026-12"
    }
   }
  },
  "gorgonzola": {
   "nome": "Gorgonzola",
   "rep": 3,
   "kcal": 324,
   "p": 19.1,
   "c": 1,
   "f": 27.1,
   "conf": 200,
   "eur": 2.79,
   "all": [
    "latte"
   ],
   "tipo": "c",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/162400"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.69,
     "conf": 300,
     "data": "2026-12"
    }
   }
  },
  "provolone": {
   "nome": "Provolone",
   "rep": 3,
   "kcal": 374,
   "p": 28.1,
   "c": 2,
   "f": 28.2,
   "conf": 200,
   "eur": 2.69,
   "all": [
    "latte"
   ],
   "tipo": "c",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/166100"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 3.59,
     "conf": 300,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 3.19,
     "conf": 300,
     "data": "2026-12"
    }
   }
  },
  "fontina": {
   "nome": "Fontina",
   "rep": 3,
   "kcal": 361,
   "p": 24.5,
   "c": 0.8,
   "f": 28.9,
   "conf": 250,
   "eur": 4.49,
   "all": [
    "latte"
   ],
   "tipo": "c",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/162020"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 4.89,
     "conf": 250,
     "data": "2026-12"
    }
   }
  },
  "farina": {
   "nome": "Farina 00",
   "rep": 4,
   "kcal": 323,
   "p": 11,
   "c": 71.6,
   "f": 0.7,
   "conf": 1000,
   "eur": 0.89,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000220"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "pangrattato": {
   "nome": "Pangrattato",
   "rep": 4,
   "kcal": 357,
   "p": 10.1,
   "c": 77.8,
   "f": 2.1,
   "conf": 400,
   "eur": 1.09,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "verifica": "latte, soia e sesamo",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000570"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 0.85,
     "conf": 500,
     "data": "2026-12"
    }
   }
  },
  "tagliatelle": {
   "nome": "Tagliatelle all'uovo",
   "rep": 4,
   "kcal": 346,
   "p": 13,
   "c": 71,
   "f": 2.4,
   "conf": 250,
   "eur": 1.79,
   "all": [
    "glutine",
    "uova"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000870"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 0.95,
     "conf": 250,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 0.95,
     "conf": 250,
     "data": "2026-12"
    }
   }
  },
  "tacchino": {
   "nome": "Fesa di tacchino a fette",
   "rep": 1,
   "kcal": 107,
   "p": 24,
   "c": 0,
   "f": 1.2,
   "conf": 400,
   "eur": 4.9,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/106850"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 6.5,
     "conf": 500,
     "data": "2026-12"
    }
   }
  },
  "manzo": {
   "nome": "Fettine di manzo",
   "rep": 1,
   "kcal": 103,
   "p": 21.8,
   "c": 0,
   "f": 1.8,
   "conf": 300,
   "eur": 5.9,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/101160"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 6.65,
     "conf": 350,
     "data": "2026-12"
    }
   }
  },
  "cotto": {
   "nome": "Prosciutto cotto",
   "rep": 1,
   "kcal": 138,
   "p": 15.7,
   "c": 1.7,
   "f": 7.6,
   "conf": 100,
   "eur": 1.99,
   "all": [],
   "tipo": "m",
   "verifica": "latte, glutine e soia",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/110400"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.79,
     "conf": 150,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.79,
     "conf": 150,
     "data": "2026-12"
    }
   }
  },
  "speck": {
   "nome": "Speck",
   "rep": 1,
   "kcal": 299,
   "p": 30.7,
   "c": 1.2,
   "f": 19.1,
   "conf": 100,
   "eur": 2.49,
   "all": [],
   "tipo": "m",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/110800"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.55,
     "conf": 110,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.69,
     "conf": 120,
     "data": "2026-12"
    }
   }
  },
  "pancetta": {
   "nome": "Pancetta tesa",
   "rep": 1,
   "kcal": 337,
   "p": 20.9,
   "c": 0,
   "f": 28.1,
   "conf": 150,
   "eur": 1.99,
   "all": [],
   "tipo": "m",
   "verifica": "latte e glutine",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/110310"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 5.49,
     "conf": 300,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.29,
     "conf": 100,
     "data": "2026-12"
    }
   }
  },
  "wurstel": {
   "nome": "Würstel di suino",
   "rep": 1,
   "kcal": 250,
   "p": 13.2,
   "c": 1.9,
   "f": 21.1,
   "conf": 250,
   "eur": 1.69,
   "all": [],
   "tipo": "m",
   "verifica": "latte, soia e sedano",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/110900"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.39,
     "conf": 250,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.39,
     "conf": 250,
     "data": "2026-12"
    }
   }
  },
  "orata": {
   "nome": "Filetti di orata",
   "rep": 2,
   "kcal": 121,
   "p": 20.7,
   "c": 1,
   "f": 3.8,
   "conf": 250,
   "eur": 5.9,
   "all": [
    "pesce"
   ],
   "tipo": "f",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/121720"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 7.99,
     "conf": 380,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 5.49,
     "conf": 230,
     "data": "2026-12"
    }
   }
  },
  "lattuga": {
   "nome": "Lattuga",
   "rep": 0,
   "kcal": 22,
   "p": 1.8,
   "c": 2.2,
   "f": 0.4,
   "conf": null,
   "eur": 2.2,
   "all": [],
   "tipo": "v",
   "ed": 0.8,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005410"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.29,
     "conf": 150,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 1.29,
     "conf": 270,
     "data": "2026-12"
    }
   }
  },
  "bietole": {
   "nome": "Bietole",
   "rep": 0,
   "kcal": 15,
   "p": 1.3,
   "c": 1.8,
   "f": 0.1,
   "conf": null,
   "eur": 2.5,
   "all": [],
   "tipo": "v",
   "ed": 0.82,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005080"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.59,
     "conf": null,
     "data": "2026-12"
    }
   }
  },
  "asparagi": {
   "nome": "Asparagi",
   "rep": 0,
   "kcal": 33,
   "p": 3.6,
   "c": 3.3,
   "f": 0.2,
   "conf": null,
   "eur": 5.5,
   "all": [],
   "tipo": "v",
   "ed": 0.87,
   "mesi": [
    3,
    6
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005040"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "carciofi": {
   "nome": "Carciofi",
   "rep": 0,
   "kcal": 33,
   "p": 2.7,
   "c": 2.5,
   "f": 0.2,
   "conf": null,
   "eur": 3.5,
   "all": [],
   "tipo": "v",
   "ed": 0.34,
   "mesi": [
    10,
    5
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/005120"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "mele": {
   "nome": "Mele",
   "rep": 0,
   "kcal": 44,
   "p": 0.2,
   "c": 10,
   "f": 0,
   "conf": null,
   "eur": 1.9,
   "all": [],
   "tipo": "v",
   "ed": 0.85,
   "pz": 170,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007120"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 1.5,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    },
    "eurospin": {
     "eur": 1.5,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    }
   }
  },
  "pere": {
   "nome": "Pere",
   "rep": 0,
   "kcal": 43,
   "p": 0.3,
   "c": 8.8,
   "f": 0.1,
   "conf": null,
   "eur": 2.3,
   "all": [],
   "tipo": "v",
   "ed": 0.84,
   "pz": 150,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007260"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.99,
     "conf": null,
     "data": "2026-12"
    }
   }
  },
  "pinoli": {
   "nome": "Pinoli",
   "rep": 7,
   "kcal": 604,
   "p": 31.9,
   "c": 4,
   "f": 50.3,
   "conf": 50,
   "eur": 2.99,
   "all": [],
   "tipo": "v",
   "verifica": "frutta a guscio",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/008590"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "penny": {
     "eur": 4.99,
     "conf": 50,
     "data": "2026-12"
    },
    "eurospin": {
     "eur": 3.99,
     "conf": 40,
     "data": "2026-12"
    }
   }
  },
  "pistacchi": {
   "nome": "Pistacchi sgusciati",
   "rep": 7,
   "kcal": 629,
   "p": 18.1,
   "c": 8.1,
   "f": 56.1,
   "conf": 100,
   "eur": 3.49,
   "all": [
    "guscio"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/008600"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.99,
     "conf": 20,
     "data": "2026-12"
    }
   }
  },
  "miele": {
   "nome": "Miele",
   "rep": 7,
   "kcal": 304,
   "p": 0.6,
   "c": 80.3,
   "f": 0,
   "conf": 500,
   "eur": 4.49,
   "all": [],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/210010"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 3.49,
     "conf": 500,
     "data": "2026-12"
    }
   }
  },
  "zucchero": {
   "nome": "Zucchero",
   "kcal": 392,
   "p": 0,
   "c": 104.5,
   "f": 0,
   "base": true,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/201500"
   }
  },
  "prezzemolo": {
   "nome": "Prezzemolo",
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
  "zenzero": {
   "nome": "Zenzero",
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
  "timo": {
   "nome": "Timo",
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
  "cannella": {
   "nome": "Cannella",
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
  "nocemoscata": {
   "nome": "Noce moscata",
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
  "lievito": {
   "nome": "Lievito",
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
  "vinobianco": {
   "nome": "Vino bianco per cucinare",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [
    "solfiti"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "senape": {
   "nome": "Senape",
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "base": true,
   "q": "q.b.",
   "all": [
    "senape"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   }
  },
  "banane": {
   "nome": "Banane",
   "rep": 0,
   "kcal": 76,
   "p": 1.2,
   "c": 17.4,
   "f": 0.3,
   "conf": null,
   "eur": 1.8,
   "all": [],
   "tipo": "v",
   "ed": 0.65,
   "pz": 120,
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007510"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.84,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    }
   }
  },
  "clementine": {
   "nome": "Clementine",
   "rep": 0,
   "kcal": 40,
   "p": 0.9,
   "c": 8.7,
   "f": 0.1,
   "conf": null,
   "eur": 2.3,
   "all": [],
   "tipo": "v",
   "ed": 0.75,
   "pz": 60,
   "mesi": [
    11,
    2
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/008020"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.66,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    }
   }
  },
  "kiwi": {
   "nome": "Kiwi",
   "rep": 0,
   "kcal": 48,
   "p": 1.2,
   "c": 9,
   "f": 0.6,
   "conf": null,
   "eur": 3.3,
   "all": [],
   "tipo": "v",
   "ed": 0.87,
   "pz": 80,
   "mesi": [
    11,
    5
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007570"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 3.29,
     "conf": null,
     "data": "2026-12"
    }
   }
  },
  "uva": {
   "nome": "Uva",
   "rep": 0,
   "kcal": 64,
   "p": 0.5,
   "c": 15.6,
   "f": 0.1,
   "conf": null,
   "eur": 3.2,
   "all": [],
   "tipo": "v",
   "ed": 0.94,
   "mesi": [
    8,
    11
   ],
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 3.99,
     "conf": null,
     "data": "2026-12"
    }
   }
  },
  "fragole": {
   "nome": "Fragole",
   "rep": 0,
   "kcal": 30,
   "p": 0.9,
   "c": 5.3,
   "f": 0.4,
   "conf": null,
   "eur": 5,
   "all": [],
   "tipo": "v",
   "ed": 0.94,
   "mesi": [
    4,
    6
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007730"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 13.16,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    }
   }
  },
  "pesche": {
   "nome": "Pesche",
   "rep": 0,
   "kcal": 28,
   "p": 0.7,
   "c": 5.8,
   "f": 0,
   "conf": null,
   "eur": 2.7,
   "all": [],
   "tipo": "v",
   "ed": 0.95,
   "pz": 150,
   "mesi": [
    6,
    9
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007290"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "albicocche": {
   "nome": "Albicocche",
   "rep": 0,
   "kcal": 42,
   "p": 0.4,
   "c": 9.8,
   "f": 0.1,
   "conf": null,
   "eur": 3.2,
   "all": [],
   "tipo": "v",
   "ed": 0.94,
   "pz": 50,
   "mesi": [
    6,
    7
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007000"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "ciliegie": {
   "nome": "Ciliegie",
   "rep": 0,
   "kcal": 48,
   "p": 0.8,
   "c": 11,
   "f": 0.1,
   "conf": null,
   "eur": 6,
   "all": [],
   "tipo": "v",
   "ed": 0.86,
   "mesi": [
    5,
    7
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007710"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "susine": {
   "nome": "Susine",
   "rep": 0,
   "kcal": 45,
   "p": 0.5,
   "c": 10.5,
   "f": 0.1,
   "conf": null,
   "eur": 2.7,
   "all": [],
   "tipo": "v",
   "ed": 0.9,
   "pz": 50,
   "mesi": [
    7,
    9
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007340"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "anguria": {
   "nome": "Anguria",
   "rep": 0,
   "kcal": 16,
   "p": 0.4,
   "c": 3.7,
   "f": 0,
   "conf": null,
   "eur": 0.9,
   "all": [],
   "tipo": "v",
   "ed": 0.52,
   "mesi": [
    6,
    8
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007040"
   },
   "prezzo": {
    "fonte": "stima"
   }
  },
  "cachi": {
   "nome": "Cachi",
   "rep": 0,
   "kcal": 70,
   "p": 0.6,
   "c": 16,
   "f": 0.3,
   "conf": null,
   "eur": 2.8,
   "all": [],
   "tipo": "v",
   "ed": 0.97,
   "pz": 170,
   "mesi": [
    10,
    12
   ],
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/007090"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 3.99,
     "conf": null,
     "data": "2026-12",
     "indizio": true
    }
   }
  },
  "caffe": {
   "nome": "Caffè macinato",
   "rep": 8,
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "conf": 250,
   "eur": 3.2,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "trascurabile"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.79,
     "conf": 250,
     "data": "2026-12"
    }
   }
  },
  "te": {
   "nome": "Tè in bustine",
   "rep": 8,
   "kcal": 0,
   "p": 0,
   "c": 0,
   "f": 0,
   "conf": 50,
   "eur": 1.8,
   "all": [],
   "tipo": "v",
   "formato": "25 bustine",
   "nutr": {
    "fonte": "trascurabile"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.09,
     "conf": 50,
     "formato": "25 bustine",
     "data": "2026-12"
    }
   }
  },
  "biscotti": {
   "nome": "Biscotti frollini",
   "rep": 8,
   "kcal": 426,
   "p": 7.2,
   "c": 71.7,
   "f": 13.8,
   "conf": 700,
   "eur": 2.6,
   "all": [
    "glutine",
    "latte",
    "uova"
   ],
   "tipo": "l",
   "verifica": "soia e frutta a guscio",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/000900"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.99,
     "conf": 700,
     "data": "2026-12"
    }
   }
  },
  "fette": {
   "nome": "Fette biscottate",
   "rep": 8,
   "kcal": 387,
   "p": 11.3,
   "c": 75,
   "f": 6,
   "conf": 320,
   "eur": 1.8,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "verifica": "latte e soia",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/001500"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.49,
     "conf": 320,
     "data": "2026-12"
    }
   }
  },
  "fettesg": {
   "nome": "Fette biscottate senza glutine",
   "rep": 8,
   "kcal": 400,
   "p": 3,
   "c": 80,
   "f": 7,
   "conf": 225,
   "eur": 3.4,
   "all": [],
   "tipo": "v",
   "verifica": "latte, uova e soia",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.99,
     "conf": 225,
     "data": "2026-12"
    }
   }
  },
  "fiocchimais": {
   "nome": "Corn flakes",
   "rep": 8,
   "kcal": 367,
   "p": 6.6,
   "c": 87.4,
   "f": 0.8,
   "conf": 375,
   "eur": 1.9,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "verifica": "malto d'orzo",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/003020"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.29,
     "conf": 850,
     "data": "2026-12"
    }
   }
  },
  "avena": {
   "nome": "Fiocchi d'avena",
   "rep": 8,
   "kcal": 367,
   "p": 8,
   "c": 66.8,
   "f": 7.5,
   "conf": 500,
   "eur": 1.6,
   "all": [
    "glutine"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/003030"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.39,
     "conf": 500,
     "data": "2026-12"
    }
   }
  },
  "muesli": {
   "nome": "Muesli croccante",
   "rep": 8,
   "kcal": 450,
   "p": 8.5,
   "c": 64,
   "f": 17,
   "conf": 375,
   "eur": 2.7,
   "all": [
    "glutine",
    "guscio"
   ],
   "tipo": "v",
   "verifica": "latte e soia",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.39,
     "conf": 375,
     "data": "2026-12"
    }
   }
  },
  "marmellata": {
   "nome": "Marmellata",
   "rep": 8,
   "kcal": 237,
   "p": 0.5,
   "c": 58.7,
   "f": 0,
   "conf": 400,
   "eur": 2.2,
   "all": [],
   "tipo": "v",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.79,
     "conf": 400,
     "data": "2026-12"
    }
   }
  },
  "cremanocciole": {
   "nome": "Crema di nocciole e cacao",
   "rep": 8,
   "kcal": 537,
   "p": 6.9,
   "c": 58.1,
   "f": 32.4,
   "conf": 350,
   "eur": 3.2,
   "all": [
    "latte",
    "guscio",
    "soia"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/203500"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 1.99,
     "conf": 200,
     "data": "2026-12"
    }
   }
  },
  "brioche": {
   "nome": "Brioche confezionate",
   "rep": 8,
   "kcal": 362,
   "p": 8.3,
   "c": 38,
   "f": 20.3,
   "conf": 300,
   "eur": 2.2,
   "all": [
    "glutine",
    "latte",
    "uova"
   ],
   "tipo": "l",
   "pz": 50,
   "verifica": "soia e frutta a guscio",
   "nutr": {
    "fonte": "CREA",
    "url": "https://www.alimentinutrizione.it/tabelle-nutrizionali/002510"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 2.29,
     "conf": 420,
     "formato": "10 brioche",
     "data": "2026-12"
    }
   }
  },
  "yogurtbianco": {
   "nome": "Yogurt bianco",
   "rep": 3,
   "kcal": 66,
   "p": 3.8,
   "c": 4.3,
   "f": 3.9,
   "conf": 500,
   "eur": 1.4,
   "all": [
    "latte"
   ],
   "tipo": "l",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.99,
     "conf": 500,
     "data": "2026-12"
    }
   }
  },
  "bevsoia": {
   "nome": "Bevanda di soia",
   "rep": 8,
   "kcal": 40,
   "p": 3.2,
   "c": 2.6,
   "f": 1.8,
   "conf": 1000,
   "eur": 1.5,
   "all": [
    "soia"
   ],
   "tipo": "v",
   "nutr": {
    "fonte": "stima"
   },
   "prezzo": {
    "fonte": "stima"
   },
   "rilevati": {
    "eurospin": {
     "eur": 0.99,
     "conf": 1000,
     "data": "2026-12"
    }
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
    "Rosola la salsiccia a pezzi in padella con l'olio finché è cotta e dorata, circa 12 minuti.",
    "Aggiungi il cavolo nero a strisce con l'aglio e poca acqua. Copri per 8 minuti.",
    "Versa la farina a pioggia in 300 ml d'acqua salata bollente a persona e mescola per il tempo indicato sulla confezione.",
    "Servi la polenta con sopra salsiccia e cavolo."
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
   ],
   "stag": "inverno"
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
  },
  {
   "id": "cacioepepe",
   "nome": "Spaghetti cacio e pepe",
   "min": 15,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "spag",
    "#f3e2ae",
    [
     "#3a2a20",
     "#3a2a20",
     "#fff6dc"
    ]
   ],
   "ing": {
    "spaghetti": 90,
    "pecorino": 45,
    "sale": 1
   },
   "passi": [
    "Cuoci gli spaghetti in poca acqua, salata meno del solito: il pecorino è già saporito e l'acqua deve restare ricca di amido.",
    "Tosta abbondante pepe macinato grosso in una padella asciutta per un minuto, poi aggiungi un mestolo d'acqua di cottura.",
    "Grattugia fine il pecorino e lavoralo in una ciotola con poca acqua di cottura tiepida, fino ad avere una crema liscia.",
    "Scola gli spaghetti 2 minuti prima e finisci di cuocerli nella padella del pepe.",
    "Spegni, aspetta un minuto, unisci la crema di pecorino e mescola in fretta. Se si addensa aggiungi un goccio d'acqua."
   ]
  },
  {
   "id": "aglioolio",
   "nome": "Spaghetti aglio, olio e peperoncino",
   "min": 15,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "spag",
    "#f1d88c",
    [
     "#c23b2a",
     "#f6e8c0",
     "#4d7a3c"
    ]
   ],
   "ing": {
    "spaghetti": 100,
    "olio": 18,
    "aglio": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Cuoci gli spaghetti in acqua salata.",
    "Intanto scalda l'olio a fuoco basso con l'aglio a fettine e il peperoncino. Quando l'aglio è appena dorato spegni: se scurisce diventa amaro.",
    "Versa nell'olio un mestolo d'acqua di cottura e fai sobbollire un minuto.",
    "Scola gli spaghetti 2 minuti prima e saltali in padella finché il condimento li vela."
   ]
  },
  {
   "id": "ravioliburro",
   "nome": "Ravioli burro, salvia e noci",
   "min": 10,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "gnocchi",
    "#f4dc9a",
    [
     "#5c8a3e",
     "#a8713f",
     "#fff3c9"
    ]
   ],
   "ing": {
    "ravioli": 125,
    "burro": 12,
    "noci": 12,
    "parmigiano": 10,
    "salvia": 1,
    "sale": 1
   },
   "passi": [
    "Porta a bollore una pentola d'acqua salata e cuoci i ravioli per il tempo indicato, di solito 3 o 4 minuti.",
    "Sciogli il burro in una padella larga con la salvia, a fuoco medio, finché profuma e diventa color nocciola.",
    "Raccogli i ravioli con una schiumarola e passali nel burro per un minuto, con un cucchiaio d'acqua di cottura.",
    "Servi con le noci spezzettate e il parmigiano."
   ]
  },
  {
   "id": "gnocchipesto",
   "nome": "Gnocchi al pesto con pomodorini",
   "min": 10,
   "stile": [],
   "box": 0,
   "img": [
    "gnocchi",
    "#a9c25a",
    [
     "#e0452e",
     "#e0452e",
     "#4f8033"
    ]
   ],
   "ing": {
    "gnocchi": 250,
    "pesto": 35,
    "pomodorini": 120,
    "sale": 1
   },
   "passi": [
    "Taglia i pomodorini in quattro e salali leggermente.",
    "Cuoci gli gnocchi in acqua salata: sono pronti quando salgono a galla, dopo 2 o 3 minuti.",
    "Sciogli il pesto in una ciotola con due cucchiai d'acqua di cottura.",
    "Scola gli gnocchi, mescolali al pesto e aggiungi i pomodorini. Il pesto non va scaldato sul fuoco."
   ]
  },
  {
   "id": "pennetonno",
   "nome": "Penne al tonno e pomodoro",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "corta",
    "#dd6038",
    [
     "#c98f7a",
     "#c98f7a",
     "#3b2f3f"
    ]
   ],
   "ing": {
    "penne": 90,
    "tonno": 84,
    "passata": 150,
    "olive": 20,
    "olio": 8,
    "aglio": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Scalda l'olio con l'aglio e il peperoncino, poi versa la passata e fai cuocere 10 minuti a fuoco medio.",
    "Cuoci le penne in acqua salata.",
    "Negli ultimi 2 minuti unisci al sugo le olive e il tonno sgocciolato, a pezzi grossi.",
    "Scola le penne, versale nel sugo e mescola un minuto sul fuoco."
   ]
  },
  {
   "id": "bresaola",
   "nome": "Bresaola con rucola e parmigiano",
   "min": 10,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#8c2f3c",
    [
     "#3f8f45",
     "#3f8f45",
     "#fff3c9",
     "#f7e04b"
    ]
   ],
   "ing": {
    "bresaola": 60,
    "rucola": 40,
    "parmigiano": 25,
    "pane": 90,
    "limone": 20,
    "olio": 12,
    "sale": 1
   },
   "passi": [
    "Stendi le fette di bresaola su un piatto largo.",
    "Mescola olio, succo di limone e pepe con una forchetta.",
    "Copri la bresaola con la rucola e il parmigiano a scaglie.",
    "Condisci all'ultimo momento e servi con il pane tostato."
   ]
  },
  {
   "id": "uovafunghi",
   "nome": "Uova strapazzate ai funghi su pane tostato",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "uova",
    "#f4d060",
    [
     "#b98a62",
     "#8a5f3f",
     "#7fae55"
    ]
   ],
   "ing": {
    "uova": 110,
    "funghi": 150,
    "pane": 80,
    "burro": 8,
    "parmigiano": 8,
    "sale": 1
   },
   "passi": [
    "Affetta i funghi e cuocili nella metà del burro a fuoco vivo per 6 o 7 minuti, finché la loro acqua è evaporata. Sala alla fine.",
    "Tosta il pane.",
    "Sbatti le uova con il parmigiano e un pizzico di sale.",
    "Sciogli il resto del burro a fuoco basso, versa le uova e mescola piano finché sono rapprese ma ancora morbide.",
    "Metti sul pane prima le uova e poi i funghi, con una macinata di pepe."
   ]
  },
  {
   "id": "straccetti",
   "nome": "Straccetti di pollo con rucola e pomodorini",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "fetta",
    "#e2ad5c",
    [
     "#e0452e",
     "#3f8f45",
     "#3f8f45"
    ]
   ],
   "ing": {
    "pollo": 150,
    "rucola": 40,
    "pomodorini": 120,
    "pane": 80,
    "olio": 12,
    "limone": 20,
    "sale": 1
   },
   "passi": [
    "Taglia il pollo a striscioline larghe un dito e asciugalo bene.",
    "Scalda metà dell'olio in una padella larga e rosola il pollo a fuoco vivo per 5 o 6 minuti, senza ammucchiarlo. All'interno non deve restare rosa.",
    "Aggiungi i pomodorini a metà e un pizzico di sale e lascia sul fuoco altri 2 minuti.",
    "Spegni, unisci la rucola, il succo di limone e il resto dell'olio. Servi con il pane."
   ]
  },
  {
   "id": "lonzapizzaiola",
   "nome": "Lonza alla pizzaiola",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 0,
   "img": [
    "fetta",
    "#d2492e",
    [
     "#fff6e6",
     "#fff6e6",
     "#4d6b35"
    ]
   ],
   "ing": {
    "lonza": 100,
    "passata": 150,
    "mozzarella": 62,
    "pane": 80,
    "olio": 8,
    "capperi": 1,
    "origano": 1,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Scalda l'olio con l'aglio, versa la passata con capperi e origano e cuoci 8 minuti.",
    "Intanto rosola la lonza in un'altra padella ben calda, un minuto per lato.",
    "Passa le fettine nel sugo e copri ognuna con la mozzarella a fette, ben sgocciolata.",
    "Metti il coperchio e lascia sul fuoco 3 minuti, finché la mozzarella è fusa. Servi con il pane."
   ]
  },
  {
   "id": "piadinamex",
   "nome": "Piadina con manzo speziato e fagioli",
   "min": 20,
   "stile": [
    "asporto"
   ],
   "box": 0,
   "img": [
    "tondo",
    "#ecd2a0",
    [
     "#7a3f28",
     "#7a3f28",
     "#8c3f35",
     "#3f8f45"
    ]
   ],
   "ing": {
    "piadina": 120,
    "macinato": 100,
    "borlotti": 60,
    "pelati": 60,
    "cipolla": 30,
    "rucola": 20,
    "olio": 5,
    "paprika": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Fai appassire la cipolla tritata nell'olio per 4 minuti.",
    "Unisci il macinato e rosolalo a fuoco vivo sgranandolo, finché non è più rosa.",
    "Aggiungi pelati schiacciati, borlotti scolati, paprika, peperoncino e sale e cuoci 8 minuti, finché il sugo è asciutto.",
    "Scalda la piadina un minuto per lato, farciscila con la carne e la rucola e chiudila."
   ]
  },
  {
   "id": "merluzzopiselli",
   "nome": "Merluzzo in umido con piselli",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "zuppa",
    "#d8603a",
    [
     "#fdf3e2",
     "#fdf3e2",
     "#6fae4c",
     "#6fae4c"
    ]
   ],
   "ing": {
    "merluzzo": 200,
    "piselli": 120,
    "passata": 100,
    "cipolla": 30,
    "pane": 70,
    "olio": 10,
    "sale": 1
   },
   "passi": [
    "Scongela il merluzzo in frigorifero la sera prima e asciugalo.",
    "Fai appassire la cipolla nell'olio per 4 minuti, poi unisci piselli e passata con mezzo bicchiere d'acqua e cuoci 6 minuti.",
    "Aggiungi il merluzzo a pezzi, sala, copri e cuoci altri 6 o 7 minuti senza mescolare, finché si sfalda con la forchetta.",
    "Servi con il pane."
   ]
  },
  {
   "id": "noodlesgamberi",
   "nome": "Spaghetti di riso con gamberi e carote",
   "min": 20,
   "stile": [
    "asporto"
   ],
   "box": 0,
   "img": [
    "spag",
    "#f3e6c4",
    [
     "#ef8a63",
     "#ef8a63",
     "#ef7f2d",
     "#7fae55"
    ]
   ],
   "ing": {
    "spaghettiriso": 75,
    "gamberi": 100,
    "carote": 80,
    "piselli": 60,
    "tamari": 12,
    "olio": 9,
    "aglio": 1,
    "peperoncino": 1
   },
   "passi": [
    "Scongela i gamberi in frigorifero e asciugali. Taglia le carote a bastoncini sottili.",
    "Ammolla o lessa gli spaghetti di riso come indicato sulla confezione, poi sciacquali con acqua fredda.",
    "Scalda l'olio con aglio e peperoncino e salta carote e piselli a fuoco vivo per 5 minuti.",
    "Unisci i gamberi e cuocili 2 o 3 minuti, finché sono rosa e opachi.",
    "Aggiungi spaghetti e tamari e mescola un minuto sul fuoco."
   ]
  },
  {
   "id": "noodlestofu",
   "nome": "Spaghetti di riso con tofu e carote",
   "min": 20,
   "stile": [
    "asporto"
   ],
   "box": 1,
   "img": [
    "spag",
    "#eed9a8",
    [
     "#e3b058",
     "#e3b058",
     "#ef7f2d",
     "#6fae4c"
    ]
   ],
   "ing": {
    "spaghettiriso": 75,
    "tofu": 125,
    "carote": 100,
    "piselli": 60,
    "tamari": 14,
    "olio": 9,
    "aglio": 1,
    "peperoncino": 1
   },
   "passi": [
    "Asciuga il tofu, taglialo a cubetti e rosolalo in metà dell'olio per 7 o 8 minuti, finché è dorato. Tienilo da parte.",
    "Ammolla o lessa gli spaghetti di riso come indicato sulla confezione, poi sciacquali con acqua fredda.",
    "Nella stessa padella salta nel resto dell'olio l'aglio, il peperoncino, le carote a bastoncini e i piselli per 5 minuti.",
    "Unisci spaghetti, tofu e tamari e mescola un minuto a fuoco vivo."
   ]
  },
  {
   "id": "ciotolasalmone",
   "nome": "Ciotola di riso con salmone affumicato e avocado",
   "min": 20,
   "stile": [
    "asporto"
   ],
   "box": 0,
   "img": [
    "riso",
    "#fbf4e2",
    [
     "#f08a62",
     "#f08a62",
     "#a9c25a",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "basmati": 70,
    "salmoneaff": 50,
    "avocado": 75,
    "carote": 60,
    "tamari": 10,
    "limone": 20
   },
   "passi": [
    "Sciacqua il riso e cuocilo con una volta e mezza il suo volume d'acqua, coperto, per 11 minuti. Lascialo riposare 5 minuti.",
    "Taglia le carote a nastri con il pelapatate e l'avocado a fettine, e bagnali con metà del limone.",
    "Mescola tamari e resto del limone.",
    "Dividi il riso nelle ciotole, copri con salmone, avocado e carote e versa sopra la salsa."
   ]
  },
  {
   "id": "bruschettecann",
   "nome": "Bruschette con cannellini e pomodorini",
   "min": 10,
   "stile": [],
   "box": 0,
   "img": [
    "tondo",
    "#e3bd7c",
    [
     "#f6ebcb",
     "#f6ebcb",
     "#e0452e",
     "#e0452e"
    ]
   ],
   "ing": {
    "pane": 100,
    "cannellini": 120,
    "pomodorini": 120,
    "olio": 14,
    "aglio": 1,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Scola e sciacqua i cannellini e scaldali 5 minuti con metà dell'olio, il rosmarino e due cucchiai d'acqua. Schiacciane una parte con la forchetta.",
    "Taglia i pomodorini a pezzetti e condiscili con sale e resto dell'olio.",
    "Tosta il pane e strofinalo con l'aglio.",
    "Copri le fette con i cannellini e poi con i pomodorini."
   ]
  },
  {
   "id": "couscoustonno",
   "nome": "Couscous con tonno, pomodorini e olive",
   "min": 15,
   "stile": [],
   "box": 1,
   "img": [
    "riso",
    "#eac768",
    [
     "#c98f7a",
     "#e0452e",
     "#e0452e",
     "#3b2f3f"
    ]
   ],
   "ing": {
    "couscous": 75,
    "tonno": 84,
    "pomodorini": 120,
    "olive": 25,
    "limone": 20,
    "olio": 10,
    "capperi": 1,
    "sale": 1
   },
   "passi": [
    "Versa sul couscous lo stesso volume d'acqua bollente salata, copri e aspetta 5 minuti. Poi sgranalo con la forchetta e metà dell'olio.",
    "Taglia i pomodorini a metà e spezza il tonno sgocciolato.",
    "Mescola tutto con olive, capperi, succo di limone e il resto dell'olio.",
    "È buono tiepido, e ancora di più freddo il giorno dopo."
   ]
  },
  {
   "id": "pennericotta",
   "nome": "Penne con ricotta, limone e rucola",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#fbf0cf",
    [
     "#3f8f45",
     "#3f8f45",
     "#f7e04b"
    ]
   ],
   "ing": {
    "penne": 90,
    "ricotta": 100,
    "rucola": 30,
    "limone": 20,
    "parmigiano": 10,
    "olio": 6,
    "sale": 1
   },
   "passi": [
    "Cuoci le penne in acqua salata.",
    "In una ciotola lavora la ricotta con parmigiano, olio, pepe, poca scorza di limone e qualche goccia di succo.",
    "Allunga la ricotta con un mestolo d'acqua di cottura, fino a una crema.",
    "Scola le penne, mescolale alla crema e unisci la rucola spezzettata."
   ]
  },
  {
   "id": "pennesalmone",
   "nome": "Penne al salmone affumicato e piselli",
   "min": 20,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#f7dcc0",
    [
     "#f08a62",
     "#f08a62",
     "#6fae4c"
    ]
   ],
   "ing": {
    "penne": 85,
    "salmoneaff": 50,
    "ricotta": 60,
    "piselli": 70,
    "cipolla": 20,
    "limone": 10,
    "olio": 7,
    "sale": 1
   },
   "passi": [
    "Fai appassire la cipolla nell'olio, unisci i piselli con mezzo bicchiere d'acqua e cuoci 8 minuti.",
    "Cuoci le penne in acqua poco salata.",
    "Fuori dal fuoco sciogli la ricotta nei piselli con un mestolo d'acqua di cottura.",
    "Scola le penne, mescolale al condimento e aggiungi il salmone a listarelle e poco limone. Il salmone non va cotto: diventa salato e asciutto."
   ]
  },
  {
   "id": "cecispinpom",
   "nome": "Ceci in padella con spinaci e pomodorini",
   "min": 15,
   "stile": [],
   "box": 1,
   "img": [
    "zuppa",
    "#d9793a",
    [
     "#f3dca0",
     "#f3dca0",
     "#3f7a3b",
     "#e0452e"
    ]
   ],
   "ing": {
    "ceci": 240,
    "spinaci": 120,
    "pomodorini": 120,
    "olio": 12,
    "aglio": 1,
    "paprika": 1,
    "sale": 1
   },
   "passi": [
    "Scalda l'olio con l'aglio e unisci gli spinaci ancora surgelati. Copri e cuoci 5 minuti.",
    "Aggiungi ceci scolati, pomodorini a metà, paprika e sale.",
    "Cuoci scoperto 7 o 8 minuti, finché i pomodorini si sono ammorbiditi e il fondo si è ristretto.",
    "Schiaccia qualche cece con il cucchiaio per legare il sugo e servi."
   ]
  },
  {
   "id": "fagiolitonno",
   "nome": "Insalata di cannellini, tonno e cipolla",
   "min": 10,
   "stile": [
    "classici"
   ],
   "box": 1,
   "img": [
    "insalata",
    "#f4ead0",
    [
     "#f6ebcb",
     "#f6ebcb",
     "#c98f7a",
     "#c44a6a"
    ]
   ],
   "ing": {
    "cannellini": 180,
    "tonno": 84,
    "cipolla": 30,
    "pane": 70,
    "olio": 12,
    "aceto": 1,
    "sale": 1
   },
   "passi": [
    "Affetta la cipolla sottile e lasciala 5 minuti in acqua fredda con un goccio d'aceto: perde il piccante.",
    "Scola e sciacqua i cannellini.",
    "Mescola cannellini, tonno sgocciolato e cipolla strizzata.",
    "Condisci con olio, poco aceto, sale e pepe e servi con il pane."
   ]
  },
  {
   "id": "caprese",
   "nome": "Caprese con pane tostato",
   "min": 10,
   "stile": [
    "classici"
   ],
   "box": 0,
   "stag": "estate",
   "img": [
    "fetta",
    "#e0452e",
    [
     "#fffaf0",
     "#fffaf0",
     "#3f8f45"
    ]
   ],
   "ing": {
    "mozzarella": 125,
    "pomodori": 250,
    "pane": 80,
    "olio": 8,
    "basilico": 1,
    "origano": 1,
    "sale": 1
   },
   "passi": [
    "Togli la mozzarella dal frigorifero mezz'ora prima e lasciala sgocciolare.",
    "Affetta pomodori e mozzarella e sala leggermente i pomodori.",
    "Alternali nel piatto con le foglie di basilico.",
    "Condisci con olio e origano e servi con il pane tostato."
   ]
  },
  {
   "id": "panzanella",
   "nome": "Panzanella",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 1,
   "stag": "estate",
   "img": [
    "insalata",
    "#e5c58c",
    [
     "#e0452e",
     "#e0452e",
     "#a9cf8a",
     "#c44a6a"
    ]
   ],
   "ing": {
    "pane": 100,
    "pomodori": 200,
    "cetrioli": 100,
    "cipolla": 30,
    "olio": 16,
    "aceto": 1,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Usa pane del giorno prima. Bagnalo con poca acqua e un goccio d'aceto, aspetta 5 minuti, strizzalo e sbriciolalo in una ciotola.",
    "Taglia i pomodori a pezzi, il cetriolo a fettine e la cipolla sottilissima.",
    "Mescola tutto con olio, sale e pepe.",
    "Lascia riposare in frigorifero, se puoi mezz'ora. Aggiungi il basilico solo alla fine."
   ]
  },
  {
   "id": "norma",
   "nome": "Penne alla Norma",
   "min": 35,
   "stile": [
    "classici"
   ],
   "box": 1,
   "stag": "estate",
   "img": [
    "corta",
    "#d9502f",
    [
     "#4a2b45",
     "#4a2b45",
     "#fff8ea",
     "#3f8f45"
    ]
   ],
   "ing": {
    "penne": 90,
    "melanzane": 180,
    "passata": 150,
    "ricotta": 40,
    "olio": 14,
    "aglio": 1,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le melanzane a cubetti e rosolale in una padella larga con due terzi dell'olio per 12 minuti, girandole spesso. Salale alla fine.",
    "In un pentolino scalda il resto dell'olio con l'aglio, versa la passata e cuoci 12 minuti.",
    "Cuoci le penne al dente, scolale e mescolale al sugo con metà delle melanzane.",
    "Servi con il resto delle melanzane, la ricotta a fiocchi e il basilico. Con la ricotta salata è ancora più buona."
   ]
  },
  {
   "id": "insalatariso",
   "nome": "Insalata di riso",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 1,
   "stag": "estate",
   "img": [
    "riso",
    "#faf0d2",
    [
     "#e0452e",
     "#6fae4c",
     "#f2c02c",
     "#3b2f3f"
    ]
   ],
   "ing": {
    "basmati": 70,
    "tonno": 56,
    "mais": 50,
    "piselli": 50,
    "pomodorini": 80,
    "olive": 20,
    "mozzarella": 40,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Lessa il riso in acqua salata e unisci i piselli negli ultimi 4 minuti.",
    "Scola, passa sotto l'acqua fredda e allarga su un vassoio, così si raffredda in fretta.",
    "Aggiungi tonno e mais sgocciolati, olive, pomodorini e mozzarella a dadini.",
    "Condisci con olio e sale e tieni in frigorifero fino al momento di mangiare."
   ]
  },
  {
   "id": "pastafredda",
   "nome": "Penne fredde con pomodorini e mozzarella",
   "min": 20,
   "stile": [],
   "box": 1,
   "stag": "estate",
   "img": [
    "corta",
    "#f3dca0",
    [
     "#e0452e",
     "#e0452e",
     "#fffaf0",
     "#3f8f45"
    ]
   ],
   "ing": {
    "penne": 85,
    "pomodorini": 150,
    "mozzarella": 62,
    "olive": 20,
    "olio": 10,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Cuoci le penne al dente, scolale e passale un attimo sotto l'acqua fredda. Condiscile subito con metà dell'olio.",
    "Taglia i pomodorini a metà e la mozzarella a dadini e lasciala sgocciolare.",
    "Mescola tutto con olive, sale e il resto dell'olio.",
    "Unisci il basilico spezzettato e tieni in frigorifero fino al momento di mangiare."
   ]
  },
  {
   "id": "crudomelone",
   "nome": "Prosciutto e melone",
   "min": 10,
   "stile": [
    "classici"
   ],
   "box": 0,
   "stag": "estate",
   "img": [
    "fetta",
    "#f6a54a",
    [
     "#c9574a",
     "#c9574a",
     "#fffaf0"
    ]
   ],
   "ing": {
    "melone": 280,
    "crudo": 50,
    "mozzarella": 62,
    "pane": 80,
    "olio": 5,
    "sale": 1
   },
   "passi": [
    "Tieni il melone in frigorifero almeno un paio d'ore.",
    "Taglialo a metà, togli i semi e la buccia e fallo a spicchi.",
    "Disponi nel piatto melone, prosciutto e mozzarella a pezzi.",
    "Finisci con olio e pepe e servi con il pane."
   ]
  },
  {
   "id": "peperonata",
   "nome": "Peperonata con patate e ceci",
   "min": 40,
   "stile": [
    "classici"
   ],
   "box": 1,
   "stag": "estate",
   "img": [
    "zuppa",
    "#d8572c",
    [
     "#e33d2b",
     "#f2b52c",
     "#f0cf6a",
     "#f3dca0"
    ]
   ],
   "ing": {
    "peperoni": 220,
    "patate": 150,
    "ceci": 120,
    "passata": 80,
    "cipolla": 50,
    "olio": 14,
    "aceto": 1,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Affetta la cipolla e falla appassire nell'olio per 5 minuti.",
    "Aggiungi le patate a cubetti e i peperoni a strisce, sala e cuoci 10 minuti mescolando.",
    "Versa la passata e mezzo bicchiere d'acqua, copri e cuoci altri 20 minuti, finché le patate sono morbide.",
    "Unisci i ceci scolati e un goccio d'aceto e lascia sul fuoco scoperto 5 minuti. Finisci con il basilico."
   ]
  },
  {
   "id": "frittatazucchine",
   "nome": "Frittata di zucchine e menta",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 1,
   "stag": "estate",
   "img": [
    "tondo",
    "#f3c448",
    [
     "#8fbf6a",
     "#8fbf6a",
     "#3f8f45"
    ]
   ],
   "ing": {
    "uova": 110,
    "zucchine": 200,
    "parmigiano": 15,
    "pane": 70,
    "olio": 10,
    "menta": 1,
    "sale": 1
   },
   "passi": [
    "Affetta le zucchine sottili e saltale in metà dell'olio a fuoco vivo per 7 minuti, finché sono dorate.",
    "Sbatti le uova con parmigiano, menta spezzettata, sale e pepe e unisci le zucchine.",
    "Scalda il resto dell'olio in una padella piccola, versa il composto, copri e cuoci a fuoco basso 6 minuti.",
    "Girala con l'aiuto di un piatto e cuoci altri 2 minuti, finché il centro è rappreso. Servi con il pane."
   ]
  },
  {
   "id": "zucchinegamberi",
   "nome": "Penne con zucchine e gamberi",
   "min": 20,
   "stile": [
    "classici"
   ],
   "box": 0,
   "stag": "estate",
   "img": [
    "corta",
    "#f1e0a8",
    [
     "#ef8a63",
     "#ef8a63",
     "#7fae55",
     "#7fae55"
    ]
   ],
   "ing": {
    "penne": 85,
    "gamberi": 100,
    "zucchine": 180,
    "olio": 12,
    "aglio": 1,
    "menta": 1,
    "sale": 1
   },
   "passi": [
    "Scongela i gamberi in frigorifero e asciugali. Taglia le zucchine a mezze rondelle.",
    "Cuoci le penne in acqua salata. Intanto salta le zucchine nell'olio con l'aglio per 8 minuti.",
    "Unisci i gamberi alle zucchine e cuocili 2 o 3 minuti, finché sono rosa e opachi.",
    "Scola le penne al dente e saltale in padella un minuto con poca acqua di cottura e la menta."
   ]
  },
  {
   "id": "pomodorocrudo",
   "nome": "Spaghetti al pomodoro crudo e basilico",
   "min": 15,
   "stile": [
    "classici"
   ],
   "box": 0,
   "stag": "estate",
   "img": [
    "spag",
    "#f0b48a",
    [
     "#e0452e",
     "#e0452e",
     "#3f8f45"
    ]
   ],
   "ing": {
    "spaghetti": 95,
    "pomodori": 220,
    "olio": 15,
    "aglio": 1,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Taglia i pomodori a cubetti piccoli, salali e lasciali 5 minuti in un colino.",
    "Mettili in una ciotola larga con olio, basilico e l'aglio intero schiacciato.",
    "Cuoci gli spaghetti al dente in acqua salata.",
    "Togli l'aglio, versa gli spaghetti bollenti sui pomodori e mescola bene per un minuto."
   ]
  },
  {
   "id": "greca",
   "nome": "Insalata greca",
   "min": 10,
   "stile": [],
   "box": 0,
   "stag": "estate",
   "img": [
    "insalata",
    "#e9efd2",
    [
     "#e0452e",
     "#ffffff",
     "#ffffff",
     "#3b2f3f",
     "#a9cf8a"
    ]
   ],
   "ing": {
    "pomodori": 200,
    "cetrioli": 150,
    "feta": 100,
    "olive": 30,
    "cipolla": 25,
    "pane": 70,
    "olio": 8,
    "origano": 1,
    "sale": 1
   },
   "passi": [
    "Taglia i pomodori a spicchi, il cetriolo a fette spesse e la cipolla ad anelli sottili.",
    "Mescolali con le olive, olio e pochissimo sale: la feta è già saporita.",
    "Appoggia sopra la feta a pezzi grossi e spolvera con l'origano.",
    "Servi subito con il pane."
   ]
  },
  {
   "id": "couscousverdure",
   "nome": "Couscous con zucchine, peperoni e ceci",
   "min": 25,
   "stile": [],
   "box": 1,
   "stag": "estate",
   "img": [
    "riso",
    "#eac768",
    [
     "#8fbf6a",
     "#e33d2b",
     "#f2b52c",
     "#f3dca0"
    ]
   ],
   "ing": {
    "couscous": 70,
    "zucchine": 120,
    "peperoni": 100,
    "ceci": 120,
    "olio": 12,
    "limone": 20,
    "menta": 1,
    "sale": 1
   },
   "passi": [
    "Taglia zucchine e peperoni a dadini e saltali nell'olio a fuoco vivo per 10 minuti. Devono restare un po' croccanti.",
    "Unisci i ceci scolati e cuoci altri 2 minuti.",
    "Versa sul couscous lo stesso volume d'acqua bollente salata, copri, aspetta 5 minuti e sgranalo.",
    "Mescola tutto con succo di limone e menta. È buono anche freddo."
   ]
  },
  {
   "id": "quinoamais",
   "nome": "Quinoa con mais, pomodorini e fagioli",
   "min": 25,
   "stile": [],
   "box": 1,
   "stag": "estate",
   "img": [
    "riso",
    "#ece0b8",
    [
     "#f2c02c",
     "#e0452e",
     "#8c3f35",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "quinoa": 60,
    "mais": 50,
    "pomodorini": 150,
    "borlotti": 80,
    "cetrioli": 80,
    "limone": 20,
    "olio": 12,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Sciacqua bene la quinoa e cuocila in due volte il suo volume d'acqua salata per 15 minuti. Spegni e lascia coperto 5 minuti.",
    "Allargala su un vassoio per farla raffreddare.",
    "Taglia pomodorini e cetriolo a dadini e scola mais e borlotti.",
    "Mescola tutto con olio, succo di limone, sale e basilico."
   ]
  },
  {
   "id": "pollozucchine",
   "nome": "Pollo e zucchine al limone con riso",
   "min": 20,
   "stile": [],
   "box": 1,
   "stag": "estate",
   "img": [
    "riso",
    "#fbf4e2",
    [
     "#e2ad5c",
     "#e2ad5c",
     "#8fbf6a",
     "#f7e04b"
    ]
   ],
   "ing": {
    "pollo": 150,
    "zucchine": 200,
    "basmati": 65,
    "limone": 30,
    "olio": 11,
    "aglio": 1,
    "menta": 1,
    "sale": 1
   },
   "passi": [
    "Metti a cuocere il riso in acqua salata.",
    "Taglia il pollo a bocconcini, rosolalo a fuoco vivo in metà dell'olio per 6 minuti e tienilo da parte.",
    "Nella stessa padella salta le zucchine a rondelle nel resto dell'olio con l'aglio per 7 minuti.",
    "Rimetti il pollo, aggiungi il succo di limone e cuoci altri 2 minuti: dentro non deve restare rosa. Finisci con la menta e servi con il riso."
   ]
  },
  {
   "id": "salmonefagiolini",
   "nome": "Salmone in padella con fagiolini e patate",
   "min": 30,
   "stile": [],
   "box": 0,
   "stag": "estate",
   "img": [
    "fetta",
    "#f08a62",
    [
     "#4f9a45",
     "#4f9a45",
     "#f0cf6a",
     "#f7e04b"
    ]
   ],
   "ing": {
    "salmone": 125,
    "fagiolini": 150,
    "patate": 180,
    "olio": 8,
    "limone": 20,
    "sale": 1
   },
   "passi": [
    "Lessa le patate a cubetti in acqua salata per 5 minuti, poi aggiungi i fagiolini spuntati e cuoci altri 9 minuti.",
    "Scalda bene una padella con un filo d'olio e metti il salmone con la pelle in basso. Cuoci 5 minuti senza toccarlo, poi giralo e cuoci altri 3 minuti.",
    "Scola le verdure e condiscile con il resto dell'olio, sale e limone.",
    "Servi il salmone sulle verdure tiepide."
   ]
  },
  {
   "id": "gazpacho",
   "nome": "Gazpacho con crostini",
   "min": 15,
   "stile": [],
   "box": 1,
   "stag": "estate",
   "img": [
    "zuppa",
    "#df5233",
    [
     "#a9cf8a",
     "#e33d2b",
     "#e3bd7c",
     "#e3bd7c"
    ]
   ],
   "ing": {
    "pomodori": 300,
    "cetrioli": 100,
    "peperoni": 70,
    "pane": 90,
    "cipolla": 15,
    "olio": 18,
    "aceto": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le verdure a pezzi, tenendone da parte un po' a dadini.",
    "Frulla il resto con un terzo del pane ammollato in acqua, due terzi dell'olio, un goccio d'aceto e sale, finché è liscio.",
    "Se è troppo denso aggiungi acqua molto fredda. Tieni in frigorifero almeno mezz'ora, se puoi.",
    "Taglia il resto del pane a cubetti e tostalo in padella con l'olio rimasto. Servi con i crostini e i dadini di verdura."
   ]
  },
  {
   "id": "melanzanepizz",
   "nome": "Melanzane alla pizzaiola",
   "min": 30,
   "stile": [
    "classici"
   ],
   "box": 1,
   "stag": "estate",
   "img": [
    "fetta",
    "#c9402a",
    [
     "#4a2b45",
     "#fff6e6",
     "#fff6e6",
     "#3f8f45"
    ]
   ],
   "ing": {
    "melanzane": 250,
    "passata": 150,
    "mozzarella": 62,
    "parmigiano": 15,
    "pane": 80,
    "olio": 12,
    "origano": 1,
    "aglio": 1,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le melanzane a fette alte un centimetro, ungile con metà dell'olio e cuocile in padella calda 4 minuti per lato.",
    "Scalda il resto dell'olio con l'aglio, versa la passata con l'origano e cuoci 8 minuti.",
    "Rimetti le melanzane nella padella larga, copri ogni fetta con sugo, mozzarella ben sgocciolata e parmigiano.",
    "Metti il coperchio e cuoci 5 minuti a fuoco basso, finché la mozzarella è fusa. Servi con basilico e pane."
   ]
  },
  {
   "id": "fagiolinipatate",
   "nome": "Insalata di fagiolini, patate e uova sode",
   "min": 30,
   "stile": [],
   "box": 1,
   "stag": "estate",
   "img": [
    "insalata",
    "#eef0cf",
    [
     "#4f9a45",
     "#4f9a45",
     "#f0cf6a",
     "#f8c63a"
    ]
   ],
   "ing": {
    "fagiolini": 180,
    "patate": 200,
    "uova": 110,
    "pomodorini": 80,
    "olive": 20,
    "olio": 10,
    "aceto": 1,
    "sale": 1
   },
   "passi": [
    "Metti le uova in acqua fredda e cuocile 9 minuti da quando bolle. Raffreddale sotto l'acqua corrente.",
    "Lessa le patate a cubetti in acqua salata per 5 minuti, aggiungi i fagiolini spuntati e cuoci altri 9 minuti.",
    "Scola e condisci le verdure ancora tiepide con olio, un goccio d'aceto e sale.",
    "Aggiungi pomodorini a metà, olive e uova a spicchi."
   ]
  }
 ],
 "frutta": {
  "mele": 170,
  "pere": 150,
  "banane": 120,
  "arancia": 160,
  "clementine": 120,
  "kiwi": 160,
  "uva": 150,
  "fragole": 150,
  "pesche": 150,
  "albicocche": 150,
  "ciliegie": 150,
  "susine": 150,
  "melone": 200,
  "anguria": 300,
  "cachi": 170
 },
 "colazione": {
  "bere": [
   {
    "id": "caffe",
    "nome": "Caffè",
    "ing": {
     "caffe": 7
    }
   },
   {
    "id": "caffellatte",
    "nome": "Caffellatte",
    "ing": {
     "caffe": 7,
     "latte": 180
    }
   },
   {
    "id": "cappuccino",
    "nome": "Cappuccino",
    "ing": {
     "caffe": 7,
     "latte": 120
    }
   },
   {
    "id": "te",
    "nome": "Tè",
    "ing": {
     "te": 2
    }
   },
   {
    "id": "latte",
    "nome": "Latte",
    "ing": {
     "latte": 200
    }
   },
   {
    "id": "soia",
    "nome": "Bevanda di soia",
    "ing": {
     "bevsoia": 200
    }
   }
  ],
  "cibo": [
   {
    "id": "biscotti",
    "nome": "Biscotti",
    "ing": {
     "biscotti": 40
    }
   },
   {
    "id": "fette",
    "nome": "Fette e marmellata",
    "ing": {
     "fette": 32,
     "marmellata": 30
    }
   },
   {
    "id": "fettesg",
    "nome": "Fette senza glutine e marmellata",
    "ing": {
     "fettesg": 32,
     "marmellata": 30
    }
   },
   {
    "id": "brioche",
    "nome": "Brioche",
    "ing": {
     "brioche": 50
    }
   },
   {
    "id": "yogurt",
    "nome": "Yogurt e muesli",
    "ing": {
     "yogurtbianco": 125,
     "muesli": 40
    }
   },
   {
    "id": "cereali",
    "nome": "Latte e cereali",
    "ing": {
     "latte": 150,
     "fiocchimais": 40
    }
   },
   {
    "id": "cerealisoia",
    "nome": "Cereali con bevanda di soia",
    "ing": {
     "bevsoia": 150,
     "fiocchimais": 40
    }
   },
   {
    "id": "pane",
    "nome": "Pane e marmellata",
    "ing": {
     "pane": 60,
     "marmellata": 30
    }
   },
   {
    "id": "nocciole",
    "nome": "Pane e crema di nocciole",
    "ing": {
     "pane": 60,
     "cremanocciole": 20
    }
   },
   {
    "id": "porridge",
    "nome": "Porridge con banana",
    "ing": {
     "avena": 45,
     "latte": 150,
     "banane": 60
    }
   },
   {
    "id": "uova",
    "nome": "Uova e pane",
    "ing": {
     "uova": 110,
     "pane": 50
    }
   },
   {
    "id": "yogurtfrutta",
    "nome": "Yogurt, miele e mela",
    "ing": {
     "yogurtbianco": 150,
     "miele": 10,
     "mele": 100
    }
   },
   {
    "id": "ricotta",
    "nome": "Pane, ricotta e miele",
    "ing": {
     "pane": 60,
     "ricotta": 60,
     "miele": 10
    }
   }
  ]
 },
 "contorni": [
  {
   "id": "cinsalata",
   "nome": "Insalata verde",
   "min": 5,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#dfe9bd",
    [
     "#8fbf6a",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "lattuga": 100,
    "olio": 8,
    "aceto": 4,
    "sale": 1
   },
   "passi": [
    "Lava e asciuga bene la lattuga, poi spezzala con le mani.",
    "Condisci all'ultimo con olio, aceto e sale."
   ]
  },
  {
   "id": "cmista",
   "nome": "Insalata con carote",
   "min": 10,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#dfe9bd",
    [
     "#8fbf6a",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "lattuga": 80,
    "carote": 60,
    "olio": 8,
    "aceto": 4,
    "sale": 1
   },
   "passi": [
    "Lava e asciuga la lattuga, spezzala e metti le carote grattugiate sopra.",
    "Condisci all'ultimo con olio, aceto e sale."
   ]
  },
  {
   "id": "cfinocchi",
   "nome": "Insalata di finocchi e arancia",
   "min": 10,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#eef0d6",
    [
     "#f4f6e6",
     "#f59a23"
    ]
   ],
   "ing": {
    "finocchi": 150,
    "arancia": 80,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Affetta i finocchi sottili e taglia l'arancia a spicchi, senza la pellicina bianca.",
    "Unisci tutto, condisci con olio e sale e lascia riposare 5 minuti."
   ]
  },
  {
   "id": "cfinocchigrat",
   "nome": "Finocchi gratinati",
   "min": 35,
   "stile": [],
   "box": 0,
   "img": [
    "tondo",
    "#eccb86",
    [
     "#f4f6e6",
     "#d9a34a"
    ]
   ],
   "ing": {
    "finocchi": 200,
    "pangrattato": 15,
    "parmigiano": 10,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Taglia i finocchi a spicchi e lessali 8 minuti in acqua salata.",
    "Mettili in teglia con olio, pangrattato e parmigiano.",
    "Inforna a 200 gradi per 20 minuti, finché sono dorati."
   ]
  },
  {
   "id": "ccaroteforno",
   "nome": "Carote al forno",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#ef7f2d",
    [
     "#5c8a3e",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "carote": 180,
    "olio": 8,
    "timo": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le carote a bastoncini e condiscile in teglia con olio, timo e sale.",
    "Inforna a 200 gradi per 25 minuti, girandole a metà cottura."
   ]
  },
  {
   "id": "ccarotelimone",
   "nome": "Carote grattugiate al limone",
   "min": 10,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#ef7f2d",
    [
     "#f7e04b",
     "#ef7f2d"
    ]
   ],
   "ing": {
    "carote": 130,
    "limone": 15,
    "olio": 8,
    "prezzemolo": 1,
    "sale": 1
   },
   "passi": [
    "Grattugia le carote a fori grandi.",
    "Condisci con succo di limone, olio, prezzemolo e sale."
   ]
  },
  {
   "id": "cbroccoli",
   "nome": "Broccoli al limone",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#cfe0a8",
    [
     "#5c8a3e",
     "#f7e04b"
    ]
   ],
   "ing": {
    "broccoli": 180,
    "limone": 15,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Dividi i broccoli a cimette e lessali 6 minuti in acqua salata: devono restare sodi.",
    "Scolali e condiscili con olio e limone."
   ]
  },
  {
   "id": "cbroccolipad",
   "nome": "Broccoli aglio e peperoncino",
   "min": 20,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#cfe0a8",
    [
     "#5c8a3e",
     "#e0452e"
    ]
   ],
   "ing": {
    "broccoli": 180,
    "olio": 8,
    "aglio": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Dividi i broccoli a cimette e lessali 5 minuti in acqua salata.",
    "Scalda l'olio con aglio e peperoncino, unisci i broccoli e saltali 5 minuti."
   ]
  },
  {
   "id": "ccavolfiore",
   "nome": "Cavolfiore al forno",
   "min": 35,
   "stile": [],
   "box": 0,
   "img": [
    "tondo",
    "#ecd2a0",
    [
     "#fff1cf",
     "#d9a34a"
    ]
   ],
   "ing": {
    "cavolfiore": 200,
    "olio": 10,
    "paprika": 1,
    "sale": 1
   },
   "passi": [
    "Dividi il cavolfiore a cimette piccole e condiscilo in teglia con olio, paprika e sale.",
    "Inforna a 210 gradi per 28 minuti, girandolo una volta."
   ]
  },
  {
   "id": "cspinaci",
   "nome": "Spinaci saltati",
   "min": 10,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#a9c78a",
    [
     "#2f6b34",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "spinaci": 180,
    "olio": 8,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Scalda l'olio con l'aglio e unisci gli spinaci ancora surgelati con un dito d'acqua.",
    "Copri per 5 minuti, poi alza il fuoco e fai asciugare. Sala."
   ]
  },
  {
   "id": "cbietole",
   "nome": "Bietole aglio e olio",
   "min": 20,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#a9c78a",
    [
     "#2f6b34",
     "#f4f6e6"
    ]
   ],
   "ing": {
    "bietole": 200,
    "olio": 8,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Lava le bietole, taglia le coste a pezzi e lessa tutto 8 minuti.",
    "Scolale, strizzale e saltale 4 minuti con olio e aglio."
   ]
  },
  {
   "id": "ccime",
   "nome": "Cime di rapa ripassate",
   "min": 20,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#a9c78a",
    [
     "#2f6b34",
     "#e0452e"
    ]
   ],
   "ing": {
    "cime": 200,
    "olio": 8,
    "aglio": 1,
    "peperoncino": 1,
    "sale": 1
   },
   "passi": [
    "Pulisci le cime di rapa e lessale 5 minuti in acqua salata.",
    "Scolale e ripassale 6 minuti in padella con olio, aglio e peperoncino."
   ]
  },
  {
   "id": "ccavolonero",
   "nome": "Cavolo nero in padella",
   "min": 25,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#8fae78",
    [
     "#234f2b",
     "#2f6b34"
    ]
   ],
   "ing": {
    "cavolonero": 150,
    "olio": 8,
    "aglio": 1,
    "sale": 1
   },
   "passi": [
    "Togli la costa centrale alle foglie, tagliale a strisce e lessale 8 minuti.",
    "Scolale e saltale 6 minuti con olio e aglio."
   ]
  },
  {
   "id": "cverza",
   "nome": "Verza stufata",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#cfe0a8",
    [
     "#8fbf6a",
     "#e6c9a0"
    ]
   ],
   "ing": {
    "verza": 180,
    "cipolla": 30,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Affetta la cipolla e falla appassire nell'olio per 5 minuti.",
    "Unisci la verza a strisce e mezzo bicchiere d'acqua, sala e cuoci coperto 20 minuti."
   ]
  },
  {
   "id": "czucca",
   "nome": "Zucca al forno con rosmarino",
   "min": 35,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#ef8b2c",
    [
     "#5c8a3e",
     "#ef8b2c"
    ]
   ],
   "ing": {
    "zucca": 200,
    "olio": 8,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Taglia la zucca a fette di un centimetro e condiscila in teglia con olio, rosmarino e sale.",
    "Inforna a 200 gradi per 28 minuti."
   ]
  },
  {
   "id": "cradicchio",
   "nome": "Radicchio in padella",
   "min": 12,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#d9b3c0",
    [
     "#7c1f3d",
     "#a43a5c"
    ]
   ],
   "ing": {
    "radicchio": 150,
    "olio": 8,
    "aceto": 4,
    "sale": 1
   },
   "passi": [
    "Taglia il radicchio a spicchi e rosolalo nell'olio 4 minuti per lato.",
    "Sfuma con l'aceto, sala e servi."
   ]
  },
  {
   "id": "cfunghi",
   "nome": "Funghi trifolati",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#b98a62",
    [
     "#5c8a3e",
     "#8a6242"
    ]
   ],
   "ing": {
    "funghi": 180,
    "olio": 8,
    "aglio": 1,
    "prezzemolo": 1,
    "sale": 1
   },
   "passi": [
    "Affetta i funghi e saltali a fuoco vivo con olio e aglio per 10 minuti, finché l'acqua è evaporata.",
    "Sala e completa con il prezzemolo."
   ]
  },
  {
   "id": "cpiselli",
   "nome": "Piselli e cipolla",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "riso",
    "#8fbf6a",
    [
     "#e6c9a0",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "piselli": 130,
    "cipolla": 30,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Affetta la cipolla e falla appassire nell'olio per 4 minuti.",
    "Unisci i piselli surgelati e mezzo bicchiere d'acqua, sala e cuoci 10 minuti."
   ]
  },
  {
   "id": "cpatate",
   "nome": "Patate al forno",
   "min": 45,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#f0cf6a",
    [
     "#5c8a3e",
     "#d9a34a"
    ]
   ],
   "ing": {
    "patate": 200,
    "olio": 10,
    "rosmarino": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le patate a cubetti, sciacquale e asciugale bene.",
    "Condiscile in teglia con olio, rosmarino e sale e inforna a 200 gradi per 40 minuti, girandole a metà cottura."
   ],
   "amido": 1
  },
  {
   "id": "cuccelletto",
   "nome": "Cannellini all'uccelletto",
   "min": 20,
   "stile": [],
   "box": 0,
   "img": [
    "zuppa",
    "#d2492e",
    [
     "#f6ebcb",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "cannellini": 120,
    "passata": 80,
    "olio": 8,
    "aglio": 1,
    "salvia": 1,
    "sale": 1
   },
   "passi": [
    "Scalda l'olio con aglio e salvia, versa la passata e cuoci 5 minuti.",
    "Unisci i cannellini sgocciolati, sala e cuoci altri 10 minuti."
   ],
   "amido": 1
  },
  {
   "id": "crucola",
   "nome": "Rucola e pomodorini",
   "min": 5,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#dfe9bd",
    [
     "#e0452e",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "rucola": 40,
    "pomodorini": 100,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Lava la rucola e taglia i pomodorini a metà.",
    "Condisci all'ultimo con olio e sale."
   ]
  },
  {
   "id": "ccarciofi",
   "nome": "Carciofi in padella",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#c9d3a0",
    [
     "#8a9a5b",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "carciofi": 130,
    "limone": 10,
    "olio": 8,
    "aglio": 1,
    "prezzemolo": 1,
    "sale": 1
   },
   "passi": [
    "Togli ai carciofi le foglie dure e le punte, tagliali a spicchi e tienili in acqua e limone.",
    "Rosolali 3 minuti con olio e aglio, unisci mezzo bicchiere d'acqua e cuoci coperto 18 minuti.",
    "Sala e completa con il prezzemolo."
   ]
  },
  {
   "id": "casparagi",
   "nome": "Asparagi al limone",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#8fbf6a",
    [
     "#f7e04b",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "asparagi": 180,
    "limone": 15,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Togli la parte dura agli asparagi e lessali 8 minuti in acqua salata.",
    "Scolali e condiscili con olio e limone."
   ]
  },
  {
   "id": "cpomodori",
   "nome": "Insalata di pomodori",
   "min": 8,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#f4c9b8",
    [
     "#e0452e",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "pomodori": 200,
    "olio": 8,
    "basilico": 1,
    "origano": 1,
    "sale": 1
   },
   "passi": [
    "Taglia i pomodori a spicchi e salali.",
    "Condisci con olio, basilico e origano."
   ]
  },
  {
   "id": "ccetrioli",
   "nome": "Cetrioli e pomodori",
   "min": 10,
   "stile": [],
   "box": 0,
   "img": [
    "insalata",
    "#dfe9bd",
    [
     "#e0452e",
     "#9fcf8a"
    ]
   ],
   "ing": {
    "cetrioli": 100,
    "pomodori": 120,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Taglia i cetrioli a rondelle e i pomodori a spicchi.",
    "Condisci con olio e sale."
   ]
  },
  {
   "id": "czucchine",
   "nome": "Zucchine in padella con menta",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#8fbf6a",
    [
     "#5c8a3e",
     "#fff1cf"
    ]
   ],
   "ing": {
    "zucchine": 200,
    "olio": 8,
    "aglio": 1,
    "menta": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le zucchine a rondelle e saltale con olio e aglio 10 minuti a fuoco vivo.",
    "Sala e completa con la menta."
   ]
  },
  {
   "id": "cmelanzane",
   "nome": "Melanzane al funghetto",
   "min": 25,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#6b4a5e",
    [
     "#e0452e",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "melanzane": 180,
    "pomodorini": 60,
    "olio": 10,
    "aglio": 1,
    "basilico": 1,
    "sale": 1
   },
   "passi": [
    "Taglia le melanzane a cubetti e rosolale nell'olio con l'aglio per 12 minuti.",
    "Unisci i pomodorini a metà, sala e cuoci altri 8 minuti. Completa con il basilico."
   ]
  },
  {
   "id": "cpeperoni",
   "nome": "Peperoni in padella",
   "min": 30,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#e33d2b",
    [
     "#f2c02c",
     "#e33d2b"
    ]
   ],
   "ing": {
    "peperoni": 200,
    "olio": 8,
    "aglio": 1,
    "capperi": 2,
    "sale": 1
   },
   "passi": [
    "Taglia i peperoni a strisce e rosolali 5 minuti con olio e aglio.",
    "Copri e cuoci 18 minuti a fuoco basso, poi unisci i capperi e sala."
   ]
  },
  {
   "id": "cfagiolini",
   "nome": "Fagiolini al limone",
   "min": 15,
   "stile": [],
   "box": 0,
   "img": [
    "corta",
    "#6fa04a",
    [
     "#f7e04b",
     "#5c8a3e"
    ]
   ],
   "ing": {
    "fagiolini": 180,
    "limone": 15,
    "olio": 8,
    "sale": 1
   },
   "passi": [
    "Spunta i fagiolini e lessali 10 minuti in acqua salata.",
    "Scolali e condiscili tiepidi con olio e limone."
   ]
  }
 ]
};
