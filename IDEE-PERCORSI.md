# Idee per nuovi percorsi

Proposte da riprendere più avanti. Ogni percorso si potrà giocare di giorno, di notte e sulla neve, con gli ostacoli a sorpresa che cambiano a ogni giro.

## Percorsi già fatti

Bosco, Canyon e Montagna sono stati tolti dal gioco nella v.4.2.0: si trovano nel ramo `old-paths`.

- **Bosco**: tornanti nel bosco, fango e un guado da attraversare piano.
- **Canyon** (nel codice `salti`): canyon di roccia rossa con un cantiere vicino al fango e una strettoia tra alte rocce sulla salita prima del ponte; tre rampe, un ponte di legno (prima sotto, poi sopra), curve strette e una curva parabolica sopraelevata.
- **Montagna**: tornanti in salita tra il fianco della montagna e lo strapiombo sulla valle, strada di cresta al passo, discesa veloce con dossi; ostacoli a sorpresa: rocce cadute.
- **Islanda** e **Olanda**: nati direttamente nel gioco 3D, descritti nel README.

## Proposte

### 1. Cava
- Curve strette tra pareti di roccia.
- Tratti di ghiaia che fanno scivolare l'auto, come il fango.
- Un tunnel buio dove servono i fari anche di giorno.

### 2. Lago
- Un giro lungo attorno a un lago.
- Un pontile di legno che ondeggia.
- Tratti di sabbia lungo la riva che rallentano.

### 3. Fattoria
- Stradine tra i campi, con cancelli da attraversare.
- Ostacoli a sorpresa a tema: balle di fieno e animali, per esempio mucche che attraversano.
- Un fienile da attraversare passandoci dentro.

## Note per quando li faremo

- Nel gioco 3D ogni percorso ha il suo file in `percorsi/`: come aggiungerne uno è spiegato nel README. Le note qui sotto valgono per la versione canvas.
- I percorsi sono nell'oggetto `TRACKS` in `index.html`. Ogni percorso è un elenco di pezzi `[entrata, tenuta, uscita, curva, salita]`, con:
  - `shape()`, che segna la strada (guado, fango, rampe, ponte, sopraelevata);
  - `dress()`, che aggiunge gli oggetti a bordo strada;
  - `obs` (facoltativo), l'elenco degli ostacoli a sorpresa del percorso (la Montagna ha solo rocce).
- La somma delle salite (ultimo numero di ogni pezzo) deve fare 0, altrimenti all'arrivo c'è uno scalino.
- Già pronti da riusare: rampe e dossi (`addRamp`, con `hump` per un dosso di terra), fianco della montagna e strapiombo con guardrail (`seg.wall`, `seg.cliff`), fango (`addMud`), ponte (sotto e sopra), curva sopraelevata (`seg.bk`), ombra (`seg.shade`).
- Per mostrare il nuovo percorso nel menù serve un pulsante con la sua icona (`drawTrackIcons`).
- I record si salvano da soli, separati per ogni percorso.
- Ricordarsi di aumentare la versione (un percorso nuovo aumenta il secondo numero, per esempio da `4.0.0` a `4.1.0`; scritta **v.** in `index.html` e `VERSION` in `sw.js`) e di aggiornare il README.
