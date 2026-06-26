const fechaEvento = new Date("August 8, 2026 15:00:00").getTime();

const contador = setInterval(function () {

    const ahora = new Date().getTime();

    const diferencia = fechaEvento - ahora;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));

    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
        dias + " días<br>" +
        horas + " horas<br>" +
        minutos + " minutos<br>" +
        segundos + " segundos";

    if (diferencia < 0) {
        clearInterval(contador);
        document.getElementById("countdown").innerHTML = "🎉 ¡Hoy es la fiesta! 🎉";
    }

}, 1000);
