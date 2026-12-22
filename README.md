<p align="center">
  <img src="public/favicon.svg" width="128" height="128" alt="Iron Nest Calculator icon">
</p>
<h1 align="center">Iron Nest Calculator</h1>
<p align="center">An unofficial ballistic calculator for IRON NEST: Heavy Turret Simulator.</p>
<p align="center"><strong>English</strong> &nbsp; <a href="README.es.md">Español</a></p>
<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-16a34a" alt="MIT license"></a>
  <a href="https://github.com/StevenACZ/iron-nest-calculator"><img src="https://img.shields.io/github/stars/StevenACZ/iron-nest-calculator?label=stars&color=f59e0b" alt="GitHub stars"></a>
</p>
<p align="center">
  <a href="https://ironnest.stevenacz.com/"><img src="https://img.shields.io/badge/Open_the_site-2563eb?style=for-the-badge" alt="Open the site"></a>
</p>

<p align="center">
  <img src="docs/images/preview.webp" width="760" alt="The calculator with the elevation for a target at 24.3 km and two shot cards">
</p>

## Features

- **Instant elevation:** type the azimuth and the distance, and the angle appears while you type.
- **Automatic charge:** it picks the lowest charge that reaches the target. Click a higher one to change it.
- **Shot cards:** each shot becomes a paper card, like in the game. Alternate between both guns or send them all to one, and drag cards between them.
- **Volley history:** reset the board and the volley is saved in your browser, grouped by match.
- **English and Spanish,** with no accounts and no tracking.

### Keyboard

| Key                         | What it does                                           |
| --------------------------- | ------------------------------------------------------ |
| `Enter`                     | Goes from azimuth to distance, then logs the shot      |
| `Q`, `E` or the arrows      | Change the powder charge, with a charge button focused |
| `Ctrl + Z` or `Command + Z` | Undoes the last shot                                   |
| `C`                         | Changes the target gun                                 |
| `R`                         | Resets the board and saves the volley                  |
| `Esc`                       | Goes back to the azimuth                               |

## Run it locally

You need [Bun](https://bun.sh/) 1.4.1 or later and Node.js 22.19 or later.

```sh
git clone https://github.com/StevenACZ/iron-nest-calculator.git
cd iron-nest-calculator
bun install --frozen-lockfile
bun run dev
```

It is a static site made with Vue 3, Vite and TypeScript. The ballistic model, commands and structure are in the [development guide](docs/development.md).

## Credits

- [IRON NEST: Heavy Turret Simulator](https://store.steampowered.com/app/2950790/IRON_NEST_Heavy_Turret_Simulator/) is a game by Nick Nieuwoudt and Dominik Latos. More on [Wikipedia](https://en.wikipedia.org/wiki/Iron_Nest) and the [community wiki](https://iron-nest.fandom.com/).
- The ballistic model was checked against the community calculator by [Joe Oakley](https://github.com/JoeOakley52/UNOFFICIAL-Iron-Nest-FCC).

This is an unofficial fan project. It is not affiliated with or endorsed by the developers of IRON NEST, and all game names and trademarks belong to their owners. The calculations are for the video game only.

## License

[MIT](LICENSE)
