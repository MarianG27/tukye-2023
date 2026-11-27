# Audio

Narațiunea este generată live, în browser, cu **Web Speech API** (`speechSynthesis`), folosind o voce românească (`ro-RO`) dacă sistemul o are instalată.
Textele narațiunii se modifică în `js/data.js` → `narration`.

Pentru o voce românească de calitate:
- **Windows / Edge**: vocile „Microsoft Alina / Emil Online (Natural) – Romanian” sunt disponibile automat în Microsoft Edge.
- **Windows**: Setări → Oră și limbă → Vorbire → Adaugă voci → Română.
- **Chrome**: folosește vocile sistemului (și „Google română” pe unele platforme).
- **macOS / iOS**: Setări → Accesibilitate → Conținut rostit → Voci → Română („Ioana”).

Folderul poate găzdui ulterior fișiere audio înregistrate (de ex. o narațiune citită de elev).
