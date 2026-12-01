const SCALA_ANIMALI = 0.8;

let img_rana;
let img_gufo;
let img_talpa;
let img_tarma;

export function carica_animali(s) {
    img_rana = PP.assets.sprite.load_spritesheet(s, "assets/images/dialogo rana.png", 225, 300);
    img_gufo = PP.assets.sprite.load_spritesheet(s, "assets/images/dialogo gufo.png", 300, 300);
    img_talpa = PP.assets.sprite.load_spritesheet(s, "assets/images/dialogo talpa.png", 250, 200);
    img_tarma = PP.assets.sprite.load_spritesheet(s, "assets/images/dialogo tarma.png", 225, 220);
}

export function crea_animali(s, posizioni) {
    let rana = crea_un_animale(s, img_rana, posizioni[0][0], posizioni[0][1]);
    let gufo = crea_un_animale(s, img_gufo, posizioni[1][0], posizioni[1][1]);
    let talpa = crea_un_animale(s, img_talpa, posizioni[2][0], posizioni[2][1]);
    let tarma = crea_un_animale(s, img_tarma, posizioni[3][0], posizioni[3][1]);
    return [rana, gufo, talpa, tarma];
}

function crea_un_animale(s, img, x, y) {
    let animale = PP.assets.sprite.add(s, img, x, y, 0.5, 1);
    animale.geometry.scale_x = SCALA_ANIMALI;
    animale.geometry.scale_y = SCALA_ANIMALI;
    PP.assets.sprite.animation_add(animale, "muovi", 0, 3, 4, -1);
    PP.assets.sprite.animation_play(animale, "muovi");
    return animale;
}
