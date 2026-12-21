
let morto = false;
let testo;
let filtro;

export function crea_game_over(s) {
    morto = false;
}

export function morte_in_corso() {
    return morto;
}

export function game_over(s, angelo, riparti) {
    if (morto) return;

    morto = true;

    s.physics.pause();

    let canvas = s.sys.game.canvas;
    let area = canvas.getBoundingClientRect();

    filtro = canvas.style.filter;
    canvas.style.filter = "blur(4px)";

    testo = document.createElement("div");

    Object.assign(testo.style, {
        position: "fixed",
        left: area.left + "px",
        top: area.top + "px",
        width: area.width + "px",
        height: area.height + "px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        font: "bold 64px Arial",
        textShadow: "0 2px 8px #333",
        pointerEvents: "none",
        zIndex: "1000"
    });

    testo.textContent = "Game Over";

    document.body.appendChild(testo);

    function pulisci() {
        canvas.style.filter = filtro;
        testo.remove();
        morto = false;
    }

    s.events.once("shutdown", pulisci);

    s.time.delayedCall(2000, function () {
        riparti();

        s.events.off("shutdown", pulisci);

        pulisci();

        s.physics.resume();
    });
}
