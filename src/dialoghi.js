import { ha_preso, consegna } from "./oggetti.js";

const RANA = {
    chiave: "rana",
    ritratto: "hopper_dialogo.png",
    serve: ["pezzo 1"],
    senza_pezzo: [
        ["Hopper", "Bro, senza prove Ã¨ solo hate. Torna quando hai qualcosa da farmi vedere."]
    ],
    con_pezzo: [
        ["Hopper", "Ehi bro! Sono in direttaâ€¦ Ragazzi, câ€™Ã¨ IL VIANDANTE! OMG."],
        ["Hopper", "Lâ€™elisir Ã¨ il trend del momento. Se lo trovo io, follower infiniti."],
        ["consegna", "pezzo 1"],
        ["Viandante", "Questa Ã¨ lâ€™ampolla. O quello che ne resta."],
        ["Hopper", "â€¦Aspetta. Ãˆ vera? CioÃ¨, rotta rotta?"]
    ],
    scelte: [
        "SÃ¬. Stai consumando lo stagno per un trend che non esiste.",
        "Fai un video col pezzo, diventerÃ  virale.",
        "Dai, magari ce nâ€™Ã¨ unâ€™altra."
    ],
    giusta: 0,
    convinto: [
        ["Hopper", "â€¦Ok. Chiudo la live. Butto via tutta â€˜sta roba, lo stagno ne ha giÃ  abbastanza."]
    ],
    non_convinto: [
        ["Hopper", "Seee, sarÃ  un fake. Vado, il trend scade!"]
    ],
    di_nuovo: [
        ["Hopper", "Bro, giÃ  detto. Non mi distrarre, ho le notifiche."]
    ],
    finito: [
        ["Hopper", "La live Ã¨ finita, bro."]
    ]
};

const GUFO = {
    chiave: "gufo",
    ritratto: "",
    serve: ["pezzo 2"],
    senza_pezzo: [
        ["Gufo", "(testo provvisorio) Non ho tempo. Torna quando hai una prova."]
    ],
    con_pezzo: [
        ["Gufo", "(testo provvisorio) Ancora tu? Sto studiando la formula dell'elisir."],
        ["consegna", "pezzo 2"],
        ["Viandante", "Guarda questo pezzo. L'ampolla si Ã¨ rotta."],
        ["Gufo", "(testo provvisorio) Impossibileâ€¦ fammi vedere."]
    ],
    scelte: [
        "(provvisoria) Ãˆ rotta davvero: il bosco non va distrutto per niente.",
        "(provvisoria) Continua pure a cercare.",
        "(provvisoria) Forse la trovi tu."
    ],
    giusta: 0,
    convinto: [
        ["Gufo", "(testo provvisorio) Allora smetto. Il bosco ha giÃ  sofferto abbastanza."]
    ],
    non_convinto: [
        ["Gufo", "(testo provvisorio) Lo sapevo. Torno ai miei studi."]
    ],
    di_nuovo: [
        ["Gufo", "(testo provvisorio) Ti ho giÃ  ascoltato. Lasciami lavorare."]
    ],
    finito: [
        ["Gufo", "(testo provvisorio) Grazie, viandante."]
    ]
};

const TALPA = {
    chiave: "talpa",
    ritratto: "",
    serve: ["pezzo 3"],
    senza_pezzo: [
        ["Talpa", "(testo provvisorio) Devo scavare ancora. Non disturbarmi."]
    ],
    con_pezzo: [
        ["Talpa", "(testo provvisorio) Chi c'Ã¨? Sto scavando sotto le rovine."],
        ["consegna", "pezzo 3"],
        ["Viandante", "Ho trovato questo. Ãˆ un pezzo dell'ampolla."],
        ["Talpa", "(testo provvisorio) Un pezzo? Allora Ã¨ rotta?"]
    ],
    scelte: [
        "(provvisoria) SÃ¬, Ã¨ rotta. Smetti di scavare.",
        "(provvisoria) Scava ancora, magari trovi il resto.",
        "(provvisoria) Non lo so."
    ],
    giusta: 0,
    convinto: [
        ["Talpa", "(testo provvisorio) Va bene. Lascio stare le rovine."]
    ],
    non_convinto: [
        ["Talpa", "(testo provvisorio) Allora continuo a scavare!"]
    ],
    di_nuovo: [
        ["Talpa", "(testo provvisorio) Ho da fare, scusa."]
    ],
    finito: [
        ["Talpa", "(testo provvisorio) Grazie, viandante."]
    ]
};

const TARMA = {
    chiave: "tarma",
    ritratto: "",
    serve: ["pezzo 4", "pomodoro"],
    senza_pezzo: [
        ["Tarma", "(testo provvisorio) Senza prove non ti ascolto. E ho anche fame."]
    ],
    con_pezzo: [
        ["Tarma", "(testo provvisorio) Che vuoi? Sto controllando la lista."],
        ["consegna", "pezzo 4"],
        ["Viandante", "Questo Ã¨ l'ultimo pezzo dell'ampolla."],
        ["consegna", "pomodoro"],
        ["Viandante", "E questo Ã¨ per te, dall'orto."],
        ["Tarma", "(testo provvisorio) Un pomodoroâ€¦ e l'ampolla Ã¨ rotta davvero?"]
    ],
    scelte: [
        "(provvisoria) SÃ¬. Smetti di bruciare tutto per cercarla.",
        "(provvisoria) Cercala ancora tra le fiamme.",
        "(provvisoria) Chiedi agli altri."
    ],
    giusta: 0,
    convinto: [
        ["Tarma", "(testo provvisorio) Allora spengo le fiamme."]
    ],
    non_convinto: [
        ["Tarma", "(testo provvisorio) Non ci credo. Continuo."]
    ],
    di_nuovo: [
        ["Tarma", "(testo provvisorio) Ho giÃ  deciso."]
    ],
    finito: [
        ["Tarma", "(testo provvisorio) Grazie, viandante."]
    ]
};

const DISTANZA_X = 220;
const DISTANZA_Y = 110;

let img_viandante;
let img_rana;
let animali;
let aperto;
let animale_attivo;
let battute;
let indice;
let in_scelta;

let sfondo_scuro;
let ritratto_viandante;
let pannello;
let testo_nome;
let testo_battuta;
let testo_tasti;

export function carica_dialoghi(s) {
    img_viandante = PP.assets.image.load(s, "assets/images/viandante_dialogo.png");
    img_rana = PP.assets.image.load(s, "assets/images/" + RANA.ritratto);
}

export function crea_dialoghi(s, lista_animali) {
    animali = lista_animali;
    aperto = false;
    in_scelta = false;

    animali[0].testi = RANA;
    animali[1].testi = GUFO;
    animali[2].testi = TALPA;
    animali[3].testi = TARMA;

    for (let i = 0; i < animali.length; i++) {
        let a = animali[i];
        a.stato = "nuovo";
        a.invito = PP.shapes.text_styled_add(s, a.geometry.x, a.geometry.y - a.geometry.display_height - 10,
            " [E] Parla ", 20, "Arial", "bold", "0x192E29", "0xC6D6A5", 0.5, 1);
        a.invito.visibility.hidden = true;
        a.ritratto = null;
    }

    sfondo_scuro = PP.shapes.rectangle_add(s, 640, 360, 1280, 720, "0x000000", 0.35);
    sfondo_scuro.ph_obj.setScrollFactor(0);

    ritratto_viandante = PP.assets.image.add(s, img_viandante, 0, 0, 0, 0);
    ritratto_viandante.ph_obj.setScrollFactor(0);

    let ritratto_rana = PP.assets.image.add(s, img_rana, 0, 0, 0, 0);
    let scala = 1280 / ritratto_rana.geometry.display_width;
    ritratto_rana.geometry.scale_x = scala;
    ritratto_rana.geometry.scale_y = scala;
    ritratto_rana.ph_obj.setScrollFactor(0);
    animali[0].ritratto = ritratto_rana;

    pannello = PP.shapes.rectangle_add(s, 640, 590, 600, 230, "0xF6F0DE", 0.95);
    PP.shapes.set_stroke(pannello, 3, "0x192E29", 1);
    pannello.ph_obj.setScrollFactor(0);

    testo_nome = PP.shapes.text_styled_add(s, 360, 490, "", 24, "Arial", "bold", "0x192E29", null, 0, 0);
    testo_nome.ph_obj.setScrollFactor(0);

    testo_battuta = PP.shapes.text_styled_add(s, 360, 528, "", 21, "Arial", "normal", "0x192E29", null, 0, 0);
    testo_battuta.ph_obj.setWordWrapWidth(560);
    testo_battuta.ph_obj.setScrollFactor(0);

    testo_tasti = PP.shapes.text_styled_add(s, 920, 690, "", 16, "Arial", "normal", "0x6B6B6B", null, 1, 1);
    testo_tasti.ph_obj.setScrollFactor(0);

    nascondi_finestra();
}

export function dialogo_aperto() {
    return aperto;
}

export function aggiorna_dialoghi(s, angelo) {
    if (aperto) {
        usa_tasti(s);
        return;
    }

    for (let i = 0; i < animali.length; i++) {
        let a = animali[i];
        let dx = Math.abs(angelo.geometry.x - a.geometry.x);
        let dy = Math.abs(angelo.geometry.y + 90 - a.geometry.y);
        let vicino = dx < DISTANZA_X && dy < DISTANZA_Y;

        a.invito.visibility.hidden = !vicino;

        if (vicino && PP.interactive.kb.is_key_just_down(s, PP.key_codes.E)) {
            apri(a);
            return;
        }
    }
}

function ha_tutto(lista) {
    for (let i = 0; i < lista.length; i++) {
        if (!ha_preso(lista[i])) {
            return false;
        }
    }
    return true;
}

function apri(a) {
    animale_attivo = a;
    a.invito.visibility.hidden = true;

    if (a.stato === "convinto") {
        battute = a.testi.finito;
    } else if (a.stato === "rifiutato") {
        battute = a.testi.di_nuovo;
    } else if (ha_tutto(a.testi.serve)) {
        battute = a.testi.con_pezzo;
    } else {
        battute = a.testi.senza_pezzo;
    }

    indice = 0;
    in_scelta = false;
    aperto = true;
    mostra_finestra();
    scrivi_battuta();
}

function scrivi_battuta() {
    let battuta = battute[indice];

    if (battuta[0] === "consegna") {
        PP.shapes.text_change(testo_nome, "Viandante");
        if (battuta[1] === "pomodoro") {
            PP.shapes.text_change(testo_battuta, "Premi E per consegnare il pomodoro.");
        } else {
            PP.shapes.text_change(testo_battuta, "Premi E per consegnare il pezzo d'ampolla.");
        }
        PP.shapes.text_change(testo_tasti, "E  consegna     Esc  esci");
    } else {
        PP.shapes.text_change(testo_nome, battuta[0]);
        PP.shapes.text_change(testo_battuta, battuta[1]);
        PP.shapes.text_change(testo_tasti, "Spazio  continua     Esc  esci");
    }
}

function mostra_scelte() {
    in_scelta = true;
    let scelte = animale_attivo.testi.scelte;
    PP.shapes.text_change(testo_nome, "Viandante");
    PP.shapes.text_change(testo_battuta,
        "1)  " + scelte[0] + "\n2)  " + scelte[1] + "\n3)  " + scelte[2]);
    PP.shapes.text_change(testo_tasti, "1  2  3  scegli     Esc  esci");
}

function scegli(numero) {
    in_scelta = false;

    if (numero === animale_attivo.testi.giusta) {
        animale_attivo.stato = "convinto";
        battute = animale_attivo.testi.convinto;
    } else {
        animale_attivo.stato = "rifiutato";
        battute = animale_attivo.testi.non_convinto;
    }
    PP.game_state.set_variable(animale_attivo.testi.chiave, animale_attivo.stato);

    indice = 0;
    scrivi_battuta();
}

function avanti() {
    if (indice < battute.length - 1) {
        indice = indice + 1;
        scrivi_battuta();
    } else if (battute === animale_attivo.testi.con_pezzo) {
        mostra_scelte();
    } else {
        chiudi();
    }
}

function usa_tasti(s) {
    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.ESC)) {
        chiudi();
        return;
    }

    if (in_scelta) {
        if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.ONE)) {
            scegli(0);
        } else if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.TWO)) {
            scegli(1);
        } else if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.THREE)) {
            scegli(2);
        }
        return;
    }

    if (battute[indice][0] === "consegna") {
        if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.E)) {
            consegna(battute[indice][1]);
            avanti();
        }
        return;
    }

    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.SPACE)
        || PP.interactive.kb.is_key_just_down(s, PP.key_codes.ENTER)) {
        avanti();
    }
}

function chiudi() {
    aperto = false;
    in_scelta = false;
    nascondi_finestra();
}

function mostra_finestra() {
    sfondo_scuro.visibility.hidden = false;
    ritratto_viandante.visibility.hidden = false;
    if (animale_attivo.ritratto !== null) {
        animale_attivo.ritratto.visibility.hidden = false;
    }
    pannello.visibility.hidden = false;
    testo_nome.visibility.hidden = false;
    testo_battuta.visibility.hidden = false;
    testo_tasti.visibility.hidden = false;
}

function nascondi_finestra() {
    sfondo_scuro.visibility.hidden = true;
    ritratto_viandante.visibility.hidden = true;
    for (let i = 0; i < animali.length; i++) {
        if (animali[i].ritratto !== null) {
            animali[i].ritratto.visibility.hidden = true;
        }
        
    }
    pannello.visibility.hidden = true;
    testo_nome.visibility.hidden = true;
    testo_battuta.visibility.hidden = true;
    testo_tasti.visibility.hidden = true;
}
