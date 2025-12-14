Aventura Heroica

## Descripción General

**Aventura Heroica** es un juego interactivo desarrollado para simular un movimiento de tablero sobre una cuadrícula de 10x10, utilizando JavaScript puro para la lógica, el manejo del DOM y la persistencia de datos (récords).

El objetivo del jugador es llevar al héroe, desde la posición inicial (`f0c0`), hasta el cofre en la esquina opuesta (`f9c9`) en el menor número de tiradas posible.

## Cómo Jugar y Acceder al Proyecto

### 1. Requisitos

El proyecto solo requiere un navegador web moderno (Chrome, Firefox, etc.).

### 2. Acceso al Juego

El juego puede ser ejecutado de dos maneras:

* **Localmente:** Abra el archivo `index.html` directamente en su navegador.
* **En GitHub Pages: https://ireypra.github.io/Aventura-Heroica/

---

## 🛠️ Estructura y Funcionamiento del Código

### Flujo del Juego y Funciones Principales

1.  **Inicio y Validación:** La función `validarNombre()` se encarga de aplicar los requisitos de seguridad al *input* (longitud mínima de 4 caracteres y solo letras) antes de habilitar el botón "Jugar".
2.  **Generación del Tablero:** La función `generarTablero()` construye la cuadrícula de 10x10 dinámicamente, asignando IDs únicos (`fXc Y`) a cada celda para facilitar la identificación de coordenadas.
3.  **Mecánica de Movimiento:**
    * `tirarDado()` genera el número de pasos y llama a `resaltarMovimientosPosibles()`.
    * `resaltarMovimientosPosibles()` calcula y marca las celdas de destino válidas (resaltado rojo y `click` habilitado).
    * `moverHeroe()` ejecuta el movimiento, utilizando `celda.removeChild()` y `celda.appendChild()` para reubicar la imagen del héroe de forma eficiente.
4.  **Control de Turno:** La función `limpiarMovimientosPosibles()` asegura que, tras cada movimiento, los *event listeners* de las celdas anteriores se eliminen para evitar movimientos inválidos o errores lógicos.
