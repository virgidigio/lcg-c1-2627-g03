
import { angelo, carica_angelo, crea_angelo, muovi_angelo, ferma_angelo } 
from "../angelo.js";
import { carica_livello, crea_mappa, crea_terreno, crea_camera, muovi_sfondo }
from "../livello.js";
import { carica_piattaforme, crea_piattaforme }
from "../piattaforme.js";
import { carica_oggetti, crea_oggetti, raccogli_oggetti }
from "../oggetti.js";
import { game_over, crea_game_over, morte_in_corso } from "../gameover.js";
import { crea_acqua, crea_testi_acqua, aggiorna_acqua, sta_nuotando }
from "../acqua.js";
import { carica_checkpoint, crea_checkpoint, collega_checkpoint, riporta_al_checkpoint }
from "../checkpoint.js";
import { carica_inventario, crea_inventario }
from "../inventario.js";
import { carica_animali, crea_animali }
from "../animali.js";
import { carica_dialoghi, crea_dialoghi, dialogo_aperto, aggiorna_dialoghi }
from "../dialoghi.js";


const X_TERRENO = [0, 0, 0, 2075, 2710, 2956, 3286, 3436, 3436, 4119, 4365, 6240, 7180, 7644, 7780, 0, 6034, 7339, 7943, 7943, 7955, 8067, 8202, 8203, 8311, 8445, 8599, 8718, 8874, 9290, 9316, 9382, 9382, 9445, 9964, 10013, 10489, 10637, 10807, 10807, 11637, 12099, 12231, 12964, 15397, 15561];
const L_TERRENO = [16000, 2075, 2396, 246, 246, 330, 150, 929, 136, 246, 2974, 1164, 763, 136, 163, 200, 136, 862, 255, 136, 763, 136, 136, 163, 566, 566, 855, 4992, 442, 1347, 442, 273, 1107, 566, 214, 442, 3256, 2916, 519, 1422, 592, 1347, 136, 442, 163, 439];
const ALZATE = [0, 311, 501, 90, 90, 260, 526, 163, 291, 253, 526, 654, 914, 1042, 1984, 2233, 2124, 257, 1984, 1454, 2569, 489, 1984, 1014, 1326, 1807, 526, 2569, 1139, 2092, 1042, 125, 90, 710, 125, 1326, 125, 2092, 330, 291, 330, 1777, 253, 601, 2569, 2569];
const SPESSORI = [0, 311, 190, 90, 90, 260, 526, 163, 128, 90, 526, 128, 260, 128, 1070, 1732, 128, 260, 527, 128, 260, 232, 128, 1014, 315, 315, 128, 477, 232, 765, 128, 36, 88, 315, 36, 837, 124, 313, 36, 168, 36, 1175, 128, 232, 1014, 2571];

const PIATTAFORME = [
    [878, 1868, 150, 35, "terra_s1"], // 27
    [1130, 1709, 300, 35, "terra_s2"], // 28
    [1366, 1921, 300, 35, "terra_s2"], // 29
    [1502, 1585, 300, 35, "terra_s2"], // 30
    [2246, 1643, 150, 35, "terra_s1"], // 31
    [2509, 1417, 421, 48, "trasparente"], // 33
    [2509, 1750, 420, 48, "trasparente"], // 34
    [2546, 2049, 600, 35, "trasparente"], // 35
    [2996, 1942, 150, 35, "trasparente"], // 36
    [3074, 1278, 150, 35, "terra_d1"], // 37
    [3307, 1162, 150, 35, "terra_d1"], // 38
    [3592, 2049, 600, 35, "trasparente"], // 39
    [3683, 1114, 420, 48, "trasparente"], // 40
    [3681, 1436, 424, 65, "trasparente"], // 41
    [3681, 1770, 424, 65, "trasparente"], // 42
    [4773, 904, 150, 35, "foglia_d1"], // 43
    [4847, 1526, 150, 35, "trasparente"], // 44
    [4882, 1028, 450, 35, "trasparente"], // 45
    [4968, 1616, 300, 35, "trasparente"], // 46
    [5065, 786, 300, 35, "foglia_d1"], // 47
    [5107, 1396, 300, 35, "trasparente"], // 48
    [5141, 1101, 300, 35, "trasparente"], // 49
    [5441, 1803, 150, 35, "trasparente"], // 50
    [5515, 654, 150, 35, "foglia_d1"], // 51
    [5515, 1299, 150, 35, "trasparente"], // 52
    [5515, 2015, 150, 35, "trasparente"], // 53
    [5662, 883, 300, 35, "trasparente"], // 54
    [5907, 918, 150, 35, "trasparente"], // 55
    [6101, 572, 600, 35, "trasparente"], // 56
    [6118, 1028, 300, 35, "trasparente"], // 57
    [6235, 1473, 300, 35, "trasparente"], // 58
    [6527, 849, 300, 35, "trasparente"], // 59
    [6742, 746, 150, 35, "foglia_d1"], // 60
    [6786, 1213, 150, 35, "trasparente"], // 61
    [6933, 573, 300, 35, "trasparente"], // 62
    [7189, 538, 300, 35, "trasparente"], // 63
    [7950, 1757, 150, 35, "legno_s1"], // 64
    [8363, 2314, 150, 35, "legno_s1"], // 65
    [8496, 2538, 150, 35, "legno_s1"], // 66
    [9013, 887, 150, 35, "legno_d1"], // 67
    [9141, 1164, 150, 35, "legno_d1"], // 68
    [10815, 1087, 300, 35, "legno_s2"], // 69
    [11088, 2009, 150, 35, "legno_s1"], // 70
    [11113, 1219, 150, 35, "legno_s1"], // 71
    [11279, 1889, 300, 35, "legno_s2"], // 72
    [11307, 1368, 150, 35, "legno_d1"], // 73
    [11576, 1467, 150, 35, "legno_d1"], // 74
    [11649, 1740, 150, 35, "legno_s1"], // 75
    [11947, 1616, 150, 35, "legno_d1"], // 76
    [13445, 1517, 900, 35, "trasparente"], // 77
    [13847, 904, 150, 35, "legno_d1"], // 78
    [14120, 641, 150, 35, "legno_s1"], // 79
    [14120, 1232, 150, 35, "legno_s1"], // 80
    [14120, 1982, 300, 35, "legno_s2"], // 81
    [14370, 372, 150, 35, "legno_d1"], // 82
    [14521, 2179, 150, 35, "legno_s1"], // 83
    [14563, 150, 150, 35, "legno_d1"], // 84
    [14597, 1753, 150, 35, "legno_s1"], // 85
    [14746, 2389, 150, 35, "legno_s1"], // 86
    [14811, 1515, 750, 35, "trasparente"], // 87
];

const OGGETTI = [
    ["pomodoro", "item_pomodoro.png", 1627, 1491],
    ["pezzo 1", "item_pezzo1.png", 2158, 2349],
    ["pezzo 2", "item_pezzo2.png", 5585, 607],
    ["pezzo 3", "item_pezzo3.png", 7611, 2193],
    ["pezzo 4", "item_pezzo4.png", 10960, 1010]
];

const CHECKPOINT = [
    [4660, 2044],
    [7949, 586]
];

const ANIMALI = [
    [4000, 1199], // Rana
    [6366, 605],  // Gufo
    [8847, 2075], // Talpa
    [15108, 1535] // Tarma
];

const TRAPPOLE = [
    [9658, 2446, 303, 32],
    [10181, 2446, 305, 32],
    [11328, 2240, 305, 34],
    [13752, 2572, 303, 34],
    [14195, 2572, 305, 34]
];

const ACQUA = [
    [2396, 2069, 890, 501],
    [2075, 2259, 321, 311],
    [2956, 2069, 1000, 501],
];

const X_RIVA = 2250;
const Y_RIVA = 2069;

const X_STAGNO = 2075;
const Y_STAGNO = 2069;
const L_STAGNO = 1211;
const A_STAGNO = 501;

const X_PARTENZA = 300;
const Y_PARTENZA = 2069;

let img_lava;
let immagini_finali;
let finale_aperto;
let img_stagno;
let animali;

function preload(s) {
    carica_angelo(s);
    carica_livello(s);
    img_lava = PP.assets.sprite.load_spritesheet(s, "assets/images/hitbox_lava_d1.png", 150, 100);
    immagini_finali = [];
    for (let i = 1; i <= 4; i++) {
        immagini_finali.push(PP.assets.image.load(s, "assets/images/finale" + i + ".png"));
    }
    img_stagno = PP.assets.image.load(s, "assets/images/sfondo_stagno.png");
    carica_piattaforme(s);
    carica_oggetti(s, OGGETTI);
    carica_checkpoint(s);
    carica_inventario(s, OGGETTI);
    carica_animali(s);
    carica_dialoghi(s);
}

function create(s) {
    crea_mappa(s);
    crea_stagno(s);
    crea_acqua(s, ACQUA, X_RIVA, Y_RIVA);
    crea_terreno(s, X_TERRENO, L_TERRENO, ALZATE, SPESSORI);
    crea_checkpoint(s, CHECKPOINT, X_PARTENZA, Y_PARTENZA);
    animali = crea_animali(s, ANIMALI);
    crea_angelo(s, X_PARTENZA, Y_PARTENZA);
    collega_checkpoint(s, angelo);
    crea_piattaforme(s, angelo, PIATTAFORME);
    crea_oggetti(s, OGGETTI);
    crea_camera(s);
    crea_testi_acqua(s);
    crea_inventario(s, OGGETTI);
    crea_dialoghi(s, animali);
    finale_aperto = false;
    crea_foglie(s);
    crea_trappole(s);
    crea_game_over(s);

}

function crea_trappole(s) {
    for (let i = 0; i < TRAPPOLE.length; i++) {
        let t = TRAPPOLE[i];
        let lava = PP.shapes.rectangle_add(s, t[0] + t[2] / 2, t[1] + t[3] / 2, t[2], t[3], "0xFF5522", 0);
        let grafica = PP.assets.sprite.add(s, img_lava, t[0], t[1] + t[3], 0, 0.6);
        grafica.ph_obj.setDisplaySize(t[2], 100);
        PP.assets.sprite.animation_add(grafica, "lava", 0, 7, 8, -1);
        PP.assets.sprite.animation_play(grafica, "lava");
        PP.physics.add(s, lava, PP.physics.type.STATIC);
        //  PP.physics.add_overlap_f(s, angelo, lava, function (s) {
        //    game_over(s, angelo, function () 
        // { riporta_al_checkpoint(angelo); });
       // });
    }
}

function crea_foglie(s) {
    for (let i = 0; i < 35; i++) {
        let x = 300 + Math.random() * 7000;
        let y = 200 + Math.random() * 1800;
        let foglia = PP.shapes.rectangle_add(s, x, y, 12, 5, "0x9BA66B", 0.6);
        foglia.ph_obj.setAngle(Math.random() * 180);
    }
}

function crea_stagno(s) {
    let stagno = PP.assets.image.add(s, img_stagno, X_STAGNO, Y_STAGNO, 0, 0);
    stagno.geometry.scale_x = L_STAGNO / stagno.geometry.display_width;
    stagno.geometry.scale_y = A_STAGNO / stagno.geometry.display_height;
}

function mostra_finale(s) {
     let convinti = 0;

    for (let i = 0; i < animali.length; i++) {
        if (animali[i].stato === "convinto") {
            convinti++;
        }
    }

    let numero = Math.min(4, convinti + 1);

    let immagine = PP.assets.image.add(s,
        immagini_finali[numero - 1], 640, 360, 0.5, 0.5);

    immagine.ph_obj.setDisplaySize(1280, 720);
    immagine.ph_obj.setScrollFactor(0);
    immagine.ph_obj.setDepth(100);

    let tasto = PP.shapes.rectangle_add(s,
        100, 685, 150, 42, "0x192E29", 0.85);

    PP.shapes.set_stroke(tasto, 2, "0xF6F0DE", 0.8);

    tasto.ph_obj.setScrollFactor(0);
    tasto.ph_obj.setDepth(101);

    let testo = PP.shapes.text_styled_add(s,
        100, 685, "← Indietro", 20, "Arial", "bold",
        "0xF6F0DE", null, 0.5, 0.5);

    testo.ph_obj.setScrollFactor(0);
    testo.ph_obj.setDepth(102);

    PP.interactive.mouse.add(tasto, "pointerdown", torna_home);

    finale_aperto = true;
    ferma_angelo(s);
    s.physics.pause();
}

function torna_home(s) {
    s.physics.resume();
    PP.scenes.start("copertina");
}

function update(s) {
    if (morte_in_corso()) return;

    if (finale_aperto) {
        if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.LEFT)) {
            torna_home(s);
        }
        return;
    }

    if (!dialogo_aperto() &&
        angelo.geometry.x >= 14563 &&
        angelo.geometry.x <= 14713 &&
        angelo.ph_obj.body.bottom >= 145 &&
        angelo.ph_obj.body.bottom <= 155 &&
        PP.physics.is_on_ground(angelo)) {

        mostra_finale(s);
        return;
    }

    if (dialogo_aperto()) {
        ferma_angelo(s);
        aggiorna_dialoghi(s, angelo);
        return;
    }

    muovi_angelo(s, sta_nuotando(angelo));
    muovi_sfondo(s);
    aggiorna_acqua(s, angelo);

    if (morte_in_corso()) return;

    raccogli_oggetti(s, angelo);
    aggiorna_dialoghi(s, angelo);
}

function destroy(s) {

}

PP.scenes.add("overground", preload, create, update, destroy);
