# Ale Rally

Gioco di guida su strada sterrata per il browser del tablet. Si guida di giorno, di notte o sulla neve, con curve strette, fango e ostacoli a sorpresa (rocce, balle di fieno, pneumatici, bidoni e, sulla neve, pupazzi di neve) che cambiano posto a ogni giro: se li prendi in pieno senti il botto, diverso per ogni materiale (il fieno attutisce, i bidoni rimbombano, le gomme rimbalzano). Non tutti si comportano allo stesso modo: la balla di fieno e il pupazzo di neve vanno in pezzi, i bidoni rotolano via e la pila di pneumatici si sparpaglia, e la macchina rallenta soltanto (meno se è pesante, come il monster truck); il masso e i sassi caduti invece la fermano. Per ripartire basta tenere premuta una freccia insieme al gas: la macchina si sposta di lato e supera l'ostacolo. I colpi lasciano il segno: graffi e ammaccature dal lato dell'urto, poi il fanale rotto, il lunotto incrinato e il vapore dal motore. Sono danni solo da vedere e spariscono a ogni giro. Anche uscendo di strada si può sbattere contro alberi e rocce, ognuno con il suo rumore. Dietro le ruote si alzano nuvole di polvere e sassolini, nel fango volano zolle che ricadono sulla strada e le ruote affondano con un rumore molle e appiccicoso, e nel guado l'acqua schizza in alto con la schiuma attorno alle ruote; sulla neve, più si va veloci, più i fiocchi diventano strisce. Negli urti volano scintille e pezzi della macchina (di notte le scintille illuminano il buio), oppure paglia, neve o foglie, a seconda di cosa si colpisce. Si può installare sulla schermata Home come un'app e funziona anche offline.

Ci sono tre percorsi, ognuno giocabile di giorno, di notte o sulla neve:

- **Bosco**: tornanti nel bosco, fango e un guado da attraversare piano.
- **Canyon**: una strada di terra rossa nel deserto, tra pareti di roccia a strati, torri di pietra all'orizzonte e cactus. Ci sono tre rampe da cui si salta (più si va veloci, più si vola lontano), un ponte di legno (prima ci si passa sotto, più avanti ci si passa sopra), curve strette e una lunga curva parabolica sopraelevata, con i cordoli bianchi e rossi, da fare a tutto gas. Vicino al fango c'è un cantiere con escavatore, camion, coni e mucchi di ghiaia, che di notte è illuminato dai fari. A metà giro, sulla salita che porta al ponte, la strada si restringe in una gola tra alte rocce e pinnacoli: lì non ci sono ostacoli, ma chi tocca la roccia rallenta.
- **Montagna**: una salita ripida a tornanti strettissimi fino al passo, con il fianco della montagna, di prati, terra e rocce, da un lato e dall'altro il guardrail sopra lo strapiombo, da cui si vede la valle con i campi, il fiume e il paese. In cima la strada corre sulla cresta, con la valle da tutti e due i lati e le grandi cime innevate, visibili fin dalla partenza, che si abbassano all'orizzonte; poi una discesa veloce con dossi su cui si fanno piccoli salti. Qui gli ostacoli a sorpresa sono rocce cadute sulla strada.

Nel menù iniziale si scelgono percorso, ambientazione (giorno, notte, neve) e veicolo. Il record è salvato separatamente per ogni percorso e ambientazione.

I veicoli sono quattro:

- **Rally**: la più veloce su strada, ma soffre erba, neve, fango e guado.
- **Jeep**: più lenta su strada, ma passa senza problemi fuori strada, nel fango e nell'acqua; motore profondo e borbottante.
- **Pickup**: grigio, con il roll bar; una via di mezzo tra le due, sia nella guida sia nel rumore del motore.
- **Monster truck**: blu, alto sulle ruote enormi; veloce come il pickup e se la cava bene fuori strada, ma è il più difficile da far curvare; motore ancora più cupo e borbottante della jeep.

## Da soli o in più giocatori

In cima al menù si sceglie la modalità:

- **Da solo**: si gira quanto si vuole, giro dopo giro, cercando di battere il record. A ogni traguardo partono coriandoli e uno squillo di tromba, più ricchi se hai fatto il record.
- **Più giocatori**: da 2 a 4 giocatori, a turno sullo stesso tablet. Si sceglie quanti sono e ognuno scrive il proprio nome (il gioco non parte se ne manca uno o se due giocatori hanno lo stesso nome; maiuscole e spazi in più non contano, quindi "Anna" e "anna" sono lo stesso nome). Ogni giocatore fa un giro, con lo stesso percorso, la stessa auto, la stessa ambientazione e gli stessi ostacoli a sorpresa: vengono estratti una volta prima della partenza e ogni giocatore li trova negli stessi punti (la rivincita ne estrae di nuovi, uguali per tutti). Dopo ogni giro, passata la festa del traguardo (più grande per chi chiude la gara o fa il record), compare la classifica e il pulsante per il turno successivo; alla fine vince chi ha fatto il tempo più basso. **Rivincita** rifà la gara con gli stessi giocatori, **Torna al menù** permette di cambiare nomi o impostazioni. I nomi restano salvati per la volta dopo.

## Contenuto del repository

| File | A cosa serve |
|---|---|
| `index.html` | Il gioco completo (grafica, comandi, suoni, musica) |
| `manifest.webmanifest` | Nome, icone e modalità a schermo intero dell'app |
| `sw.js` | Service worker: salva il gioco sul tablet per giocare offline |
| `icons/` | Icone dell'app (Home, Android, favicon) |
| `.nojekyll` | Dice a GitHub Pages di pubblicare i file così come sono |
| `IDEE-PERCORSI.md` | Idee per i prossimi percorsi, da riprendere più avanti |

## Pubblicare con GitHub Pages

1. Crea un nuovo repository su GitHub, per esempio `sterrato`. Può essere pubblico; con un piano gratuito GitHub Pages richiede un repository pubblico.
2. Carica tutti i file di questa cartella nella radice del repository, mantenendo la cartella `icons/`:
   ```bash
   git init
   git add .
   git commit -m "Ale Rally: prima versione"
   git branch -M main
   git remote add origin https://github.com/<tuo-utente>/sterrato.git
   git push -u origin main
   ```
   In alternativa usa **Add file → Upload files** dalla pagina del repository.
3. Vai su **Settings → Pages**. In **Build and deployment** scegli **Source: Deploy from a branch**, poi **Branch: main** e cartella **/ (root)**, e premi **Save**.
4. Dopo uno o due minuti il gioco è online all'indirizzo `https://<tuo-utente>.github.io/sterrato/`.

## Installare sul tablet

- **iPad (Safari):** apri l'indirizzo, tocca **Condividi → Aggiungi alla schermata Home**.
- **Android (Chrome):** apri l'indirizzo, tocca il menu **⋮ → Installa app** (o **Aggiungi a schermata Home**).

L'app si apre a schermo intero. Dopo la prima apertura funziona anche senza connessione.

## Aggiornare il gioco

1. Modifica i file e fai commit e push su `main`.
2. In `sw.js` aumenta il numero di versione, per esempio da `sterrato-v1` a `sterrato-v2`, e metti lo stesso numero nella scritta **v.** accanto al titolo ALE RALLY in `index.html`. Senza questo passaggio i tablet che hanno già installato l'app continuano a usare la versione salvata.
3. Sul tablet chiudi e riapri l'app, eventualmente due volte, per caricare la nuova versione.
4. Controlla la scritta **v.** accanto al titolo ALE RALLY nel menù: dice quale versione stai giocando.

## Provare in locale

Il service worker funziona solo via `http://localhost` o `https`, non aprendo il file direttamente:

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

## Comandi

- Tablet: **GAS** e **FRENO** in basso a sinistra, frecce **sinistra/destra** in basso a destra.
- Sterzo con l'inclinazione: nel menù tocca **Sterzo: frecce** per passare a **Sterzo: inclina il tablet**, poi gira il tablet come un volante. Il pulsante **Sensibilità** accanto (anche in pausa) cambia quanto sterza la macchina: molto bassa, bassa, media, alta, molto alta. Le frecce spariscono quando il sensore risponde. Su iPad Safari chiede il permesso di usare il movimento: rispondi **Consenti**.
- Se esci di strada e finisci sull'erba compare sopra il GAS il pulsante **↩ In pista**: riporta la macchina al centro della strada, da ferma, ma aggiunge 3 secondi di penalità al tempo del giro (compare **+3 s** sotto il cronometro).
- In alto, accanto al tachimetro: **🔊** spegne e riaccende tutti i suoni, **🎵** solo la musica di sottofondo (la scelta resta salvata). La musica parte al primo tocco, già nel menù, e durante la corsa si abbassa un po' per lasciar sentire il motore; il suono della melodia cambia con l'ambientazione (giorno, notte, neve).
- Tastiera: frecce oppure W A S D, spazio per frenare, R per tornare in pista, P o Esc per la pausa.
