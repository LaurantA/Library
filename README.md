# Library

A personal library: shelves, map, quotes, journal, cabinet and figures. Plain files, no build step. Open `index.html` through any web server, or through GitHub Pages.

## Where things are kept

Nothing personal is in this folder. Books, quotes, journal and cabinet live in the browser (`localStorage`, key `laurants-library`), photographs in the browser's own database (`indexedDB`, `laurants-library`). The only other copy is the backup you save: a `.zip` holding `bibliotheca.json` and the photographs.

**Never commit a backup.** `.gitignore` turns away `.zip` files, `bibliotheca*.json` and `media/`.

Photographs are made smaller when they are added or restored: 3000 pixels on the long side, with a small copy for the overview. Keep the originals elsewhere if you need them.

## Several devices

“Several devices”, at the foot of the shelves, connects a device with a **private** GitHub repository of your own. It holds what a backup holds: `bibliotheca.json` and `media/`. “Update” fetches what is new, brings it together with what was changed here, and sends the result back. The app refuses a repository that is public.

The key (a fine-grained token for that one repository, “Contents: Read and write”) is kept in the browser and is never part of a backup or of this repository.

## How it is laid out

| Folder | What it holds |
| --- | --- |
| `js/core/template.js` | Turns the page templates into React elements |
| `js/core/foundation.js` | Colours, sizes and layout of the volumes, words for numbers |
| `js/core/places.js` | The places the map knows from the start |
| `js/core/store.js` | The library itself: reading, saving, and what each page gets and gives back |
| `js/core/books.js` | The search for a book, used wherever a page asks for one |
| `js/core/glide.js` | The movement when something opens beneath a shelf |
| `js/core/images.js` | Photographs |
| `js/core/backup.js` | Backup, restore, catalogue as text |
| `js/core/merge.js` | Brings two versions of the library together |
| `js/core/sync.js`, `js/core/devices.js` | Several devices, by way of a private repository, and the screens for it |
| `js/core/shell.js` | Pages, first visit, notices |
| `js/pages/` | One file for each page: its styles, template and behaviour |
| `vendor/`, `fonts/` | React, fflate and EB Garamond, so that nothing is loaded from elsewhere |

Backups made by the earlier app open here, and backups made here open in the earlier app.

## The earlier app

The library as it was until December 2026, with the atlases, Studia and Biblia, is in `previous/` and still works at that address. It keeps its own copy of the catalogue in the browser: what is changed in one app does not appear in the other, except through a backup.
