# Idee per nuovi percorsi

Proposte da riprendere più avanti. Ogni percorso, come Bosco e Salti, si potrà giocare di giorno, di notte e sulla neve, con gli ostacoli a sorpresa che cambiano a ogni giro.

## Percorsi già fatti

- **Bosco**: tornanti nel bosco, fango e un guado da attraversare piano.
- **Salti**: tre rampe, un ponte di legno (prima sotto, poi sopra), curve strette e una curva parabolica sopraelevata.

## Proposte

### 1. Cava
- Curve strette tra pareti di roccia.
- Tratti di ghiaia che fanno scivolare l'auto, come il fango.
- Un tunnel buio dove servono i fari anche di giorno.

### 2. Lago
- Un giro lungo attorno a un lago.
- Un pontile di legno che ondeggia.
- Tratti di sabbia lungo la riva che rallentano.

### 3. Montagna
- Una salita a tornanti fino al passo e una discesa veloce.
- Dossi su cui si fanno piccoli salti.
- Un tratto in quota senza alberi, con vista sulla valle.

### 4. Fattoria
- Stradine tra i campi, con cancelli da attraversare.
- Ostacoli a sorpresa a tema: balle di fieno e animali, per esempio mucche che attraversano.
- Un fienile da attraversare passandoci dentro.

## Note per quando li faremo

- I percorsi sono nell'oggetto `TRACKS` in `index.html`. Ogni percorso è un elenco di pezzi `[entrata, tenuta, uscita, curva, salita]`, con:
  - `shape()`, che segna la strada (guado, fango, rampe, ponte, sopraelevata);
  - `dress()`, che aggiunge gli oggetti a bordo strada.
- La somma delle salite (ultimo numero di ogni pezzo) deve fare 0, altrimenti all'arrivo c'è uno scalino.
- Già pronti da riusare: rampe (`addRamp`), fango (`addMud`), ponte (sotto e sopra), curva sopraelevata (`seg.bk`), ombra (`seg.shade`).
- Per mostrare il nuovo percorso nel menù servono:
  - un pulsante con la sua icona (`drawTrackIcons`);
  - un testo di presentazione (`MSGS`).
- I record si salvano da soli, separati per ogni percorso.
- Ricordarsi di aumentare la versione (titolo in `index.html` e `CACHE` in `sw.js`) e di aggiornare il README.
