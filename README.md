# TURKEY 2023 — When the Earth Shook

Documentar digital interactiv (în limba română) despre cutremurele din Turcia din 6 februarie 2023.
8 pagini, hărți interactive (Leaflet), grafice (Chart.js), animații SVG, fotografii reale (Wikimedia Commons) și narațiune audio (Web Speech API).

## Rulare locală
Deschide `index.html` direct în browser, sau (recomandat) pornește un server local din acest folder:

```
npx serve .
```
sau
```
python -m http.server 8000
```

Conexiunea la internet este necesară pentru fonturi, hărți, grafice și fotografii (încărcate de pe Wikimedia).
Pentru fotografii locale: rulează `assets/images/download-images.ps1` și setează `USE_LOCAL_IMAGES = true` în `js/data.js`.

## Publicare pe GitHub Pages
1. Creează un repository nou și încarcă tot conținutul folderului `turkey-earthquake/`.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `root`.
3. Site-ul va fi disponibil la `https://<utilizator>.github.io/<repository>/`.

## Comenzi
| Tastă | Acțiune |
|---|---|
| ← / → | pagina anterioară / următoare |
| 1–8 | salt direct la pagină |
| Home / End | prima / ultima pagină |
| F | ecran complet |
| N | pornește / oprește narațiunea |

Pe mobil: swipe stânga/dreapta.

## Structură
```
index.html
css/style.css
js/data.js         ← tot conținutul: texte, narațiune, date, surse, fotografii
js/navigation.js   ← slide-uri, tastatură, swipe, progres, fullscreen
js/voice.js        ← narațiune Web Speech API
js/animations.js   ← seismograf, diagrama cutremurului, contoare, parallax
js/main.js         ← hărți, grafice, cronologii, legarea componentelor
assets/images/     ← script pentru descărcarea fotografiilor
assets/icons/      ← favicon
assets/audio/      ← informații despre voce
```

## Surse principale
USGS · World Bank (GRADA, 27 feb. 2023) · AFAD · UNDP · Copernicus EMS (EMSR648) · NASA Earth Observatory.
Toate fotografiile: Wikimedia Commons, domeniu public sau CC BY / CC BY-SA, cu atribuire în pagina 8.
