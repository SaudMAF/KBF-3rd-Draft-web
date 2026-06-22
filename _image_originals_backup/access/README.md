# ZKTeco access-device photos (one or more per product)

Each product card shows a **photo gallery** (main image + thumbnails). Drop one
or several photos per product into this folder; they then get registered in
[`app/solutions/access-security/page.tsx`](../../../app/solutions/access-security/page.tsx)
(the `ACCESS_PHOTOS` map) — or just tell the assistant which files you added and
they'll wire them up.

**Preferred:** product shots on a white/transparent background (JPG, PNG, or WebP).

## Naming: `<id>-<number>.jpg`

### Time Attendance & Access Control
| Product        | Filenames |
|----------------|-----------|
| SpeedFace      | `speedface-1.jpg`, `speedface-2.jpg` … |
| Horus          | `horus-1.jpg` … |
| G4 Pro         | `g4pro-1.jpg` … |
| FaceDepot      | `facedepot-1.jpg` … |
| SA40           | `sa40-1.jpg` … |
| SF300          | `sf300-1.jpg` … |
| UA300          | `ua300-1.jpg` … |
| G4L            | `g4l-1.jpg` … |
| S922           | `s922-1.jpg` … |
| SpeedPalm-V5L  | `speedpalm-1.jpg` … |
| F18            | `f18-1.jpg` … |
| ProFace X[P]   | `profacexp-1.jpg` … |

### Gates & Barriers
| Product          | Filenames |
|------------------|-----------|
| CMP200           | `cmp200-1.jpg` … |
| BGM1000 Series   | `bgm1000-1.jpg` … |
| Plock 2          | `plock2-1.jpg` … |
| SBTL6200         | `sbtl6200-1.jpg` … |
| SBTL6000         | `sbtl6000-1.jpg` … |
| SBTL8000 Series  | `sbtl8000-1.jpg` … |
| FHT2400          | `fht2400-1.jpg` … |
| TS1000 Pro Series| `ts1000-1.jpg` … |
| ZK-D3180V        | `zkd3180-1.jpg` … |

- The **`-1`** photo is the main one shown; `-2`, `-3` … become thumbnails.
- `.jpg`, `.png`, or `.webp` all work — keep the part before the dash-number matching the id above.
- Messy downloaded names are fine — drop them in and tell me; I'll rename and order them.
