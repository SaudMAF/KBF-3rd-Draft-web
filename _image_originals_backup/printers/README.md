# Evolis card-printer photos (one or more per printer)

Each printer card shows a **photo gallery**: a large image plus clickable
thumbnails to flip through the other shots. Drop one *or several* photos per
printer into this folder, then they're registered in
[`app/solutions/card-printers/page.tsx`](../../../app/solutions/card-printers/page.tsx)
(the `PRINTER_PHOTOS` map) — or just tell the assistant which files you added.

**Preferred:** product shots on a white/transparent background (JPG, PNG, or WebP).

## Naming: `<printer>-<number>.jpg`

Use the printer's id, a dash, then a number for the order they appear:

| Printer card     | Filenames (add as many as you like) |
|------------------|-------------------------------------|
| Evolis Agilia    | `agilia-1.jpg`, `agilia-2.jpg`, `agilia-3.jpg` … |
| Evolis Primacy 2 | `primacy2-1.jpg`, `primacy2-2.jpg` … |
| Evolis Zenius 2  | `zenius-1.jpg`, `zenius-2.jpg` … |
| Evolis Badgy     | `badgy200-1.jpg`, `badgy200-2.jpg` … |
| Evolis KC Prime  | `kcprime-1.jpg`, `kcprime-2.jpg` … |
| Evolis Elypso    | `elypso-1.jpg`, `elypso-2.jpg` … |

- The **first** number (`-1`) is the main photo shown by default.
- `.jpg`, `.png`, or `.webp` all work.
- Messy downloaded names are fine — drop them in and tell me; I'll rename and order them.
