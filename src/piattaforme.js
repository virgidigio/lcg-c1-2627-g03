
const TEMPO_ROTTURA = 1100;
const TEMPO_RICOMPARSA = 3000;

let immagini = {};

export function carica_piattaforme(s) {
    immagini.terra_s1 = PP.assets.image.load(s, "assets/images/piattaforma_terra_s1.png");
    immagini.terra_s2 = PP.assets.image.load(s, "assets/images/piattaforma_terra_s2.png");

    immagini.legno_s1 = PP.assets.image.load(s, "assets/images/piattaforma_legno_s1.png");
    immagini.legno_s2 = PP.assets.image.load(s, "assets/images/piattaforma_legno_s2.png");

    immagini.terra_d1 = PP.assets.sprite.load_spritesheet(s, "assets/images/piattaforma_terra_d1.png", 150, 120);
    immagini.terra_d2 = PP.assets.sprite.load_spritesheet(s, "assets/images/piattaforma_terra_d2.png", 300, 120);

    immagini.legno_d1 = PP.assets.sprite.load_spritesheet(s, "assets/images/piattaforma_legno_d1.png", 150, 120);
    immagini.legno_d2 = PP.assets.sprite.load_spritesheet(s, "assets/images/piattaforma_legno_d2.png", 300, 120);

    immagini.foglia_d1 = PP.assets.sprite.load_spritesheet(s, "assets/images/piattaforma_foglia_d1.png", 150, 120);
}

export function crea_piattaforme(s, angelo, piattaforme) {
    for (let i = 0; i < piattaforme.length; i++) {
        let x = piattaforme[i][0];
        let y = piattaforme[i][1];
        let l = piattaforme[i][2];
        let a = piattaforme[i][3];
        let tipo = piattaforme[i][4];

        let margine = 0;
        let sopra = 0;

        if (tipo === "terra_s1") {
            margine = 4;
            sopra = 1;
        }

        if (tipo === "terra_s2") {
            margine = 6;
        }

        if (tipo === "legno_s1") {
            margine = 2;
            sopra = 6;
        }

        if (tipo === "legno_s2") {
            margine = 3;
            sopra = 5;
        }

        if (tipo === "terra_d1") {
            margine = 3;
            sopra = 9;
        }

        if (tipo === "terra_d2") {
            margine = 8;
            sopra = 6;
        }

        if (tipo === "legno_d1") {
            margine = 3;
            sopra = 15;
        }

        if (tipo === "legno_d2") {
            margine = 7;
            sopra = 10;
        }

        if (tipo === "foglia_d1") {
            l = 150;
            margine = 2;
            sopra = 14;
        }

        let p = PP.shapes.rectangle_add(s,
            x + l / 2, y + a / 2,
            l - 2 * margine, a, "0x000000", 0);

        PP.physics.add(s, p, PP.physics.type.STATIC);

        if (tipo === "trasparente") {
            PP.physics.add_collider(s, angelo, p);

        } else if (tipo.includes("_d")) {
            let img = PP.assets.sprite.add(s, immagini[tipo], x, y - sopra, 0, 0);

            PP.assets.sprite.animation_add(img, "rompi", 0, 7, 5, 0);

            p.img = img;
            p.calpestata = false;

            PP.physics.add_collider_f(s, angelo, p, tocca_piattaforma);

        } else {
            let img = PP.assets.image.add(s, immagini[tipo], x, y - sopra, 0, 0);

            img.ph_obj.setDisplaySize(l, a);

            PP.physics.add_collider(s, angelo, p);
        }
    }
}

function tocca_piattaforma(s, angelo, p) {
    if (p.calpestata || !p.ph_obj.body.touching.up) {
        return;
    }

    p.calpestata = true;

    PP.assets.sprite.animation_play(p.img, "rompi");

    PP.timers.add_timer(s, TEMPO_ROTTURA, function (s) {
        p.ph_obj.body.enable = false;
    }, false);

    PP.timers.add_timer(s, 1600, function (s) {
        p.img.ph_obj.setVisible(false);
    }, false);

    PP.timers.add_timer(s, TEMPO_RICOMPARSA, function (s) {
        p.img.ph_obj.setFrame(0);
        p.img.ph_obj.setVisible(true);
        p.ph_obj.body.enable = true;
        p.calpestata = false;
    }, false);
}
