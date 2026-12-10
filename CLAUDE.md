# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Il progetto

**Sterrato** è un gioco di guida per il browser, pensato per i tablet in orizzontale. Si guida una macchina da rally rossa, vista da dietro, lungo una strada sterrata ad anello con curve, tornanti, saliscendi, pozze di fango e un guado. Si gioca di giorno o di notte; di notte la strada è illuminata dai fari.

È pubblicato come **PWA** (app web installabile e giocabile offline) su **GitHub Pages**, servita dalla radice del branch `main`.

## Regole di lavoro

- Rispondi all'utente in **italiano**; i **commenti nel codice in inglese**.
- **Nessun passaggio di build e nessuna dipendenza npm.** Il gioco è JavaScript puro su `<canvas>`, tutto in `index.html`. Unica risorsa esterna: il font Google "Russo One".
- La grafica è disegnata da codice (canvas e SVG inline): non aggiungere immagini esterne se non servono.
- Mantieni giocabilità e prestazioni su tablet: controlli touch grandi e multi-touch, niente librerie pesanti.
- **Dopo ogni modifica ai file pubblicati, aumenta `CACHE` in `sw.js`** (`sterrato-v1` → `sterrato-v2`…), altrimenti i tablet con l'app installata restano sulla versione vecchia. Se aggiungi file, aggiungili anche ad `ASSETS` in `sw.js`.

## File

| File | Ruolo |
|---|---|
| `index.html` | Tutto il gioco: HTML dell'interfaccia, CSS, un unico `<script>` racchiuso in `{ }` |
| `manifest.webmanifest` | Manifest PWA (nome, icone, `display: fullscreen`, orientamento orizzontale) |
| `sw.js` | Service worker: precarica la shell dell'app, cache-first per i file propri, cache dei Google Fonts |
| `icons/` | Icone 192/512, maskable 512, apple-touch-icon 180, favicon 32 |
| `.nojekyll` | Disattiva Jekyll su GitHub Pages |
| `README.md` | Istruzioni per pubblicare, installare e aggiornare |

## Come è fatto `index.html`

Il codice è volutamente compatto (funzioni e istruzioni su una riga, nomi brevi): segui lo stesso stile. Il CSS è diviso in più blocchi `<style>`, ognuno subito prima dell'HTML che stila (HUD, comandi, menù).

L'interfaccia è in HTML sopra il canvas:

- **HUD in alto:** velocità (`#spd`), giro (`#lap`), tempo (`#tm`), record (`#best`); pulsanti audio (`#snd`), schermo intero (`#fs`), pausa (`#pz`).
- **Comandi in basso:** GAS `#bG` e FRENO `#bB` a sinistra, frecce `#bL` e `#bR` a destra.
- **Menù / pausa:** overlay `#ov`, con la scelta del percorso `.mode[data-m=giorno|notte]`, il pulsante `#go` e "Torna al menù" `#menu`. Il conto alla rovescia è `#cd`.

Lo script è diviso in sezioni con commenti `// ---------- ... ----------`:

1. **constants:** motore pseudo-3D in stile OutRun:
   - `SEG=200` (lunghezza di un segmento), `RW=1200` (metà larghezza della strada), `CAMH=1000`, `DRAW=220` segmenti visibili;
   - `MAX` (velocità massima), `ACC`, `BRK`, `DEC`, `OFFDEC`, `CENTRI` (forza centrifuga in curva), `PW` (larghezza della macchina in unità di carreggiata);
   - palette dei colori: `LIGHT`, `DARK`, `START`, `WA` e `WB` (acqua), `MUD` (rive fangose), `MD` (fango).
2. **seeded random:** `rnd()` (mulberry32). Con lo stesso seme la disposizione di alberi e sassi è sempre identica. La sequenza è unica e consumata in ordine (sprite della pista, canne del guado, poi `STARS`): aggiungere una chiamata a `rnd()` o cambiare il numero di segmenti rimescola tutto lo scenario che viene dopo.
3. **sprites drawn once:** canvas fuori schermo in `SP`: `pine`, `pine2`, `oak`, `rock`, `bush`, `signR` e `signL` (cartelli di curva), `chevR` e `chevL` (pannelli a frecce dei tornanti), `flag`, `reed` (canne), `ford` (cartello del guado). `SIZE[name] = [larghezza nel mondo, larghezza di collisione]`; collisione `0` significa che la macchina ci passa attraverso.
4. **track:**
   - `road(enter, hold, leave, curve, hill)` aggiunge un tratto: con `curve` positivo la strada gira a destra, con `|curve| >= 7` è un tornante e prende i pannelli a frecce;
   - `hill` è il dislivello in multipli di `SEG`; la somma degli `hill` deve restare **0**, perché la pista è un anello;
   - i cartelli di curva vanno 18 segmenti prima di ogni curva, i pannelli a frecce a +0/+10/+20 dall'inizio del tornante;
   - **guado:** segmenti `F0..F1` (`1000..1024`), su `segs[i].water` (`1` = acqua, `2` = riva fangosa, 3 segmenti per lato). Da `F0-4` a `F1+4` gli sprite casuali vengono tolti e sostituiti da canne, sassi e alberi fissi; il cartello `ford` è a `F0-22`;
   - **fango:** `MUDS = [[inizio, lunghezza], …]`, con forma irregolare in `sg.mL` e `sg.mR`. L'ultima pozza è relativa alla fine (`segs.length-70`), le altre hanno indici assoluti;
   - **attenzione:** il guado e il fango usano indici fissi di segmento. Se allunghi o accorci un tratto *prima* di loro, gli indici vanno ricontrollati.
5. **state:**
   - `pos` (posizione lungo la pista), `px` (posizione laterale: fuori strada quando `|px| > 1`), `speed`;
   - `state` vale `'ready'`, `'count'` o `'run'`; `mode` vale `'giorno'` o `'notte'`;
   - `dirt` è lo sporco di fango sulla macchina, che si lava nel guado;
   - `localStorage`: `sterrato-mode` (ultimo percorso scelto), `sterrato-best` e `sterrato-best-notte` (record). Cambiare queste chiavi fa perdere i record già salvati sui tablet.
6. **update(dt):** passo fisso di 1/60 s. Contiene accelerazione e frenata, forza centrifuga, rallentamento fuori strada, collisioni con gli sprite, guado (velocità limitata), fango (velocità limitata, meno aderenza e sbandate), particelle di polvere, spruzzi d'acqua e fango, e il suono del motore.
   - la fisica usa il segmento sotto la macchina, `seg(pos+PZ)`, non quello della camera;
   - le collisioni si controllano solo fuori strada (`|px| > 1`) e solo con gli sprite di quel segmento: un urto riporta `pos` all'inizio del segmento e la velocità a `MAX/6`;
   - il giro si chiude quando `pos` supera `LEN`; il tachimetro mostra `speed/MAX*160` km/h.
7. **render:**
   - prima lo sfondo (`bg()` di giorno, `bgNight()` di notte con stelle e luna), poi i segmenti dal più vicino al più lontano (`drawSeg`), poi gli sprite dal più lontano al più vicino, infine `car()`;
   - **di notte** strada, sprite e macchina si disegnano sul canvas fuori schermo `layer`. Poi `mask`, costruita in `buildMask()` (buio con il cono dei fari ritagliato), viene applicata in `source-atop`; infine si copia `layer` sul canvas principale e `nightLights()` aggiunge il bagliore delle luci posteriori;
   - `ctx` è una variabile che punta al canvas principale o a `layer`;
   - la forma del cono dei fari si regola in `buildMask()`: `y0` è il punto di partenza, `y1` l'orizzonte. La maschera dipende dalle dimensioni del canvas e viene ricostruita solo in `resize()`;
   - `car()` salva la sua geometria in `CG`, che `nightLights()` usa per posizionare le luci: le due funzioni vanno tenute allineate.
8. **audio:** oscillatore a dente di sega con filtro passa-basso, che parte al primo tocco.
9. **input:** pointer events con `setPointerCapture`, per il multi-touch; da tastiera frecce o WASD, spazio per frenare, P o Esc per la pausa.
   - **sterzo con l'inclinazione:** pulsante `#tiltB` nel menù, visibile solo su dispositivi touch (`canTilt`), salvato in `localStorage` come `sterrato-tilt`. Da `deviceorientation` (`beta`, `gamma` e `screen.orientation.angle`) si calcola quanto l'asse orizzontale dello schermo scende sotto l'orizzonte: zona morta `TILTDZ`, sterzata piena a `TILTMAX` gradi. Così funziona sia col tablet dritto sia appoggiato in piano;
   - `steerT` è il valore grezzo, `steerS` quello smussato in `update()`; le frecce e i tasti hanno la precedenza. La classe `tilt` sul `body` nasconde `#bL`/`#bR`, ma solo dopo il primo evento del sensore (`tiltOK`);
   - su iOS `DeviceOrientationEvent.requestPermission()` va chiamato in un gesto dell'utente: lo fa `askTilt()`, al tocco di `#tiltB` e di `#go`.
10. **loop:** `requestAnimationFrame` con accumulatore a passo fisso; registrazione del service worker.

## Provare in locale

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Non ci sono test né lint: si verifica giocando nel browser (meglio anche in emulazione tablet, orizzontale e touch).

Il service worker funziona solo su `localhost` o `https`. **Attenzione:** è cache-first, quindi anche su `localhost` dopo il primo caricamento le modifiche a `index.html` non si vedono. Durante lo sviluppo attiva "Update on reload" / "Bypass for network" nel pannello Application → Service Workers dei DevTools, oppure togli la registrazione del service worker.

Per controllare un tratto preciso della pista durante lo sviluppo, cambia temporaneamente il `pos=0` nel gestore del pulsante `#go` (per esempio `pos=975*SEG` per partire poco prima del guado), poi rimettilo com'era.

## Idee per sviluppi futuri

Avversari da sorpassare, gara con un numero fisso di giri e traguardo, pioggia o neve, altri percorsi, classifica dei tempi.
