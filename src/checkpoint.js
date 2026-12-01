const L_FRAME = 208.3;
const A_FRAME = 170;
const TEMPO_CRESCITA = 800;

let img_checkpoint;
let checkpoint;
let x_ripartenza;
let y_ripartenza;

export function carica_checkpoint(s) {
    img_checkpoint = PP.assets.sprite.load_spritesheet(s, "assets/images/checkpoint.PNG", L_FRAME, A_FRAME);
}

export function crea_checkpoint(s, lista, x_partenza, y_partenza) {
    checkpoint = [];
    x_ripartenza = x_partenza;
    y_ripartenza = y_partenza;

    for (let i = 0; i < lista.length; i++) {
        let x = lista[i][0];
        let y = lista[i][1];

        let c = PP.assets.sprite.add(s, img_checkpoint, x, y, 0.5, 1);
        PP.assets.sprite.animation_add(c, "spento", 0, 1, 3, -1);
        PP.assets.sprite.animation_add(c, "cresce", 2, 9, 10, 0);
        PP.assets.sprite.animation_add(c, "acceso", 10, 11, 3, -1);
        PP.assets.sprite.animation_play(c, "spento");

        c.acceso = false;
        c.x_punto = x;
        c.y_punto = y;

        PP.physics.add(s, c, PP.physics.type.STATIC);
        checkpoint.push(c);
    }
}

export function collega_checkpoint(s, angelo) {
    for (let i = 0; i < checkpoint.length; i++) {
        PP.physics.add_overlap_f(s, angelo, checkpoint[i], accendi);
    }
}

function accendi(s, angelo, c) {
    if (c.acceso) {
        return;
    }
    c.acceso = true;
    PP.assets.sprite.animation_play(c, "cresce");
    PP.timers.add_timer(s, TEMPO_CRESCITA, function (s) {
        PP.assets.sprite.animation_play(c, "acceso");
    }, false);

    x_ripartenza = c.x_punto;
    y_ripartenza = c.y_punto;
}

export function riporta_al_checkpoint(angelo) {
    angelo.geometry.x = x_ripartenza;
    angelo.geometry.y = y_ripartenza - 100;
    PP.physics.set_velocity_x(angelo, 0);
    PP.physics.set_velocity_y(angelo, 0);
}
