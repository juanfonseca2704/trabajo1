const botones = document.querySelectorAll(".boton");
const musica = document.getElementById("musica");

botones.forEach(boton => {
    boton.addEventListener("mouseover", function() {
        musica.currentTime = 0;
        musica.play();
    });

    boton.addEventListener("mouseout", function() {
        musica.pause();
        musica.currentTime = 0;
    });
});