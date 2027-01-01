# ![SongDrive Logo Title](./.github/logo.png)

[![Release](https://img.shields.io/github/v/tag/devmount/SongDrive.svg?label=release&color=88b544&style=flat-square)](https://github.com/devmount/SongDrive/releases)
[![Last Updated](https://img.shields.io/github/last-commit/devmount/SongDrive?label=updated&color=88b544&style=flat-square)](https://github.com/devmount/SongDrive/commits/main)
[![License](https://img.shields.io/badge/license-MIT-88b544.svg?style=flat-square)](./LICENSE)
[![Contribution Guidelines](https://img.shields.io/badge/contributions-welcome-88b544.svg?style=flat-square)](./.github/CONTRIBUTING.md)

A song management web application to store, sync and present songs and setlists, based on [Vue.js](//vuejs.org) and [Amberbase](https://github.com/amberbase/amberbase). Head over to the docs ([EN](https://github.com/devmount/SongDrive/blob/main/frontend/src/docs/docs.en.md), [DE](https://github.com/devmount/SongDrive/blob/main/frontend/src/docs/docs.de.md)) for more information about SongDrive and how to get started.

## Preview

This is what the SongDrive Dashboard looks like.

![20230725_songdrive_dashboard](https://github.com/devmount/SongDrive/assets/5441654/94df7e1a-3c65-460e-817d-24c1783e7685)

## Features

- Create and edit songtexts with chords using a [simple syntax](https://github.com/devmount/SongDrive/blob/main/frontend/src/docs/docs.en.md#song-syntax)
- Show single songs with a lot of tools or in a viewport optimized fullscreen view
- Maintain song translations and switch song languages with a single click
- Live-search through songs and setlists or filter by tags and by key
- Live-transpose song key or save transposed songs on setlists
- Create public or private setlists and rearrange songs with simple drag and drop
- Add slides with custom text to setlists, e.g. for announcements or readings
- Present setlists for on-stage performance with device synchronization
- Export songs and setlists as PDF, plain text or for SongBeamer, OpenLP and OpenLyrics
- Copy setlists as plain text, Markdown or Slack formatted
- Report the songs of a setlist to CCLI
- Use hotkeys for almost anything (hotkey cheatsheet included)
- Analyze general, setlist and user specific stats
- UI supports multiple languages (currently: EN, DE)

## Code structure

SongDrive is divided into frontend and backend. The backend serves the API as well as the built frontend, and the frontend build uses type definitions from the built backend. So always build the backend first. You can find documentation in the corresponding directory:

- [Backend docs](./backend/README.md) (setup, configuration and deployment)
- [Frontend docs](./frontend/README.md)

## License

This project is licensed under the [MIT License](./LICENSE).

---

SongDrive is completely free to use. If it's useful for you and you enjoy it, please consider [contributing](./.github/CONTRIBUTING.md), [sponsoring me](https://github.com/sponsors/devmount) or [donating via Paypal](https://paypal.me/devmount) to support further development. 💚
