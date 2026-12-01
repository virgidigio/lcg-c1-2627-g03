const PAGINE = [
    "storia 1.png",
    "storia 1.2.png",
    "storia 2.png",
    "storia 2.2.png",
    "storia 3.png",
    "storia 3.3.png"
];

let immagini;
let pagine;
let numero_pagina;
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
        let scala = 1280 / pagina.geometry.display_width;
        if (pagina.geometry.display_height * scala > 720) {
            scala = 720 / pagina.geometry.display_height;
        }
        pagina.geometry.scale_x = scala;
        pagina.geometry.scale_y = scala;
        pagina.visibility.hidden = true;
        pagine.push(pagina);
    }

    testo_aiuto = PP.shapes.text_styled_add(s, 640, 705,
        "â†  indietro        â†’  oppure  Spazio  avanti        Esc  menu",
        18, "Arial", "normal", "0x555555", null, 0.5, 1);

    tasto_gioca = PP.shapes.rectangle_add(s, 640, 675, 760, 56, "0x192E29", 1);
    testo_gioca = PP.shapes.text_styled_add(s, 640, 675,
        "RiuscirÃ  l'angelo a recuperare i pezzi e salvare l'ambiente?   â–¸",
        22, "Arial", "bold", "0xF6F0DE", null, 0.5, 0.5);
    PP.interactive.mouse.add(tasto_gioca, "pointerdown", vai_al_gioco);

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
        testo_aiuto.visibility.hidden = true;
    } else {
        tasto_gioca.visibility.hidden = true;
        testo_gioca.visibility.hidden = true;
        testo_aiuto.visibility.hidden = false;
    }
}

function vai_al_gioco(s) {
    PP.scenes.start("overground");
}

function update(s) {
    let avanti = PP.interactive.kb.is_key_just_down(s, PP.key_codes.RIGHT)
        || PP.interactive.kb.is_key_just_down(s, PP.key_codes.SPACE)
        || PP.interactive.kb.is_key_just_down(s, PP.key_codes.ENTER);

    if (avanti) {
        if (numero_pagina < pagine.length - 1) {
            numero_pagina = numero_pagina + 1;
            mostra_pagina();
        } else {
            vai_al_gioco(s);
        }
    }

    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.LEFT)) {
        if (numero_pagina > 0) {
            numero_pagina = numero_pagina - 1;
            mostra_pagina();
        }
    }

    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.ESC)) {
        PP.scenes.start("copertina");
    }
}

function destroy(s) {

}

PP.scenes.add("storia", preload, create, update, destroy);
