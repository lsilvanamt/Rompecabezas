const filas = 6;
const columnas = 6;
const tam = 100;

let piezaSeleccionada = null;
let turns = 0;

window.onload = function() {
    // Crear celdas vacías en el tablero
    for (let r = 0; r < filas; r++) {
        for (let c = 0; c < columnas; c++) {
            let celda = document.createElement("div");
            celda.classList.add("celda");
            celda.dataset.fila = r;
            celda.dataset.col = c;
            celda.dataset.indice = r * columnas + c;
            
            celda.addEventListener("click", function() {
                colocarPiezaEnCelda(this);
            });
            
            document.getElementById("board").appendChild(celda);
        }
    }

    // Crear y mezclar piezas
    let indices = [];
    for (let i = 0; i < filas * columnas; i++) {
        indices.push(i);
    }
    indices = mezclar(indices);

    // Colocar piezas mezcladas al lado derecho
    indices.forEach(indice => {
        let r = Math.floor(indice / columnas);
        let c = indice % columnas;
        crearPieza(indice, r, c, document.getElementById("pieces"));
    });
};

function crearPieza(indice, fila, col, contenedor) {
    let pieza = document.createElement("div");
    pieza.classList.add("pieza");
    pieza.dataset.indice = indice;
    pieza.style.backgroundPosition = `-${col * tam}px -${fila * tam}px`;
    
    pieza.addEventListener("click", function(e) {
        e.stopPropagation();
        seleccionarPieza(this);
    });
    
    contenedor.appendChild(pieza);
    return pieza;
}

function mezclar(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function seleccionarPieza(pieza) {
    // Quitar selección anterior
    document.querySelectorAll(".pieza.seleccionada").forEach(p => p.classList.remove("seleccionada"));
    
    piezaSeleccionada = pieza;
    piezaSeleccionada.classList.add("seleccionada");
    document.getElementById("seleccionado").style.display = "block";
}

function colocarPiezaEnCelda(celdaDestino) {
    if (!piezaSeleccionada) return;
    
    let indiceCelda = parseInt(celdaDestino.dataset.indice);
    let indicePieza = parseInt(piezaSeleccionada.dataset.indice);
    let contenedorOrigen = piezaSeleccionada.parentElement;
    
    // Si hay una pieza en la celda destino, moverla al origen
    if (celdaDestino.children.length > 0) {
        let piezaEnDestino = celdaDestino.children[0];
        contenedorOrigen.appendChild(piezaEnDestino);
        piezaEnDestino.style.width = "100%";
        piezaEnDestino.style.height = "100%";
        piezaEnDestino.style.border = "none";
        actualizarColorCelda(contenedorOrigen, piezaEnDestino);
    }
    
    // Mover la pieza seleccionada a la celda destino
    celdaDestino.appendChild(piezaSeleccionada);
    piezaSeleccionada.style.width = "100%";
    piezaSeleccionada.style.height = "100%";
    piezaSeleccionada.style.border = "none";
    actualizarColorCelda(celdaDestino, piezaSeleccionada);
    
    turns++;
    document.getElementById("turns").textContent = turns;
    
    piezaSeleccionada.classList.remove("seleccionada");
    piezaSeleccionada = null;
    document.getElementById("seleccionado").style.display = "none";
    
    verificarRompecabezasCompleto();
}

function actualizarColorCelda(celda, pieza) {
    let indiceCelda = parseInt(celda.dataset.indice);
    let indicePieza = parseInt(pieza.dataset.indice);
    celda.classList.remove("correcta", "incorrecta");
    
    if (indicePieza === indiceCelda) {
        celda.classList.add("correcta");
    } else {
        celda.classList.add("incorrecta");
    }
}

function verificarRompecabezasCompleto() {
    let celdas = document.getElementById("board").children;
    let todasCorrectas = true;
    
    for (let celda of celdas) {
        if (!celda.classList.contains("correcta")) {
            todasCorrectas = false;
            break;
        }
    }
    
    if (todasCorrectas) {
        setTimeout(function() {
            document.getElementById("winMessage").style.display = "block";
        }, 300);
    }
}

