<p align="center">
  <img src="public/favicon.svg" width="128" height="128" alt="Icono de Iron Nest Calculator">
</p>
<h1 align="center">Iron Nest Calculator</h1>
<p align="center">Una calculadora balística no oficial para IRON NEST: Heavy Turret Simulator.</p>
<p align="center"><a href="README.md">English</a> &nbsp; <strong>Español</strong></p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-16a34a" alt="Licencia MIT"></a>
  <a href="https://github.com/StevenACZ/iron-nest-calculator"><img src="https://img.shields.io/github/stars/StevenACZ/iron-nest-calculator?label=estrellas&color=f59e0b" alt="Estrellas en GitHub"></a>
</p>
<p align="center">
  <a href="https://ironnest.stevenacz.com/"><img src="https://img.shields.io/badge/Abrir_el_sitio-2563eb?style=for-the-badge" alt="Abrir el sitio"></a>
</p>

<p align="center">
  <img src="docs/images/preview.webp" width="760" alt="La calculadora con la elevación para un objetivo a 24.3 km y dos tarjetas de disparo">
</p>

## Funciones

- **Elevación al instante:** escribe el azimut y la distancia, y el ángulo aparece mientras escribes.
- **Carga automática:** elige la carga más baja que alcanza el objetivo. Haz clic en una mayor para cambiarla.
- **Tarjetas de disparo:** cada disparo se vuelve una tarjeta de papel, como en el juego. Alterna entre los dos cañones o envía todo a uno, y arrastra tarjetas entre ellos.
- **Historial de salvas:** reinicia el tablero y la salva queda guardada en tu navegador, agrupada por partida.
- **Inglés y español,** sin cuentas y sin rastreo.

### Teclado

| Tecla                      | Qué hace                                                    |
| -------------------------- | ----------------------------------------------------------- |
| `Enter`                    | Pasa del azimut a la distancia y luego registra el disparo  |
| `Q`, `E` o las flechas     | Cambian la carga de pólvora, con un botón de carga enfocado |
| `Ctrl + Z` o `Command + Z` | Deshace el último disparo                                   |
| `C`                        | Cambia el cañón de destino                                  |
| `R`                        | Reinicia el tablero y guarda la salva                       |
| `Esc`                      | Vuelve al azimut                                            |

## Correrlo en tu equipo

Necesitas [Bun](https://bun.sh/) 1.4.1 o posterior y Node.js 22.19 o posterior.

```sh
git clone https://github.com/StevenACZ/iron-nest-calculator.git
cd iron-nest-calculator
bun install --frozen-lockfile
bun run dev
```

Es un sitio estático hecho con Vue 3, Vite y TypeScript. El modelo balístico, los comandos y la estructura están en la [guía de desarrollo](docs/development.md) (en inglés).

## Créditos

- [IRON NEST: Heavy Turret Simulator](https://store.steampowered.com/app/2950790/IRON_NEST_Heavy_Turret_Simulator/) es un juego de Nick Nieuwoudt y Dominik Latos. Más en [Wikipedia](https://en.wikipedia.org/wiki/Iron_Nest) y en la [wiki de la comunidad](https://iron-nest.fandom.com/).
- El modelo balístico se comprobó con la calculadora comunitaria de [Joe Oakley](https://github.com/JoeOakley52/UNOFFICIAL-Iron-Nest-FCC).

Este es un proyecto de fans, no oficial. No está afiliado a los desarrolladores de IRON NEST ni cuenta con su respaldo, y todos los nombres y marcas del juego pertenecen a sus dueños. Los cálculos son solo para el videojuego.

## Licencia

[MIT](LICENSE)
