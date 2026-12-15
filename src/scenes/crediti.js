import { crea_freccia } from "../home.js";

const BORDO = 256;

let img_crediti;

function preload(s) {
    img_crediti = PP.assets.image.load(s, "assets/images/crediti.png");
}

function create(s) {
    PP.shapes.rectangle_add(s, 640, 360, 1280, 720, "0xFFFFFF", 1);

    let crediti = PP.assets.image.add(s, img_crediti, 640, 360, 0.5, 0.5);
    let larghezza = crediti.geometry.display_width - 2 * BORDO;
    let altezza = crediti.geometry.display_height - 2 * BORDO;
    let scala = 1280 / larghezza;
    if (altezza * scala > 720) {
        scala = 720 / altezza;
    }
    crediti.geometry.scale_x = scala;
    crediti.geometry.scale_y = scala;

    crea_freccia(s, 100, 685, "← Home", function (s) {
        PP.scenes.start("copertina");
    });
}

function update(s) {
    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.LEFT)) {
        PP.scenes.start("copertina");
    }
}

function destroy(s) {

}

PP.scenes.add("crediti", preload, create, update, destroy);