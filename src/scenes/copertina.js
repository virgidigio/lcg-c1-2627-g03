let img_copertina;
let luce_storia;
let luce_gioca;
let luce_crediti;

function preload(s) {
    img_copertina = PP.assets.image.load(s, "assets/images/copertina.jpeg");
}

function create(s) {
    PP.assets.image.add(s, img_copertina, 0, 0, 0, 0);

    luce_storia = PP.shapes.rectangle_add(s, 973, 362, 230, 70, "0xFFFFFF", 0.15);
    luce_gioca = PP.shapes.rectangle_add(s, 973, 478, 230, 70, "0xFFFFFF", 0.15);
    luce_crediti = PP.shapes.rectangle_add(s, 973, 598, 230, 70, "0xFFFFFF", 0.15);
    luce_storia.visibility.hidden = true;
    luce_gioca.visibility.hidden = true;
    luce_crediti.visibility.hidden = true;

    let tasto_storia = PP.shapes.rectangle_add(s, 973, 362, 230, 70, "0xFFFFFF", 0.01);
    let tasto_gioca = PP.shapes.rectangle_add(s, 973, 478, 230, 70, "0xFFFFFF", 0.01);
    let tasto_crediti = PP.shapes.rectangle_add(s, 973, 598, 230, 70, "0xFFFFFF", 0.01);

    PP.interactive.mouse.add(tasto_storia, "pointerdown", vai_alla_storia);
    PP.interactive.mouse.add(tasto_gioca, "pointerdown", vai_al_gioco);
    PP.interactive.mouse.add(tasto_crediti, "pointerdown", vai_ai_crediti);

    PP.interactive.mouse.add(tasto_storia, "pointerover", function (s) {
        luce_storia.visibility.hidden = false;
    });
    PP.interactive.mouse.add(tasto_storia, "pointerout", function (s) {
        luce_storia.visibility.hidden = true;
    });
    PP.interactive.mouse.add(tasto_gioca, "pointerover", function (s) {
        luce_gioca.visibility.hidden = false;
    });
    PP.interactive.mouse.add(tasto_gioca, "pointerout", function (s) {
        luce_gioca.visibility.hidden = true;
    });
    PP.interactive.mouse.add(tasto_crediti, "pointerover", function (s) {
        luce_crediti.visibility.hidden = false;
    });
    PP.interactive.mouse.add(tasto_crediti, "pointerout", function (s) {
        luce_crediti.visibility.hidden = true;
    });
}

function vai_alla_storia(s) {
    PP.scenes.start("storia");
}

function vai_al_gioco(s) {
    PP.scenes.start("overground");
}

function vai_ai_crediti(s) {
    PP.scenes.start("crediti");
}

function update(s) {

}

function destroy(s) {

}

PP.scenes.add("copertina", preload, create, update, destroy);
