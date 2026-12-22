export function crea_freccia(s, x, y, testo, azione) {

    let tasto = PP.shapes.rectangle_add(s,
        x, y, 150, 42, "0x192E29", 0.85);

    PP.shapes.set_stroke(tasto, 2, "0xF6F0DE", 0.8);

    let scritta = PP.shapes.text_styled_add(s,
        x, y, testo, 20, "Arial", "bold",
        "0xF6F0DE", null, 0.5, 0.5);

    PP.interactive.mouse.add(tasto, "pointerdown", azione);

    return [tasto, scritta];
}
