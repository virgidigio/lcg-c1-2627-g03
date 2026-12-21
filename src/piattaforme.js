
let immagini = {};

export function carica_piattaforme(s) {
    for (let tipo of ["terra_s1", "terra_s2", "legno_s1", "legno_s2"]) {
        immagini[tipo] = PP.assets.image.load(s, "assets/images/piattaforma_" + tipo + ".png");
    }
    for (let tipo of ["terra_d1", "legno_d1", "foglia_d1"]) {
        immagini[tipo] = PP.assets.sprite.load_spritesheet(s, "assets/images/piattaforma_" + tipo + ".png", 150, 120);
    }
}

export function crea_piattaforme(s, angelo, piattaforme) {
    for (let [x, y, l, a, tipo] of piattaforme) {
        let p = PP.shapes.rectangle_add(s, x + l / 2, y + a / 2, l, a, "0x000000", 0);
        PP.physics.add(s, p, PP.physics.type.STATIC);
        if (tipo === "trasparente") {
            PP.physics.add_collider(s, angelo, p);
        } else if (tipo.includes("_d")) {
            let img = PP.assets.sprite.add(s, immagini[tipo], x, y, 0, 0);
            img.ph_obj.setDisplaySize(l, l * 120 / 150);
            PP.assets.sprite.animation_add(img, "rompi", 0, 7, 12, 0);
            p.img = img;
            p.calpestata = false;
            PP.physics.add_collider_f(s, angelo, p, tocca_piattaforma);
        } else {
            let img = PP.assets.image.add(s, immagini[tipo], x, y, 0, 0);
            img.ph_obj.setDisplaySize(l, a);
            PP.physics.add_collider(s, angelo, p);
        }
    }
}

function tocca_piattaforma(s, angelo, p) {
    if (p.calpestata || !p.ph_obj.body.touching.up) return;
    p.calpestata = true;
    PP.assets.sprite.animation_play(p.img, "rompi");
    PP.timers.add_timer(s, 350, function () {
        p.ph_obj.body.enable = false;
    }, false);
    PP.timers.add_timer(s, 700, function () {
        p.img.ph_obj.setVisible(false);
    }, false);
    PP.timers.add_timer(s, 3000, function () {
        p.img.ph_obj.setFrame(0).setVisible(true);
        p.ph_obj.body.enable = true;
        p.calpestata = false;
    }, false);
}
