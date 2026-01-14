// Referencias de elementos
const openBtn = document.getElementById("openInvitation");
const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");
const music = document.getElementById("backgroundMusic");
const muteBtn = document.getElementById("muteBtn");
const card = document.querySelector(".main-card");

// FUNCIÓN PRINCIPAL AL ABRIR
openBtn.addEventListener("click", () => {
    // 1. Activar Pantalla Completa
    activarPantallaCompleta();

    // 2. Iniciar Música
    music.volume = 0.4;
    music.play();

    // 3. Efecto de transición (Desaparece el Cover)
    cover.style.opacity = "0";
    cover.style.transform = "scale(1.2)";
    
    setTimeout(() => {
        cover.style.display = "none";
        invitation.classList.remove("hidden");
        // Quitamos el bloqueo del scroll del body
        document.body.style.overflow = "auto";
        // Activamos la animación de la tarjeta
        card.classList.add("show-invitation");
    }, 1000);
});

// CONTROL DE MÚSICA (MUTE)
muteBtn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        muteBtn.classList.remove("paused"); // Se ve a color y animado
    } else {
        music.pause();
        muteBtn.classList.add("paused"); // Se ve gris
    }
});

// Al abrir la invitación (dentro de tu evento openBtn):
openBtn.addEventListener("click", () => {
    // ... resto del código ...
    music.play();
    muteBtn.classList.remove("paused"); // Asegura que empiece animado
});
// FUNCIÓN PARA PANTALLA COMPLETA
function activarPantallaCompleta() {
    const docElm = document.documentElement;
    if (docElm.requestFullscreen) {
        docElm.requestFullscreen();
    } else if (docElm.webkitRequestFullscreen) { // Safari
        docElm.webkitRequestFullscreen();
    } else if (docElm.msRequestFullscreen) { // IE/Edge
        docElm.msRequestFullscreen();
    }
}
// CONFIGURA TU FECHA AQUÍ (Año, Mes - 1, Día, Hora, Minuto)
const weddingDate = new Date(2026, 6, 20, 18, 0, 0).getTime(); 

const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = d;
    document.getElementById("hours").innerHTML = h;
    document.getElementById("minutes").innerHTML = m;
    document.getElementById("seconds").innerHTML = s;

    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerHTML = "¡LLEGÓ EL DÍA!";
    }
}, 1000);