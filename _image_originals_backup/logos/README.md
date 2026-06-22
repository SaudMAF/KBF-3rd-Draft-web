# Official partner & client logos

Drop the **official logo files** for each partner/client into this folder, then
register them in [`components/logos.tsx`](../../../components/logos.tsx) (the
`LOGO_FILES` map). Once registered, the real logo replaces the placeholder
monogram automatically. Until then, the monogram badge is shown.

**Preferred format:** SVG (sharp at any size). PNG/WebP with a transparent
background also work.

## File names to use (one per partner/client)

### Partners
| Logo id     | Suggested filename     | Company            |
|-------------|------------------------|--------------------|
| `evolis`    | `evolis.svg`           | Evolis             |
| `zkteco`    | `zkteco.svg`           | ZKTeco             |
| `teltonika` | `teltonika.svg`        | Teltonika          |
| `ruptela`   | `ruptela.svg`          | Ruptela            |
| `panashi`   | `panashi.svg`          | Panashi            |

### Clients — Government & Public Sector
| Logo id          | Suggested filename       | Entity                          |
|------------------|--------------------------|---------------------------------|
| `mod`            | `mod.svg`                | Ministry of Defense             |
| `crown-prince`   | `crown-prince.svg`       | Diwan of HH the Crown Prince    |
| `municipality`   | `municipality.svg`       | Kuwait Municipality             |
| `national-guard` | `national-guard.svg`     | Kuwait National Guard           |
| `mew`            | `mew.svg`                | Ministry of Electricity & Water |
| `sab`            | `sab.svg`                | State Audit Bureau              |
| `moj`            | `moj.svg`                | Ministry of Justice             |

### Clients — Energy & Industrial
| Logo id    | Suggested filename | Entity                 |
|------------|--------------------|------------------------|
| `koc`      | `koc.svg`          | Kuwait Oil Company     |
| `equate`   | `equate.svg`       | EQUATE                 |
| `kotc`     | `kotc.svg`         | Kuwait Oil Tanker Co.  |
| `babtain`  | `babtain.svg`      | Al-Babtain Group       |

### Clients — Banking & Finance
| Logo id    | Suggested filename | Entity                          |
|------------|--------------------|---------------------------------|
| `altijari` | `altijari.svg`     | Al-Tijari (Commercial Bank KW)  |

### Clients — Private Sector & Retail
| Logo id    | Suggested filename | Entity            |
|------------|--------------------|-------------------|
| `tamdeen`  | `tamdeen.svg`      | Tamdeen Group     |
| `automak`  | `automak.svg`      | Automak Automotive|
| `hertz`    | `hertz.svg`        | Hertz Kuwait      |
| `alessa`   | `alessa.svg`       | Al-Essa Medical   |

## After adding files

Open `components/logos.tsx` and add an entry to `LOGO_FILES` for each file, e.g.:

```ts
export const LOGO_FILES: Record<string, string> = {
  evolis: "/assets/logos/evolis.svg",
  koc:    "/assets/logos/koc.png",
  // ...
};
```

(Or just tell the coding assistant which files you've added and it will wire them up.)
