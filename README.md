# LinkedIn Logotip - Bezierjeve krivulje (Canvas in SVG)

Spletna stran v jeziku HTML5, ki posnema začetno stran LinkedIn in prikazuje izris uradnega znaka LinkedIn s pomočjo kubičnih Bezierjevih krivulj na platnu `<canvas>` ter z vektorsko značko `<svg>`, skupaj s primerjavo na priloženi originalni sliki.

- **Avtor:** Alen Trošt
- **Razred:** 4.RB
- **Naloga:** Izris znaka s funkcijo `bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)` in značko `<svg>`

---

## Funkcionalnosti

- **HTML5 Canvas (`bezierCurveTo`)**: Znak `in` je izrisan prek funkcije `toBezer(ctx, commands)` z zaporednimi klici `ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)` v koordinatnem prostoru `24 x 24` za vse štiri dele logotipa (`badge`, `iDot`, `iStem`, `nLetter`).
- **HiDPI ostrina platna**: Funkcija `narisiLogotip()` samodejno skalira ločljivost glede na `window.devicePixelRatio` (najmanj `2x`), zato so robovi na Canvasu ostri tudi na zaslonih z visoko gostoto pik.
- **Vektorski izris (`<svg>`)**: Enak nabor koordinat je zapisan z značko `<svg viewBox="0 0 24 24">` in elementi `<path>`.
- **Originalna slika in prekrivanje**: Priložena slika `img/linkedin-original.png` omogoča neposredno primerjavo in prekrivanje z rdečo Bezierjevo obrobo ter drsnikom za prosojnost.
- **Spreminjanje barve**: Izbirnik barv in hitre barvne prednastavitve sproti posodobijo Canvas znak `in` v glavi (`#nav-logo`), nogi (`#footer-logo`), glavnem razdelku (`#hero-logo`) in na kartici Canvas (`#showcase-canvas`), medtem ko `<svg>` ostane v originalni modri barvi.
- **Kontrolne točke in animacija**: Možnost prikaza sidrnih ter kontrolnih točk (podobno kot v orodju Poti v programu GIMP) ter postopne animacije izrisa posameznih delov logotipa.
- **Podatki o avtorju (SweetAlert2)**: Klik na zgornji levi logotip v navigaciji odpre pojavno okno s podatki o avtorju in razredu.

---

## Posnetki zaslona

### 1. Začetni zaslon in glavni logotip

Pristen videz začetne strani LinkedIn z gumbom Continue with Google in glavnim znakom, izrisanim na `<canvas>`.

![Začetni zaslon strani](img/screenshots/hero.png)

### 2. Primerjava: Canvas, SVG, Original in Prekrivanje

Razdelek *LinkedIn Brand Mark* prikazuje štiri vzporedne poglede: Canvas (`bezierCurveTo()`), `<svg>`, priloženo sliko `img/linkedin-original.png` ter prekrivanje za preverjanje natančnosti krivulj.

![Primerjava Canvas, SVG, Original in Prekrivanje](img/screenshots/brand-mark.png)

### 3. Kontrolne točke in spreminjanje barve

Vključen prikaz sidrnih in kontrolnih točk na platnu skupaj z izbrano zeleno barvo znaka `in` na vseh elementih (vključno z glavo in nogo strani).

![Kontrolne točke in sprememba barve](img/screenshots/control-points.png)

### 4. Pojavno okno SweetAlert2

Ob kliku na zgornji levi logotip se prikaže obvestilo s podatki o avtorju.

![Pojavno okno SweetAlert2](img/screenshots/sweetalert.png)

---

## Struktura projekta

```text
LinkedInLogotipBezer/
├── index.html                    # Glavna HTML5 stran
├── README.md                     # Opis projekta in posnetki zaslona
├── style/
│   └── styles.css                # Oblikovanje strani
├── js/
│   └── bezerCurve.js             # Izris z bezierCurveTo(), kontrole in SweetAlert2
└── img/
    ├── linkedin-original.png     # Priložena originalna slika znaka LinkedIn
    └── screenshots/              # Posnetki zaslona za dokumentacijo
        ├── hero.png
        ├── brand-mark.png
        ├── control-points.png
        └── sweetalert.png
```

---

## Zagon

1. Klonirajte ali prenesite repozitorij.
2. Odprite datoteko `index.html` v poljubnem sodobnem spletnem brskalniku.
