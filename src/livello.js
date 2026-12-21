import { angelo, } from "./angelo.js";

export const Y_TERRENO = 2570;
const L_LIVELLO = 16000;
const A_TERRENO = 500;

const A_LIVELLO = 2800;
const ANTICIPO_CAMERA = 200;

const PARALLAX_BOSCO = 0.08;
const PARALLAX_CESPUGLI1 = 0.06;
const PARALLAX_ALBERI = 0.04;
const PARALLAX_CESPUGLI2 = 0.02;

export let terreni;

let layer_alberi;
let img_layer_alberi;

let layer_cespugli1;
let img_layer_cespugli1;

let layer_cespugli2;
let img_layer_cespugli2;

let layer_caverna1;
let img_layer_caverna1;

let layer_caverna2;
let img_layer_caverna2;

let layer_bosco;
let img_layer_bosco;

let mappa;
let img_mappa;

let zona_gufo;
let zona_tarma;
let piattaforma_stagno;
let piattaforma_rami;

let cartello_lava;
let cartello_ampolla;
let cartello_miniera;
let cartello_rana;

export function carica_livello(s) {
    img_mappa = PP.assets.image.load(s,
        "assets/images/bg_terreno.png");
    img_layer_caverna1 = PP.assets.image.load(s,
        "assets/images/bg_layer_caverna1.png");
    img_layer_caverna2 = PP.assets.image.load(s,
        "assets/images/bg_layer_caverna2.png");
    img_layer_bosco = PP.assets.image.load(s,
        "assets/images/bg_layer_bosco.png");
    img_layer_cespugli1 = PP.assets.image.load(s,
        "assets/images/bg_layer_cespugli1.png");
    img_layer_alberi = PP.assets.image.load(s,
        "assets/images/bg_layer_alberi.png");
    img_layer_cespugli2 = PP.assets.image.load(s,
        "assets/images/bg_layer_cespugli2.png");    
    zona_gufo = PP.assets.image.load(s, "assets/images/zona_gufo.png");
    zona_tarma = PP.assets.image.load(s, "assets/images/zona_tarma.png");
    piattaforma_stagno = PP.assets.image.load(s, "assets/images/piattaforma_stagno.png");
    cartello_lava = PP.assets.image.load(s, "assets/images/cartello_lava.png");
    cartello_ampolla = PP.assets.image.load(s, "assets/images/cartello_ampolla.png");
    cartello_miniera = PP.assets.image.load(s, "assets/images/cartello_miniera.png");
    cartello_rana = PP.assets.image.load(s, "assets/images/cartello_rana.png");
    piattaforma_rami = PP.assets.image.load(s, "assets/images/piattaforma_rami.png");
}

export function crea_mappa(s) {
    layer_bosco = PP.assets.tilesprite.add(s, img_layer_bosco, 0, 0, L_LIVELLO, A_LIVELLO, 0, 0);
    layer_cespugli1 = PP.assets.tilesprite.add(s, img_layer_cespugli1, 0, 0, L_LIVELLO, A_LIVELLO, 0, 0);
    layer_alberi = PP.assets.tilesprite.add(s, img_layer_alberi, 0, 0, L_LIVELLO, A_LIVELLO, 0, 0);
    layer_cespugli2 = PP.assets.tilesprite.add(s, img_layer_cespugli2, 0, 0, L_LIVELLO, A_LIVELLO, 0, 0);
    layer_caverna1 = PP.assets.tilesprite.add(s, img_layer_caverna1, 0, 0, L_LIVELLO, A_LIVELLO, 0, 0);
    layer_caverna2 = PP.assets.tilesprite.add(s, img_layer_caverna2, 0, 0, L_LIVELLO, A_LIVELLO, 0, 0);
    zona_gufo = PP.assets.image.add(s, zona_gufo, 5905, 98, 0, 0);
    zona_tarma = PP.assets.image.add(s, zona_tarma, 13330, 1006, 0, 0);
    mappa = PP.assets.image.add(s, img_mappa, 0, 0, 0, 0);
    piattaforma_stagno = PP.assets.image.add(s, piattaforma_stagno, 2485, 1080, 0, 0);
    cartello_ampolla = PP.assets.image.add(s, cartello_ampolla, 3020, 1950, 0, 0);
    cartello_miniera = PP.assets.image.add(s, cartello_miniera, 7300, 400, 0, 0);
    cartello_rana = PP.assets.image.add(s, cartello_rana, 3970, 1910, 0, 0);
    cartello_lava = PP.assets.image.add(s, cartello_lava, 9100, 2382, 0, 0);
    piattaforma_rami = PP.assets.image.add(s, piattaforma_rami, 4470, 85, 0, 0);
    mappa.tile_geometry.scroll_factor_x = 1;
}

export function muovi_sfondo(s) {
    let x = PP.camera.get_scroll_x(s);
    layer_bosco.tile_geometry.x = x * PARALLAX_BOSCO;
    layer_cespugli1.tile_geometry.x = x * PARALLAX_CESPUGLI1;
    layer_alberi.tile_geometry.x = x * PARALLAX_ALBERI;
    layer_cespugli2.tile_geometry.x = x * PARALLAX_CESPUGLI2;
}

function crea_layer(s, img) {
let layer = PP.assets.tilesprite.add(s, img,
0, 0, LARGHEZZA, ALTEZZA, 0, 0);
return layer;
}


export function crea_terreno(s, x_terreno, l_terreno, alzate, spessori) {
    terreni = [];

    for (let i = 0; i < x_terreno.length; i++) {
        let y = Y_TERRENO - alzate[i];
        let altezza = (spessori && spessori[i]) ? spessori[i] : (A_LIVELLO - y);
        let t = PP.shapes.rectangle_add(s,
    x_terreno[i] + l_terreno[i] / 2,
    y + altezza / 2,
    l_terreno[i], altezza, "0x000000", 0);

        t.visibility.alpha = 0;
        PP.physics.add(s, t, PP.physics.type.STATIC);
        terreni.push(t);
    }
}

export function crea_camera(s) {
    PP.physics.set_world_bounds(s, 0, 0, L_LIVELLO, A_LIVELLO);
    PP.camera.set_bounds(s, 0, 0, L_LIVELLO, A_LIVELLO);
    PP.camera.start_follow(s, angelo, - ANTICIPO_CAMERA, 0);
}
