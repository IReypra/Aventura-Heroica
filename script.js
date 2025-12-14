'use strict'

window.onload = inicio;


function inicio() {
    // variables globales
    let nombreJugador = "";
    let tiradas = 0;
    let pasosDados = 0;

    // pantalla inicio
    function pantallaInicio() {
        function crearTitulo() {
            const h1 = document.createElement("h1");
            h1.textContent = "Aventura Heroica";
            document.body.appendChild(h1);
        }

    function crearFormulario() {
        const div = document.createElement("div");

        const input = document.createElement("input");
        input.type = "text";
        input.id = "idNombre";
        input.placeholder = "Introduce tu nombre";

        const boton = document.createElement("button");
        boton.textContent = "Introducir nombre";
        boton.addEventListener("click", validarNombre); // hace las 2 validaciones

        const mensaje = document.createElement("p");
        mensaje.id = "idMensaje";

        div.appendChild(input);
        div.appendChild(boton);
        div.appendChild(mensaje);

        document.body.appendChild(div);
    }

    function crearBotonJugar() {
        const saludo = document.createElement("h2");
        saludo.id = "idSaludo";
        document.body.appendChild(saludo);

        const botonJugar = document.createElement("button");
        botonJugar.textContent = "Jugar";
        botonJugar.id = "btnJugar";
        botonJugar.disabled = true; // deshabilitado hasta que el nombre sea validado dentro de otra funcion

        botonJugar.addEventListener("click", iniciarJuego);

        document.body.appendChild(botonJugar);
    }

    crearTitulo();
    crearFormulario();
    crearBotonJugar();

    }

    // validar nombre
    function validarNombre() {
        const input = document.getElementById("idNombre");
        const mensaje = document.getElementById("idMensaje");
        const botonJugar = document.getElementById("btnJugar");

        const nombre = input.value.trim(); // eliminar espacios en blanco al inicio y al final aunque tambien funciona el bucle for de abajo

        if (nombre.length < 4) {
            mensaje.textContent = "El nombre debe tener 4 o mas letras";
            return; // Salir de la funcion si el nombre es demasiado corto pidiendo otro nombre
        }

        for (let i = 0; i < nombre.length; i++) {
            if (!isNaN(nombre[i])) {
                mensaje.textContent = "Numeros no permitidos";
                return; // Salir de la funcion si el nombre contiene numeros pidiendo otro nombre
            }
        }

        // Nombre valido
        nombreJugador = nombre;
        mensaje.textContent = "";
        document.getElementById("idSaludo").textContent = "A luchar héroe: " + nombreJugador;
        botonJugar.disabled = false; // por ultimo habilitar el boton jugar
    }
    // zona de juego
    function crearZonaJuego() {
        const div = document.createElement("div");
        div.id = "idJuego";

        const dado = document.createElement("img");
        dado.id = "idDado";
        dado.src = "img/6.png";
        dado.alt = "Dado";

        const botonDado = document.createElement("button");
        botonDado.textContent = "Tirar dado";
        botonDado.id = "btnDado";
        botonDado.addEventListener("click", tirarDado);

        const p = document.createElement("p");
        p.id = "idContador";
        p.textContent = "Tiradas: 0";

        div.appendChild(dado);
        div.appendChild(botonDado);
        div.appendChild(p);

        document.body.appendChild(div);
    }

    function generarTablero() {
        const tabla = document.createElement("table");
        tabla.id = "idTablero";
        let contadorID = 1; // para asignar IDs unicos
        
        for (let f = 0; f < 10; f++) {
            const fila = document.createElement("tr");

            for (let c = 0; c < 10; c++) {
                const celda = document.createElement("td");
                celda.id = "f" + f + "c" + c; // f0c0 a f9c9
                    
                // Heroe
                if (f === 0 && c === 0) { // posicion inicial del heroe 0,0
                    const imgHeroe = document.createElement("img");
                    imgHeroe.src = "img/heroe.png";
                    imgHeroe.id = "idHeroe"; // ID fijo para localizar el heroe en la funcion moverHeroe
                    imgHeroe.alt = "Heroe";

                    celda.appendChild(imgHeroe);
                }

                // Cofre
                if (f === 9 && c === 9) { // posicion del cofre 9,9
                    const imgCofre = document.createElement("img");
                    imgCofre.src = "img/recompensa.png";
                    imgCofre.id = "idCofre";
                    imgCofre.alt = "Cofre";

                    celda.appendChild(imgCofre);
                }
                contadorID++;
                fila.appendChild(celda);
            }
            tabla.appendChild(fila);
        }
        document.body.appendChild(tabla);
    }

    function iniciarJuego() {
        document.getElementById("btnJugar").remove(); // eliminar boton jugar y generar zona de juego y tablero
        crearZonaJuego();
        generarTablero();
    }

    function tirarDado() {
        const botonDado = document.getElementById("btnDado"); 

        const numero = Math.floor(Math.random() * 6) + 1;
        tiradas++; // contador de tiradas para el record final
        pasosDados = numero; 
        
        document.getElementById("idContador").textContent = "Tiradas: " + tiradas;

        document.getElementById("idDado").src = "img/" + pasosDados + ".png";

        if (botonDado) { // deshabilitar el boton dado hasta que se mueva el heroe
            botonDado.disabled = true; 
        }
        
        resaltarMovimientosPosibles(pasosDados);
    }

    function extraerCoordenadas(idCelda) {
        // lee el primer digito despues de f
        const f = parseInt(idCelda.substring(1, 2)); 
        
        // lee el primer digito despues de c
        const c = parseInt(idCelda.substring(3, 4));
        
        return { 
            fila: f, columna: c 
        };
    }

    // resaltar las 4 celdas posibles (Arriba, Abajo, Izquierda, Derecha).
    function resaltarMovimientosPosibles(pasos) {
        
        // posicion de el heroe inicial
        let heroeFila = 0;
        let heroeColumna = 0;

        const heroeImg = document.getElementById("idHeroe");
        if (heroeImg) { // si el heroe existe en el DOM obtiene su celda padre
            const celdaActual = heroeImg.parentNode; 
            
            // sacar fila y columna de la celda actual del heroe
            const coordenada = extraerCoordenadas(celdaActual.id);
            heroeFila = coordenada.fila; 
            heroeColumna = coordenada.columna; 
        }

        // Derecha (Columna + pasos)
        const fDerecha = heroeFila;
        const cDerecha = heroeColumna + pasos;
        
        // si el movimiento esta dentro del limite derecho del tablero:
        if (cDerecha < 10) { 
            const idCelda = "f" + fDerecha + "c" + cDerecha;
            const celda = document.getElementById(idCelda); 
            
            if (celda) {
                celda.classList.add("movimiento-posible");
                celda.addEventListener("click", function() {
                    // funcion de movimiento
                    moverHeroe(fDerecha, cDerecha);
                });
            }
        }

        // Izquierda (Columna - pasos)

        const fIzquierda = heroeFila;
        const cIzquierda = heroeColumna - pasos;
        
        // si el movimiento esta dentro del limite izquiedo del tablero:
        if (cIzquierda >= 0) {
            const idCelda = "f" + fIzquierda + "c" + cIzquierda;
            const celda = document.getElementById(idCelda); 

            if (celda) {
                celda.classList.add("movimiento-posible");
                celda.addEventListener("click", function() {
                    // funcion de movimiento
                    moverHeroe(fIzquierda, cIzquierda);
                });
            }
        }

        // Abajo (Fila + pasos)

        const fAbajo = heroeFila + pasos;
        const cAbajo = heroeColumna;
        
        // si el movimiento esta dentro del limite inferior del tablero:
        if (fAbajo < 10) {
            const idCelda = "f" + fAbajo + "c" + cAbajo;
            const celda = document.getElementById(idCelda); 

            if (celda) {
                celda.classList.add("movimiento-posible");
                celda.addEventListener("click", function() {
                    // funcion de movimiento
                    moverHeroe(fAbajo, cAbajo);
                });
            }
        }

        // Arriba(Fila - pasos)

        const fArriba = heroeFila - pasos;
        const cArriba = heroeColumna;
        
        // si el movimiento esta dentro del limite superior del tablero:
        if (fArriba >= 0) {
            const idCelda = "f" + fArriba + "c" + cArriba;
            const celda = document.getElementById(idCelda); 

            if (celda) {
                celda.classList.add("movimiento-posible");
                celda.addEventListener("click", function() {
                    // funcion de movimiento
                    moverHeroe(fArriba, cArriba);
                });
            }
        }
    }

    function limpiarMovimientosPosibles() {
        // Recorre todas las celdas (f0c0 hasta f9c9)
        for (let f = 0; f < 10; f++) {
            for (let c = 0; c < 10; c++) {
                
                const idCelda = "f" + f + "c" + c;
                const celda = document.getElementById(idCelda); 
                
                if (celda && celda.classList.contains("movimiento-posible")) { // doble comprobacion: que la celda exista (ya se comprueba en los ifs de resaltar) y que tenga la clase
                    
                    // quitar la clase CSS (elimina el borde rojo)
                    celda.classList.remove("movimiento-posible");
                    
                    // eliminar el EventListener
                    const celdaUsada = celda;
                    const celdaNueva = celdaUsada.cloneNode(true); // Necesito el clone, por utiliar funcion anonima en el event listener de la celda
                    celdaUsada.parentNode.replaceChild(celdaNueva, celdaUsada);
                }
            }
        }
    }

    function moverHeroe(nuevaF, nuevaC) {
        // Antes de mover, debemos quitar los bordes rojos y los listeners de las celdas.
        limpiarMovimientosPosibles();
        
        // localizar el heroe antes de moverlo
        const imgHeroe = document.getElementById("idHeroe");
        const celdaAnterior = imgHeroe.parentNode;

        // heroe se quita de su celda actual
        celdaAnterior.removeChild(imgHeroe);
            
        // determinar el ID de la celda nueva y obtener el elemento TD
        const idCeldaNueva = "f" + nuevaF + "c" + nuevaC;
        const celdaNueva = document.getElementById(idCeldaNueva);
            
        // poner el heroe en la nueva celda
        celdaNueva.appendChild(imgHeroe);
        
        // en caso de victoria
        if (nuevaF === 9 && nuevaC === 9) { 
            finalizarJuego();
            return; // Salimos de la funcion si el juego ha terminado
        }

        // si el juego no termina, el turno ha finalizado y el dado se habilita de nuevo
        const botonDado = document.getElementById("btnDado");
        if (botonDado) {
             botonDado.disabled = false;
        }
    }

    function finalizarJuego() {
        const botonDado = document.getElementById("btnDado");
        if (botonDado) {
            botonDado.disabled = true; // Deshabilitar el dado permanentemente
        }
        
        const vRecordTiradas = "recordTiradas"; 
        
        // Obtener el record almacenado o usar un numero muy alto si no existe.
        const recordAlmacenado = localStorage.getItem(vRecordTiradas);
        let record;
        if (recordAlmacenado === null) {
            record = 100000; // El record inicial es un numero muy alto
        } else {
            record = parseInt(recordAlmacenado);
        }

        let mensajeVictoria = "";

        // Comparar las tiradas actuales con el record del buscador
        if (tiradas < record) {
            localStorage.setItem(vRecordTiradas, tiradas);
            mensajeVictoria = "¡VICTORIA, HEROE " + nombreJugador + "!!\n¡NUEVO RÉCORD! Lo has conseguido en solo " + tiradas + " tiradas.";
        } else {
            mensajeVictoria = "¡VICTORIA, HEROE " + nombreJugador + "!\nGanaste en " + tiradas + " tiradas. Record no superado, el actual record es " + record + ".";
        }

        alert(mensajeVictoria); 
    }
    pantallaInicio();
}