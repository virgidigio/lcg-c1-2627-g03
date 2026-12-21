import { ha_preso, consegna } from "./oggetti.js";

const RANA = {
    chiave: "rana",
    ritratto: "dialogo_rana.png",
    serve: ["pezzo 1"],
    senza_pezzo: [
        ["Hopper", "Bro, senza prove è solo hate. Torna quando hai qualcosa da farmi vedere."]
    ],
    con_pezzo: [
        ["Hopper", "Ei bro! Sono in diretta… Ragazzi, c’è IL VIANDANTE! OMG."],
        ["Hopper", "L’elisir è il trend del momento. Se lo trovo io, follower infiniti."],
        ["consegna", "pezzo 1"],
        ["Viandante", "Questa è l’ampolla. O quello che ne resta."],
        ["Hopper", "…Aspetta. È vera? Cioè, rotta rotta?"]
    ],
    scelte: [
        "Sì. Stai consumando lo stagno per un trend che non esiste.",
        "Fai un video col pezzo, diventerà virale.",
        "Dai, magari ce n’è un’altra."
    ],
    giusta: 0,
    convinto: [
        ["Hopper", "…Ok. Chiudo la live. Butto via tutta ‘sta roba, lo stagno ne ha già abbastanza."]
    ],
    non_convinto: [
        ["Hopper", "Seee, sarà un fake. Vado, il trend scade!"]
    ],
    di_nuovo: [
        ["Hopper", "Bro, già detto. Non mi distrarre, ho le notifiche."]
    ],
    finito: [
        ["Hopper", "La live è finita, bro."]
    ]
};

const GUFO = {
    chiave: "gufo",
    ritratto: "dialogo_gufo.png",
    serve: ["pezzo 2"],
    senza_pezzo: [
        ["Dr. Owlbert", "Un’affermazione senza prove è scientificamente irrilevante. Fuori."]
    ],
    con_pezzo: [
        ["Dr. Owlbert", "Silenzio! Esperimento in corso. Ho ancora diciassette minuti."],
        ["Viandante", "L’ampolla si è rotta. Io c’ero."],
        ["consegna", "pezzo 2"],
        ["Dr. Owlbert", "Una testimonianza non è una prova. Senza dati, la tua affermazione è scientificamente irrilevante."],
        ["Viandante", "E questo laboratorio?"],
        ["Dr. Owlbert", "Necessario. Il legno di quest’albero alimenta le mie macchine. Il progresso ha un costo, giovane."]
    ],
    scelte: [
        "I dati sono fuori dalla finestra: l’albero su cui vivi sta morendo.",
        "Può provare a ricostruirla.",
        "Allora studi il pezzo, magari scopre qualcosa."
    ],
    giusta: 0,
    convinto: [
        ["Dr. Owlbert", "…Hm. L’albero perde foglie da quando sono iniziati gli esperimenti. Correlazione…"],
        ["Dr. Owlbert", "Un buon scienziato accetta i risultati. Spengo le macchine."]
    ],
    non_convinto: [
        ["Dr. Owlbert", "Sciocchezze. Fuori dal mio laboratorio."]
    ],
    di_nuovo: [
        ["Dr. Owlbert", "Ancora tu? Mi hai fatto perdere quattro minuti."]
    ],
    finito: [
        ["Dr. Owlbert", "Un buon scienziato accetta i risultati. Spengo le macchine."]
    ]
};

const TALPA = {
    chiave: "talpa",
    ritratto: "dialogo_talpa.png",
    serve: ["pezzo 3"],
    senza_pezzo: [
        ["Molly", "Sì, sì, smetto subito… appena finisco questa galleria. E quella dopo."]
    ],
    con_pezzo: [
        ["Molly", "Sì, sì, smetto subito… appena finisco questa galleria. E quella dopo."],
        ["Viandante", "Cosa c’è in tutte queste scatole?"],
        ["Molly", "Boh. Roba. Magari un giorno serve."],
        ["Viandante", "Stai scavando per un’ampolla che non esiste più."],
        ["Molly", "Lo so, lo so. Ma se smetto, poi che faccio? Facciamo così: dammi qualcosa in cambio e ci penso."]
    ],
    scelte: [
        "Tieni. Non ti serve un’altra scatola. Ti serve una pausa.",
        "Ti aiuto a scavare, così finisci prima.",
        "Non ho niente da darti."
    ],
    giusta: 0,
    convinto: [
        ["consegna", "pezzo 3"],
        ["Molly", "Una pausa… era da un sacco che non ne facevo una. Ok, il cantiere chiude."]
    ],
    non_convinto: [
        ["Molly", "Allora torno al lavoro. Sono molto impegnata, non disturbarmi."]
    ],
    di_nuovo: [
        ["Molly", "Sto scavando. Si vede, no?"]
    ],
    finito: [
        ["Molly", "Ok, il cantiere chiude."]
    ]
};

const TARMA = {
    chiave: "tarma",
    ritratto: "dialogo_tarma.png",
    serve: ["pezzo 4", "pomodoro"],
    senza_pezzo: [
        ["Mothilda", "Vieni a mani vuote da me? Che maleducato."]
    ],
    solo_pezzo: [
        ["Mothilda", "L’ampolla è rotta? Lo so da secoli, tesoro."],
        ["Mothilda", "Il mercato non ha bisogno dell’elisir, ha bisogno di clienti."],
        ["Mothilda", "Lavora per me. Una galleria tutta tua, uno stipendio, un titolo."]
    ],
    con_pezzo: [
        ["Mothilda", "Oh, il famoso viandante. Quello che ha rotto l’ampolla. Mi hai fatto un regalo, sai?"],
        ["Viandante", "Un regalo?"],
        ["Mothilda", "L’immortalità non mi interessa più. Ma il mercato dell’immortalità… quello non chiude mai."],
        ["Mothilda", "Lavora per me. Una galleria tutta tua, uno stipendio, un titolo. Cosa vuoi di più?"],
        ["consegna", "pezzo 4"],
        ["consegna", "pomodoro"],
        ["Viandante", "Questo viene dall’orto dove vivevamo tutti."],
        ["Mothilda", "…Un pomodoro. Che cosa ridicola."]
    ],
    scelte: [
        "Cresce ancora, senza elisir. Le cose vivono anche senza essere eterne.",
        "Quanto mi paghi?",
        "Va bene, ma solo per un po’."
    ],
    giusta: 0,
    convinto: [
        ["Mothilda", "…Un pomodoro. Che cosa ridicola. …È ancora così rosso. Fermate le macchine."]
    ],
    non_convinto: [
        ["Mothilda", "Peccato. Avresti fatto carriera."]
    ],
    di_nuovo: [
        ["Mothilda", "Hai cambiato idea? No? Allora non farmi perdere tempo. Il tempo è denaro."]
    ],
    finito: [
        ["Mothilda", "…È ancora così rosso. Fermate le macchine."]
    ]
};

const DISTANZA_X = 220;
const DISTANZA_Y = 160;

let img_angelo;
let immagini_animali;
let animali;
let aperto;
let animale_attivo;
let battute;
let indice;
let in_scelta;

let sfondo_scuro;
let ritratto_angelo;
let pannello;
let testo_nome;
let testo_battuta;
let testo_tasti;

export function carica_dialoghi(s) {
    img_angelo = PP.assets.image.load(s, "assets/images/dialogo_angelo.png");
    immagini_animali = [RANA, GUFO, TALPA, TARMA].map(a => PP.assets.image.load(s, "assets/images/" + a.ritratto));
}

export function crea_dialoghi(s, lista_animali) {
    animali = lista_animali;
    aperto = false;
    in_scelta = false;
    
    PP.interactive.kb.is_key_down(s, PP.key_codes.E);
    PP.interactive.kb.is_key_down(s, PP.key_codes.RIGHT);
    PP.interactive.kb.is_key_down(s, PP.key_codes.ESC);
    PP.interactive.kb.is_key_down(s, PP.key_codes.ONE);
    PP.interactive.kb.is_key_down(s, PP.key_codes.TWO);
    PP.interactive.kb.is_key_down(s, PP.key_codes.THREE);

    animali[0].testi = RANA;
    animali[1].testi = GUFO;
    animali[2].testi = TALPA;
    animali[3].testi = TARMA;

    for (let i = 0; i < animali.length; i++) {
        let a = animali[i];
        a.stato = "nuovo";
        a.dialogo_finito = false;
        a.invito = PP.shapes.text_styled_add(s, a.geometry.x, a.geometry.y - a.geometry.display_height - 10,
            " [E] Parla ", 20, "Arial", "bold", "0x192E29", "0xC6D6A5", 0.5, 1);
        a.invito.visibility.hidden = true;
        a.ritratto = null;
    }

    sfondo_scuro = PP.shapes.rectangle_add(s, 640, 360, 1280, 720, "0x000000", 0.35);
    sfondo_scuro.ph_obj.setScrollFactor(0);

    ritratto_angelo = PP.assets.image.add(s, img_angelo, 0, 0, 0, 0);
    ritratto_angelo.ph_obj.setScrollFactor(0);

    for (let i = 0; i < animali.length; i++) {
        let ritratto = PP.assets.image.add(s, immagini_animali[i], 0, 0, 0, 0);
        let scala = 1280 / ritratto.geometry.display_width;
        ritratto.geometry.scale_x = scala;
        ritratto.geometry.scale_y = scala;
        ritratto.ph_obj.setScrollFactor(0);
        animali[i].ritratto = ritratto;
    }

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

    let premi_e = PP.interactive.kb.is_key_just_down(s, PP.key_codes.E);

    for (let i = 0; i < animali.length; i++) {
        let a = animali[i];
        let dx = Math.abs(angelo.geometry.x - a.geometry.x);
        let dy = Math.abs(angelo.geometry.y + 90 - a.geometry.y);
        let vicino = dx < DISTANZA_X && dy < DISTANZA_Y;

        a.invito.visibility.hidden = !vicino;

        if (vicino && premi_e) {
            apri(a);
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
    } else if (a.testi.solo_pezzo && ha_preso(a.testi.serve[0])) {
        battute = a.testi.solo_pezzo;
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
    let parla_viandante = battuta[0] === "Viandante" || battuta[0] === "consegna";
    ritratto_angelo.visibility.hidden = !parla_viandante;
    animale_attivo.ritratto.visibility.hidden = parla_viandante;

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
        PP.shapes.text_change(testo_tasti, "→  continua     Esc  esci");
    }
}

function mostra_scelte() {
    in_scelta = true;
    ritratto_angelo.visibility.hidden = false;
    animale_attivo.ritratto.visibility.hidden = true;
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

    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.RIGHT)) {
        avanti();
    }
}

function chiudi() {
    if (animale_attivo.stato === "convinto" || animale_attivo.stato === "rifiutato") {
        animale_attivo.dialogo_finito = true;
    }

    aperto = false;
    in_scelta = false;
    nascondi_finestra();
}

function mostra_finestra() {
    sfondo_scuro.visibility.hidden = false;
    ritratto_angelo.visibility.hidden = false;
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
    ritratto_angelo.visibility.hidden = true;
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
