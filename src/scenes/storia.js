import { crea_tasto_home } from "../home.js";

const PAGINE = [
    "storia 1.png",
    "storia 1.2.png",
    "storia 2.png",
    "storia 2.2.png",
    "storia 3.png",
    "storia 3.3.png"
];

const BORDO = 256;

let immagini;
let pagine;
let numero_pagina;
let box_aiuto;
let testo_aiuto;
let tasto_gioca;
let testo_gioca;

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
        if (altezza * scala > 720) {
            scala = 720 / altezza;
        }
        pagina.geometry.scale_x = scala;
        pagina.geometry.scale_y = scala;
        pagina.visibility.hidden = true;
        pagine.push(pagina);
    }

    box_aiuto = PP.shapes.rectangle_add(s, 640, 690, 330, 36, "0x192E29", 0.8);
    testo_aiuto = PP.shapes.text_styled_add(s, 640, 690, "Spazio  avanti        Esc  esci",
        18, "Arial", "bold", "0xF6F0DE", null, 0.5, 0.5);

    tasto_gioca = PP.shapes.rectangle_add(s, 1000, 660, 520, 80, "0x192E29", 0.9);
    PP.shapes.set_stroke(tasto_gioca, 2, "0xF6F0DE", 0.8);
    testo_gioca = PP.shapes.text_styled_add(s, 1000, 660,
        "Riuscirà  l'angelo a recuperare i pezzi, riuscirà a salvare l'ambiente?   GIOCA",
        20, "Arial", "bold", "0xF6F0DE", null, 0.5, 0.5);
    PP.interactive.mouse.add(tasto_gioca, "pointerdown", vai_al_gioco);

    crea_tasto_home(s);

    numero_pagina = 0;
    mostra_pagina();
}

function mostra_pagina() {
    for (let i = 0; i < pagine.length; i++) {
        pagine[i].visibility.hidden = true;
    }
    pagine[numero_pagina].visibility.hidden = false;

    if (numero_pagina === pagine.length - 1) {
        tasto_gioca.visibility.hidden = false;
        testo_gioca.visibility.hidden = false;
        box_aiuto.visibility.hidden = true;
        testo_aiuto.visibility.hidden = true;
    } else {
        tasto_gioca.visibility.hidden = true;
        testo_gioca.visibility.hidden = true;
        box_aiuto.visibility.hidden = false;
        testo_aiuto.visibility.hidden = false;
    }
}

function vai_al_gioco(s) {
    PP.scenes.start("overground");
}

function update(s) {
    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.SPACE)) {
        if (numero_pagina < pagine.length - 1) {
            numero_pagina = numero_pagina + 1;
            mostra_pagina();
        } else {
            vai_al_gioco(s);
        }
    }

    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.ESC)) {
        PP.scenes.start("copertina");
    }
}

function destroy(s) {

}

PP.scenes.add("storia", preload, create, update, destroy);
