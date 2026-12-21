let morto = false;
let sfondo;
let testo;

export function crea_game_over(s) {
    morto = false;
    sfondo = s.add.rectangle(640, 360, 1280, 720, 0x171719, 0.85).setScrollFactor(0).setDepth(200).setVisible(false);
    testo = s.add.text(640, 360, "GAME OVER", {fontFamily: "Arial", fontSize: "64px", color: "#ffffff"}).setOrigin(0.5).setScrollFactor(0).setDepth(201).setVisible(false);
}

export function morte_in_corso() { return morto; }

export function game_over(s, angelo, riparti) {
    if (morto) return;
    morto = true;
    s.physics.pause();
    sfondo.setVisible(true);
    testo.setVisible(true);
    s.time.delayedCall(1500, function () {
        riparti();
        sfondo.setVisible(false);
        testo.setVisible(false);
        s.physics.resume();
        morto = false;
    });
} 
