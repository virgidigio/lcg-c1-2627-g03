let img_crediti;

function preload(s) {
    img_crediti = PP.assets.image.load(s, "assets/images/crediti.png");
}

function create(s) {
    let sfondo = PP.shapes.rectangle_add(s, 640, 360, 1280, 720, "0xFFFFFF", 1);

    let crediti = PP.assets.image.add(s, img_crediti, 640, 360, 0.5, 0.5);
    let scala = 720 / crediti.geometry.display_height;
    crediti.geometry.scale_x = scala;
    crediti.geometry.scale_y = scala;

    PP.shapes.text_styled_add(s, 640, 705, "Esc  oppure  clicca per tornare al menu",
        18, "Arial", "normal", "0x555555", null, 0.5, 1);

    PP.interactive.mouse.add(sfondo, "pointerdown", torna_al_menu);
}

function torna_al_menu(s) {
    PP.scenes.start("copertina");
}

function update(s) {
    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.ESC)) {
        torna_al_menu(s);
    }
}

function destroy(s) {

}

PP.scenes.add("crediti", preload, create, update, destroy);
