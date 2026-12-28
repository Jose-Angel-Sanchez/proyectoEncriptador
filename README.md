# Encriptador de texto

Encripta y desencripta mensajes cambiando cada vocal por una clave. Es el primer reto del programa Alura ONE.

Sitio: https://jose-angel-sanchez.github.io/proyectoEncriptador/

| Vocal | Clave |
| --- | --- |
| a | ai |
| e | enter |
| i | imes |
| o | ober |
| u | ufat |

Es una sustitución con fines de aprendizaje, no un cifrado seguro.

## Qué hace

- Resalta en el resultado las vocales que cambiaron.
- Avisa qué caracteres no se pueden usar y los corrige con un botón.
- Copia el resultado al portapapeles.
- Tiene tema claro y oscuro.

## Estructura

- `js/cipher.js`: reglas y funciones puras de encriptado, desencriptado y validación.
- `js/app.js`: formulario y resultado.
- `js/color-mode.js`, `js/toast.js` y `css/theme.css`: piezas reutilizables sobre Bootstrap 5.3.
- `tests/cipher.test.js`: pruebas de las reglas.

## Uso local

```bash
npx serve .
node --test
```
