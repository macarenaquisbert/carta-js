# Generador de Carta de Póker

Este proyecto genera una **carta de póker aleatoria** cada vez que se recarga la página.

La carta muestra:

* Un **número o letra** (A, 2–10, J, Q, K)
* Un **palo** (corazón, diamante, trébol o pica)

El proyecto fue realizado con **HTML, CSS y JavaScript**.

---

## Como funciona

El programa usa **dos funciones**:

### `generarCarta()`

Genera un número y un palo aleatorio usando arrays y `Math.random()`.

### `mostrarCarta(numero, palo)`

Recibe esos valores y los muestra en la carta usando `querySelector()` para modificar el HTML.

---

## Resultado

Cada vez que se recarga la página aparece una **carta diferente**.
