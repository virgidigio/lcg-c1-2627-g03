import { crea_tasto_home } from "../home.js";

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

    PP.shapes.rectangle_add(s, 640, 690, 200, 36, "0x192E29", 0.8);
    PP.shapes.text_styled_add(s, 640, 690, "Esc  esci",
        18, "Arial", "bold", "0xF6F0DE", null, 0.5, 0.5);

    crea_tasto_home(s);
}

function update(s) {
    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.ESC)) {
        PP.scenes.start("copertina");
    }
}

function destroy(s) {

}

PP.scenes.add("crediti", preload, create, update, destroy);
