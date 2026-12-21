
let immagini = {};

export function carica_piattaforme(s) {
    for (let tipo of ["terra_s1", "terra_s2", "legno_s1", "legno_s2"]) {
        immagini[tipo] = PP.assets.image.load(s, "assets/images/piattaforma_" + tipo + ".png");
    }
    for (let tipo of ["terra_d1", "legno_d1", "foglia_d1"]) {
        immagini[tipo] = PP.assets.sprite.load_spritesheet(s, "assets/images/piattaforma_" + tipo + ".png", 150, 120);
    }
}

// Limiti della parte visibile del primo fotogramma (pixel dell'asset).
const limiti = {
    terra_s1: [4, 148, 1, 150, 40],
    terra_s2: [4, 294, 0, 300, 40],
    legno_s1: [2, 148, 7, 150, 40],
    legno_s2: [3, 297, 6, 300, 40],
    terra_d1: [3, 146, 9, 150, 120],
    legno_d1: [3, 147, 15, 150, 120],
    foglia_d1: [1, 148, 14, 150, 120]
};

export function crea_piattaforme(s, angelo, piattaforme) {
    for (let [x, y, l, a, tipo] of piattaforme) {
        let img;
        let fragile = tipo.includes("_d");
        let sinistra = x;
        let larghezza = l;
        let altezza = a;

        if (tipo !== "trasparente") {
            let [sx, dx, sopra, frameL, frameA] = limiti[tipo];

            if (tipo === "foglia_d1" && l > 150) {
                x += (l - 150) / 2;
                l = 150;
            }

            let scalaX = l / frameL;
            let scalaY = fragile ? scalaX : a / frameA;

            // La superficie visibile coincide con il bordo superiore della hitbox.
            let yImg = y - sopra * scalaY;

            if (fragile) {
                img = PP.assets.sprite.add(s, immagini[tipo], x, yImg, 0, 0);
                PP.assets.sprite.animation_add(img, "rompi", 0, 7, 7, 0);
            } else {
                img = PP.assets.image.add(s, immagini[tipo], x, yImg, 0, 0);
            }

            img.ph_obj.setDisplaySize(l, frameA * scalaY);

            sinistra = x + sx * scalaX;
            larghezza = (dx - sx) * scalaX;
            altezza = 12;
        }

        let p = PP.shapes.rectangle_add(
            s,
            sinistra + larghezza / 2,
            y + altezza / 2,
            larghezza,
            altezza,
            "0x000000",
            0
        );

        PP.physics.add(s, p, PP.physics.type.STATIC);

        if (fragile) {
            p.img = img;
            p.calpestata = false;
            PP.physics.add_collider_f(s, angelo, p, tocca_piattaforma);
        } else {
            PP.physics.add_collider(s, angelo, p);
        }
    }
}

function tocca_piattaforma(s, angelo, p) {
    if (p.calpestata || !p.ph_obj.body.touching.up) return;

    p.calpestata = true;

    PP.timers.add_timer(s, 450, function () {
        PP.assets.sprite.animation_play(p.img, "rompi");
    }, false);

    PP.timers.add_timer(s, 900, function () {
        p.ph_obj.body.enable = false;
    }, false);

    PP.timers.add_timer(s, 1650, function () {
        p.img.ph_obj.setVisible(false);
    }, false);

    PP.timers.add_timer(s, 4000, function () {
        p.img.ph_obj.anims.stop();
        p.img.ph_obj.setFrame(0).setVisible(true);
        p.ph_obj.body.enable = true;
        p.calpestata = false;
    }, false);
}
