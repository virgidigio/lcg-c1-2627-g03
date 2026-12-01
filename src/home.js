export function crea_tasto_home(s) {
    let tasto = PP.shapes.rectangle_add(s, 1220, 48, 100, 56, "0x192E29", 0.85);
    PP.shapes.set_stroke(tasto, 2, "0xF6F0DE", 0.8);
    tasto.ph_obj.setScrollFactor(0);

    let scritta = PP.shapes.text_styled_add(s, 1220, 48, "HOME",
        20, "Arial", "bold", "0xF6F0DE", null, 0.5, 0.5);
    scritta.ph_obj.setScrollFactor(0);

    PP.interactive.mouse.add(tasto, "pointerdown", function (s) {
        PP.scenes.start("copertina");
    });
}
