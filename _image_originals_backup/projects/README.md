# Project / client logos

Drop the official logo for each client/project into this folder, then it
replaces the placeholder monogram on the **Projects** page (and the home-page
clients strip) automatically once registered in
[`components/logos.tsx`](../../../components/logos.tsx) (the `LOGO_FILES` map) —
or just tell the assistant which files you added and they'll be wired up.

**Preferred:** SVG (sharp at any size). PNG/WebP with a transparent background
also work.

## File names to use (one per client)

### Government & Public Sector
| Logo id          | Suggested filename   | Entity                          |
|------------------|----------------------|---------------------------------|
| `mod`            | `mod.svg`            | Ministry of Defense             |
| `crown-prince`   | `crown-prince.svg`   | Diwan of HH the Crown Prince    |
| `municipality`   | `municipality.svg`   | Kuwait Municipality             |
| `national-guard` | `national-guard.svg` | Kuwait National Guard           |
| `mew`            | `mew.svg`            | Ministry of Electricity & Water |
| `sab`            | `sab.svg`            | State Audit Bureau              |
| `moj`            | `moj.svg`            | Ministry of Justice             |

### Energy & Industrial
| Logo id   | Suggested filename | Entity                |
|-----------|--------------------|-----------------------|
| `koc`     | `koc.svg`          | Kuwait Oil Company    |
| `equate`  | `equate.svg`       | EQUATE                |
| `kotc`    | `kotc.svg`         | Kuwait Oil Tanker Co. |
| `babtain` | `babtain.svg`      | Al-Babtain Group      |

### Banking & Finance
| Logo id    | Suggested filename | Entity                          |
|------------|--------------------|---------------------------------|
| `altijari` | `altijari.svg`     | Al-Tijari (Commercial Bank KW)  |

### Telecommunications
| Logo id    | Suggested filename | Entity   |
|------------|--------------------|----------|
| `zain`     | `zain.svg`         | Zain     |
| `ooredoo`  | `ooredoo.svg`      | Ooredoo  |

### Private Sector & Retail
| Logo id      | Suggested filename | Entity             |
|--------------|--------------------|--------------------|
| `tamdeen`    | `tamdeen.svg`      | Tamdeen Group      |
| `automak`    | `automak.svg`      | Automak Automotive |
| `hertz`      | `hertz.svg`        | Hertz Kuwait       |
| `alessa`     | `alessa.svg`       | Al-Essa Medical    |
| `ikea`       | `ikea.svg`         | IKEA               |
| `oxygengym`  | `oxygengym.svg`    | Oxygen Gym         |

- `.svg`, `.png`, or `.webp` all work — keep the name before the dot matching the id.
- Messy downloaded names are fine — drop them in and tell me; I'll rename and wire them up.
