// CONTROL DE NAVEGACIÓN ENTRE DIAPOSITIVAS
function irA(id) {
    // 1. Ocultar todas las pantallas
    const vistas = document.querySelectorAll('.vista');
    vistas.forEach(v => v.classList.remove('active'));

    // 2. Mostrar la pantalla solicitada
    const destino = document.getElementById(id);
    if (destino) {
        destino.classList.add('active');
    }

    // 3. Regresar el scroll al inicio para evitar que el usuario se pierda
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// LÓGICA DEL TECLADO TELEFÓNICO (MANTENIDA)
let marcacion = "";
function pressKey(num) {
    const pantalla = document.getElementById('dial-screen');
    if (marcacion.length < 10) {
        marcacion += num;
        pantalla.innerText = formatearNum(marcacion);
    }
}

function clearDial() {
    marcacion = "";
    document.getElementById('dial-screen').innerText = "_";
}

function makeFakeCall() {
    if (marcacion.length < 10) {
        alert("Por favor, escriba el número completo (10 números).");
    } else {
        alert("¡Muy bien! Ahora estaría llamando al número: " + formatearNum(marcacion));
        clearDial();
    }
}

function formatearNum(s) {
    // Agrega espacios para que sea fácil de leer: 962 123 4567
    return s.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
}

// Log de inicio para el Instituto
console.log("Iniciado sistema educativo: Instituto Tapachula A.C.");