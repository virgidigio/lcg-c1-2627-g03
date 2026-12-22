import { crea_freccia } from "../home.js";

const PAGINE = [
    "tavola1_testo.png",
    "tavola1.png",
    "tavola2_testo.png",
    "tavola2.png",
    "tavola3_testo.png",
    "tavola3.png"
];

const BORDO = 256;

let immagini;
let pagine;
let numero_pagina;
let tasto_gioca;
let testo_gioca;
let freccia_avanti;

function preload(s) {
    immagini = [];
    for (let i = 0; i < PAGINE.length; i++) {
        immagini.push(PP.assets.image.load(s, "assets/images/" + PAGINE[i]));
    }
}

function create(s) {
    PP.shapes.rectangle_add(s, 640, 360, 1280, 720, "0xFFFFFF", 1);

    pagine = [];
    for (let i = 0; i < PAGINE.length; i++) {
        let pagina = PP.assets.image.add(s, immagini[i], 640, 360, 0.5, 0.5);
        let larghezza = pagina.geometry.display_width - 2 * BORDO;
        let altezza = pagina.geometry.display_height - 2 * BORDO;
        let scala = 1280 / larghezza;
        pagina.visibility.hidden = true;
        pagine.push(pagina);
    }

    crea_freccia(s, 100, 685, "← Indietro", indietro);
   freccia_avanti = crea_freccia(s, 1180, 685, "Avanti →", avanti);

    tasto_gioca = PP.shapes.rectangle_add(s, 1100, 640, 280, 120, "0x192E29", 1);

testo_gioca = PP.shapes.text_styled_add(s, 1100, 640,
    "Aiuta l'angelo a\nsalvare l'ambiente!",
    20, "Arial", "bold", "0xF6F0DE", null, 0.5, 0.5);

PP.interactive.mouse.add(tasto_gioca, "pointerdown", avanti);

    numero_pagina = 0;
    mostra_pagina();
}

function mostra_pagina() {
    for (let i = 0; i < pagine.length; i++) {
        pagine[i].visibility.hidden = true;
    }

    pagine[numero_pagina].visibility.hidden = false;

    if (numero_pagina === pagine.length - 1) {

        freccia_avanti[0].visibility.hidden = true;
        freccia_avanti[1].visibility.hidden = true;

        tasto_gioca.visibility.hidden = false;
        testo_gioca.visibility.hidden = false;

    } else {

        freccia_avanti[0].visibility.hidden = false;
        freccia_avanti[1].visibility.hidden = false;

        tasto_gioca.visibility.hidden = true;
        testo_gioca.visibility.hidden = true;
    }
    }

    pagine[numero_pagina].visibility.hidden = false;

    if (numero_pagina === pagine.length - 1) {
        tasto_gioca.visibility.hidden = false;
        testo_gioca.visibility.hidden = false;
    } else {
        tasto_gioca.visibility.hidden = true;
        testo_gioca.visibility.hidden = true;
    }
}


function avanti(s) {
    if (numero_pagina < pagine.length - 1) {
        numero_pagina++;
        mostra_pagina();
    } else {
        PP.scenes.start("overground");
    }
}

function indietro(s) {
    if (numero_pagina > 0) {
        numero_pagina--;
        mostra_pagina();
    } else {
        PP.scenes.start("copertina");
    }
}

function update(s) {
   if (numero_pagina < pagine.length - 1 &&
        PP.interactive.kb.is_key_just_down(s, PP.key_codes.RIGHT)) {

        avanti(s);

    } else if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.LEFT)) {

        indietro(s);
    }
}

function destroy(s) {

}

PP.scenes.add("storia", preload, create, update, destroy);
