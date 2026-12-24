# Ale Rally

Il repository contiene due giochi separati, ognuno nella sua cartella e installabile per conto suo:

| Gioco | Cartella | Indirizzo su GitHub Pages |
|---|---|---|
| **Ale Rally**, il gioco completo | `canvas/` | `https://<tuo-utente>.github.io/<repository>/canvas/` |
| **Ale Rally 3D**, cinque percorsi in vero 3D | `webgl/` | `https://<tuo-utente>.github.io/<repository>/webgl/` |

L'indirizzo principale, `https://<tuo-utente>.github.io/<repository>/`, apre una pagina da cui scegliere.

## Ale Rally 3D

Cinque percorsi disegnati con WebGL 2, solo di giorno. Si scelgono nel menù, insieme al veicolo:

- **Isole Faroe**: tre isole, due tunnel e tre ponti sul mare.
- **Bosco**: tornanti tra abeti, querce e betulle, cinque tratti di fango e un guado da passare piano.
- **Canyon**: roccia rossa a strati, quattro rampe, un ponte di legno sopra la strada già percorsa, una gola stretta, un cantiere, una chicane e la curva sopraelevata.
- **Montagna**: quattro tornanti fino al passo, la strada di cresta e una discesa veloce con due dossi e una chicane.
- **Islanda**: il monte Kirkjufell con la sua cascata, la valle di Landmannalaugar con le sue montagne colorate e una pista piena di buche, un passo tra muri di neve, il ghiacciaio con la laguna degli iceberg, un ponte sospeso bianco, una strada che passa dietro una cascata come a Seljalandsfoss e la spiaggia nera con i faraglioni e un guado; un po' asfalto e un po' sterrato.

I veicoli sono tre, ognuno con la sua guida, il suo motore e i suoi record:

- **Rally**: la più veloce su strada (160 km/h), ma soffre erba, fango e guado.
- **Jeep**: più lenta (136 km/h), ma passa quasi senza rallentare sull'erba, nel fango e nell'acqua; motore profondo e borbottante.
- **Pickup**: una via di mezzo (149 km/h).

Il fango sporca il veicolo e il guado (Bosco e Islanda) lo ripulisce; a ogni partenza è di nuovo pulito.

La strada è larga 8,8 m ovunque e l'auto 1,8 m; alberi, rocce e macchine hanno le misure di quelli veri. Tutto ciò che si può raggiungere uscendo di strada ferma l'auto: se resta bloccata, basta tenere premuto il gas (con una freccia per scegliere il lato) e si libera da sola.

In cima al menù si sceglie se giocare **da solo** o in **più giocatori**: da 2 a 4, a turno sullo stesso tablet, un giro a testa con lo stesso percorso e lo stesso veicolo. Ognuno scrive il proprio nome, che durante il suo turno compare sul vetro posteriore; dopo ogni giro compare la classifica e alla fine vince il tempo più basso. **Rivincita** rifà la gara con gli stessi giocatori.

Quando si gioca da soli e si batte un record la gara si ferma e si scrive il nome del guidatore; con **Annulla** il tempo non viene salvato. Il pulsante **🏆 Record** della schermata iniziale mostra, per ogni veicolo e percorso, il record con nome e data e fino a quattro record precedenti; con più giocatori il nome è quello di chi sta guidando. Sono salvati solo su quel tablet.

### Tempo di gioco

Si può giocare al massimo **20 minuti ogni ora** e **60 minuti al giorno**. I due numeri stanno in `webgl/tempo.json`:

```json
{
  "attivo": true,
  "minutiOgniOra": 20,
  "minutiAlGiorno": 60
}
```

Per cambiarli basta modificare quel file su `main`: non serve aumentare la versione. Una volta pubblicato, il gioco lo rilegge da solo, all'apertura e poi ogni minuto. Con `"attivo": false` non c'è nessun limite; con 60 o più in `minutiOgniOra` resta solo quello del giorno. Senza connessione valgono gli ultimi numeri letti.

- Conta solo il tempo in gara, conto alla rovescia compreso: menù, pausa e classifica no.
- «Ogni ora» vuol dire in 60 minuti qualsiasi, non dalle 15 alle 16: chi gioca un po' alla volta ha sempre i minuti non usati nell'ultima ora. Quando sono finiti serve una pausa di un'ora intera, contata dall'ultimo minuto guidato: chi gioca di fila dalle 15:00 alle 15:20 ricomincia alle 16:20, con tutti i 20 minuti. Il conto del giorno riparte a mezzanotte.
- Il menù dice quanto tempo resta. In gara non compare nessun avviso: se il tempo finisce si arriva comunque al traguardo, poi il gioco si ferma con il cartello **Ci vediamo fra un'ora** (finiti i minuti dell'ora) o **Ci vediamo domani** (finiti quelli del giorno). Quello che si guida in più conta come il resto.
- Il cartello sparisce da solo appena si può giocare di nuovo; l'ora precisa è nel menù. Se intanto si alza `minutiOgniOra` in `tempo.json`, la pausa finisce subito.
- Il tempo giocato è salvato sul tablet: ogni tablet ha il suo conto, unico per tutti i giocatori. Chi cancella i dati del sito o cambia l'ora del tablet lo aggira, e il gioco completo in `canvas/` non ha limiti.

**Il gioco è pensato per i tablet e non verrà usato sui telefoni cellulari. Si sterza sempre con le frecce.**

Il dettaglio viene prima dei fotogrammi: si parte dalla nitidezza piena dello schermo (133%) e il gioco la abbassa da solo, se serve, per restare ad almeno 50 fotogrammi al secondo, poi ricorda la scelta. Aggiungendo `?misura` all'indirizzo la macchina guida da sola per circa 40 secondi sull'ultimo percorso scelto e mostra quanti fotogrammi al secondo si ottengono a ogni livello di nitidezza; con `?misura&pista=bosco` (oppure `canyon`, `montagna`, `faroe`, `islanda`) si sceglie il percorso.

## Ale Rally (gioco completo)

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
| `index.html` | Pagina iniziale: porta ai due giochi |
| `sw.js` | Ripulisce i tablet dalla vecchia versione, che stava a questo indirizzo; non salva niente |
| `canvas/index.html` | Il gioco completo (grafica, comandi, suoni, musica) |
| `webgl/index.html` | Il gioco in 3D |
| `webgl/tempo.json` | Quanto si può giocare ad Ale Rally 3D, ogni ora e ogni giorno |
| `canvas/` e `webgl/`: `manifest.webmanifest` | Nome, icone e modalità a schermo intero dell'app |
| `canvas/` e `webgl/`: `sw.js` | Service worker: salva il gioco sul tablet per giocare offline |
| `canvas/` e `webgl/`: `icons/` | Icone dell'app (Home, Android, favicon) |
| `webgl/splash/` | Immagini mostrate dall'iPad mentre l'app si apre, una per ogni misura di schermo |
| `prove/` | Programmi di prova del gioco 3D: `urti.js` controlla che l'auto non attraversi niente, `fotogrammi.js` confronta quanto pesa disegnare i percorsi, `tempo.js` controlla i limiti sul tempo di gioco, `veicoli.js` guida, fango, nome sul vetro e record di ogni veicolo |
| `.nojekyll` | Dice a GitHub Pages di pubblicare i file così come sono |
| `IDEE-PERCORSI.md` | Idee per i prossimi percorsi, da riprendere più avanti |
| `TODO.md` | Lavori da fare su Ale Rally 3D |

## Pubblicare con GitHub Pages

1. Crea un nuovo repository su GitHub, per esempio `sterrato`. Può essere pubblico; con un piano gratuito GitHub Pages richiede un repository pubblico.
2. Carica tutti i file di questa cartella nella radice del repository, mantenendo le cartelle `canvas/` e `webgl/`:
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
4. Dopo uno o due minuti i giochi sono online all'indirizzo `https://<tuo-utente>.github.io/sterrato/`.

## Installare sul tablet

Apri l'indirizzo del gioco che vuoi, non la pagina di scelta: ogni gioco diventa un'app a sé.

- **iPad (Safari):** apri il gioco, tocca **Condividi → Aggiungi alla schermata Home**.
- **Android (Chrome):** apri il gioco, tocca il menu **⋮ → Installa app** (o **Aggiungi a schermata Home**).

L'app si apre a schermo intero. Dopo la prima apertura funziona anche senza connessione.

## Aggiornare il gioco

1. Modifica i file e fai commit e push su `main`.
2. Nella cartella del gioco modificato aumenta il numero di versione in `sw.js` (la riga `const CACHE`), per esempio da `v29` a `v30`, e metti lo stesso numero nella scritta **v.** in `index.html`. I due giochi hanno numeri indipendenti. Senza questo passaggio i tablet che hanno già installato l'app continuano a usare la versione salvata.
3. Sul tablet chiudi e riapri l'app, eventualmente due volte, per caricare la nuova versione.
4. Controlla la scritta **v.** nel menù (accanto al titolo in Ale Rally, sotto i pulsanti in Ale Rally 3D): dice quale versione stai giocando.

## Provare in locale

Il service worker funziona solo via `http://localhost` o `https`, non aprendo il file direttamente:

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

### Provare il gioco 3D senza guidare

Servono Node e Playwright:

```bash
node prove/urti.js         # centinaia di uscite di strada su ogni percorso
node prove/fotogrammi.js   # peso di ogni percorso rispetto alle Faroe
node prove/tempo.js        # limiti sul tempo di gioco
node prove/veicoli.js      # guida, fango, nome sul vetro e record di ogni veicolo
```

## Comandi

Questi sono i comandi del gioco completo; in Ale Rally 3D ci sono pedali, frecce, audio, pausa, il pulsante ↻, che riporta alla schermata iniziale per scegliere il percorso, e **↩ In pista**, che compare quando si esce di strada o si resta bloccati e costa 2 secondi; niente inclinazione né musica.

- Tablet: **GAS** e **FRENO** in basso a sinistra, frecce **sinistra/destra** in basso a destra.
- Sterzo con l'inclinazione: nel menù tocca **Sterzo: frecce** per passare a **Sterzo: inclina il tablet**, poi gira il tablet come un volante. Il pulsante **Sensibilità** accanto (anche in pausa) cambia quanto sterza la macchina: molto bassa, bassa, media, alta, molto alta. Le frecce spariscono quando il sensore risponde. Su iPad Safari chiede il permesso di usare il movimento: rispondi **Consenti**.
- Se esci di strada e finisci sull'erba compare sopra il GAS il pulsante **↩ In pista**: riporta la macchina al centro della strada, da ferma, ma aggiunge 3 secondi di penalità al tempo del giro (compare **+3 s** sotto il cronometro).
- In alto, accanto al tachimetro: **🔊** spegne e riaccende tutti i suoni, **🎵** solo la musica di sottofondo (la scelta resta salvata). La musica parte al primo tocco, già nel menù, e durante la corsa si abbassa un po' per lasciar sentire il motore; il suono della melodia cambia con l'ambientazione (giorno, notte, neve).
- Tastiera: frecce oppure W A S D, spazio per frenare, R per tornare in pista, P o Esc per la pausa. In Ale Rally 3D anche Z per accelerare e X per frenare.
