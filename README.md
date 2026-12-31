# Ale Rally 3D

Gioco di guida su strada sterrata per il browser del tablet, in vero 3D. Si può installare sulla schermata Home come un'app e funziona anche offline. Su GitHub Pages è all'indirizzo `https://<tuo-utente>.github.io/<repository>/`.

La prima versione del gioco, disegnata con canvas, non è più online: una copia completa è nel ramo **`canvas`** ([come rivederla](#la-versione-canvas)).

Sette percorsi disegnati con WebGL 2, solo di giorno. Si scelgono nel menù, insieme al veicolo:

- **Isole Faroe**: tre isole, due tunnel e tre ponti sul mare, un dosso dopo la partenza e un tratto di buche sullo sterrato a nord.
- **Bosco**: tornanti tra abeti, querce e betulle, cinque tratti di fango e un guado da passare piano; una chicane tra le cataste di tronchi dopo la partenza, due dossi prima del guado e una S dopo il terzo fango.
- **Canyon**: roccia rossa a strati, quattro rampe, un ponte di legno sopra la strada già percorsa, una gola stretta, una discesa piena di buche dopo il ponte, un cantiere, una chicane e la curva sopraelevata.
- **Montagna**: una frana che stringe la strada, quattro tornanti fino al passo, la strada di cresta con una doppia S e una discesa veloce con due dossi e due chicane; nel paese prima del traguardo le case sono baite di tronchi, con i balconi fioriti.
- **Islanda**: il monte Kirkjufell con la sua cascata, una strettoia lungo il fiordo, dove la strada si restringe tra due guard rail, la valle di Landmannalaugar con le sue montagne colorate e una pista piena di buche, un passo tra muri di neve, una discesa ghiacciata dove si scivola molto e serve molto più spazio per frenare, il ghiacciaio con la laguna degli iceberg, un ponte sospeso bianco, una strada che passa dietro una cascata come a Seljalandsfoss e la spiaggia nera con i faraglioni e un guado; nei recinti, tra le pecore, pascolano branchi di cavalli islandesi; un po' asfalto e un po' sterrato.
- **Olanda**: le vie di Amsterdam in mattoni, con le case alte e strette da un lato, i canali dall'altro, con i vecchi barconi ormeggiati (tjalk a vela con le derive laterali e luxe motor con la timoneria), i ponti ad arco e i vasi di fiori sulle ringhiere; poi un ponte levatoio bianco, i prati con le mucche e le balle di fieno rotonde, due curve strette intorno alle fattorie, i campi di tulipani, uno slalom tra cinque mulini a vento, una lunga diga con l'acqua da entrambi i lati, una chicane tra le barriere e un viale di pioppi sterrato con buche e fango.
- **Parigi**: gli Champs-Élysées con i palazzi chiari dai tetti di zinco, i balconi di ferro e i negozi; il giro quasi completo intorno all'Arco di Trionfo; le strade laterali, che si vedono ma dove non si può andare; i giardini del Trocadéro, il ponte sulla Senna e la torre Eiffel, che si attraversa passandoci sotto; gli sterrati del Campo di Marte e delle Tuileries, tra alberi, fontane e aiuole fiorite, dove si entra e si esce da cancelli verdi aperti; il lungosenna con le bancarelle dei libri, Notre-Dame e l'isola; il cortile del Louvre con la piramide di vetro e l'obelisco di piazza della Concordia. Sul lastricato le gomme fanno un altro rumore, come sui mattoni di Amsterdam. Sui marciapiedi ci sono delle persone, ma l'auto non può raggiungerle. Le distanze tra i monumenti sono accorciate.

| Percorso | Lunghezza di un giro | In gara | Mappa |
|---|---|---|---|
| **Isole Faroe** | 4,76 km | <img src="percorsi/faroe.jpg" width="320" alt="Isole Faroe: il percorso visto in gara"> | <img src="percorsi/faroe-mappa.svg" width="320" alt="Isole Faroe: la mappa del percorso"> |
| **Bosco** | 4,04 km | <img src="percorsi/bosco.jpg" width="320" alt="Bosco: il percorso visto in gara"> | <img src="percorsi/bosco-mappa.svg" width="320" alt="Bosco: la mappa del percorso"> |
| **Canyon** | 5,12 km | <img src="percorsi/canyon.jpg" width="320" alt="Canyon: il percorso visto in gara"> | <img src="percorsi/canyon-mappa.svg" width="320" alt="Canyon: la mappa del percorso"> |
| **Montagna** | 5,58 km | <img src="percorsi/montagna.jpg" width="320" alt="Montagna: il percorso visto in gara"> | <img src="percorsi/montagna-mappa.svg" width="320" alt="Montagna: la mappa del percorso"> |
| **Islanda** | 4,41 km | <img src="percorsi/islanda.jpg" width="320" alt="Islanda: il percorso visto in gara"> | <img src="percorsi/islanda-mappa.svg" width="320" alt="Islanda: la mappa del percorso"> |
| **Olanda** | 4,88 km | <img src="percorsi/olanda.jpg" width="320" alt="Olanda: il percorso visto in gara"> | <img src="percorsi/olanda-mappa.svg" width="320" alt="Olanda: la mappa del percorso"> |
| **Parigi** | 4,60 km | <img src="percorsi/parigi.jpg" width="320" alt="Parigi: il percorso visto in gara"> | <img src="percorsi/parigi-mappa.svg" width="320" alt="Parigi: la mappa del percorso"> |

Le mappe sono tutte nella stessa scala; la lineetta gialla è la partenza.

I veicoli sono quattro, ognuno con la sua guida, il suo motore e i suoi record:

- **Rally**: la più veloce su strada (160 km/h), ma soffre erba, fango e guado.
- **Jeep**: più lenta (136 km/h), ma passa quasi senza rallentare sull'erba, nel fango e nell'acqua; motore profondo e borbottante.
- **Pickup**: una via di mezzo (149 km/h).
- **SUV**: tra la rally e il pickup (154 km/h): quasi veloce come la prima, ma su erba, fango e guado rallenta meno. È ispirato alla Dacia Duster, senza marchi.

Il fango sporca il veicolo e il guado (Bosco e Islanda) lo ripulisce; a ogni partenza è di nuovo pulito.

Chi urta un guard rail, un muro o qualcos'altro a bordo strada perde velocità: poca se lo sfiora, fino a un quarto se ci va contro forte, e continua a perderne finché ci resta appoggiato. In curva conviene frenare, non appoggiarsi alla barriera.

La strada è larga 8,8 m ovunque e l'auto 1,8 m; alberi, rocce e macchine hanno le misure di quelli veri. Tutto ciò che si può raggiungere uscendo di strada ferma l'auto: se resta bloccata, basta tenere premuto il gas (con una freccia per scegliere il lato) e si libera da sola.

A ogni giro ci sono da uno a quattro **ostacoli a sorpresa**, sempre in posti diversi, dove si vedono in tempo e c'è spazio per girarci attorno; in una gara con più giocatori sono gli stessi per tutti.

- **Isole Faroe** e **Islanda**: balle di fieno, che vanno in pezzi, e pecore, da una a tre insieme. Una pecora presa in pieno rotola via o rimbalza, poi si rialza e se ne va a bordo strada.
- **Bosco** e **Canyon**: balle di fieno, pile di pneumatici che si sparpagliano, bidoni che rotolano via e massi.
- **Montagna**: massi e pietre cadute.
- **Olanda**: biciclette lasciate per strada in città, che volano via e restano a terra, e mucche in campagna. Una mucca rallenta molto il veicolo: viene spinta di lato, muggisce e se ne va nel prato.
- **Parigi**: per ora solo biciclette lasciate per strada, come nelle vie di Amsterdam.

Chi prende un ostacolo che si rompe perde velocità (la jeep meno dell'auto da rally); un masso ferma l'auto.

In cima al menù si sceglie se giocare **da solo** o in **più giocatori**: da 2 a 4, a turno sullo stesso tablet, un giro a testa con lo stesso percorso e lo stesso veicolo. Ognuno scrive il proprio nome, che durante il suo turno compare sul vetro posteriore; dopo ogni giro compare la classifica e alla fine vince il tempo più basso. **Rivincita** rifà la gara con gli stessi giocatori.

Quando si gioca da soli e si batte un record la gara si ferma e si scrive il nome del guidatore; con **Annulla** il tempo non viene salvato. Il pulsante **🏆 Record** della schermata iniziale mostra, per ogni veicolo e percorso, il record con nome e data e fino a quattro record precedenti; con più giocatori il nome è quello di chi sta guidando. Sono salvati solo su quel tablet.

In gara, sotto il contachilometri, una piccola **mappa** mostra tutto il percorso visto dall'alto: il puntino rosso è la macchina, la lineetta gialla la partenza.

### Garage

Il pulsante **🔧 Garage**, accanto a «Partenza», apre un'officina, con attrezzi alle pareti, in cui si prepara il veicolo mentre gli si gira intorno. Lì e nella schermata iniziale i veicoli hanno molti più particolari (interni, freni, fari, fessure delle portiere); in gara hanno l'aspetto di sempre. È facoltativo: chi preme subito «Partenza» guida il veicolo di serie.

- **Aspetto**: 12 colori, il numero da 1 a 999, da scrivere (compare anche sulla targa) e quattro cerchioni: cinque razze, otto razze, reticolo e turbina. Non cambia la guida.
- **Assetto**: cambia la guida, e ogni scelta dà qualcosa e toglie qualcos'altro.

| | | |
|---|---|---|
| Pneumatici | Asfalto | Sull'asfalto il veicolo è pronto, gira stretto e frena forte; su sterrato e fango scivola, allarga la coda e riparte piano |
| | Sterrato (di serie) | Vanno bene un po' dappertutto |
| | Fango | Forti nel fango e fuori strada; sull'asfalto il veicolo scivola e risponde in ritardo |
| Motore | Scatto | Riparte molto più in fretta, velocità massima più bassa, suono più acuto |
| | Equilibrato (di serie) | Una via di mezzo |
| | Velocità | Più veloce sui rettilinei, ci mette molto di più ad arrivarci, suono più grave |
| Sospensioni | Morbide | Restano incollate a sterrato e dossi; il veicolo dondola, si piega in curva e abbassa il muso in frenata |
| | Normali (di serie) | Una via di mezzo |
| | Rigide | Precise sull'asfalto, il veicolo resta piatto; su sterrato e dossi vibra e salta |

Con più giocatori ognuno prepara il suo, tutti prima della partenza; il veicolo è lo stesso per tutti. Le scelte valgono anche per «Rivincita»; quando si torna alla schermata iniziale i veicoli sono di nuovo di serie. Chi gioca da solo invece ritrova il suo veicolo come l'ha preparato anche dopo la gara e sugli altri percorsi, finché non preme «Auto di serie» o chiude il gioco. I record sono gli stessi, qualunque sia la preparazione.

### Danni

Chi urta un bordo, un albero o un ostacolo rovina il veicolo dalla parte del colpo: prima graffi e ammaccature, poi un fanale rotto, che non si accende più in frenata; dopo altri colpi si incrina il lunotto e dal motore esce vapore. Balle di fieno e pecore non fanno danni. È solo un effetto: la guida non cambia, e a ogni giro il veicolo torna nuovo.

### Tempo di gioco

Si può giocare al massimo **20 minuti ogni ora** e **120 minuti al giorno**. I due numeri stanno in `tempo.json`, insieme al codice del [menù segreto](#menù-segreto):

```json
{
  "attivo": true,
  "minutiOgniOra": 20,
  "minutiAlGiorno": 120,
  "codiceMenu": "quattro cifre"
}
```

Per cambiarli basta modificare quel file su `main`: non serve aumentare la versione. Una volta pubblicato, il gioco lo rilegge da solo, all'apertura e poi ogni minuto. Con `"attivo": false` non c'è nessun limite; con 60 o più in `minutiOgniOra` resta solo quello del giorno. Senza connessione valgono gli ultimi numeri letti.

- Conta solo il tempo in gara, conto alla rovescia compreso: menù, pausa e classifica no.
- «Ogni ora» vuol dire in 60 minuti qualsiasi, non dalle 15 alle 16: chi gioca un po' alla volta ha sempre i minuti non usati nell'ultima ora. Quando sono finiti serve una pausa di un'ora intera, contata dall'ultimo minuto guidato: chi gioca di fila dalle 15:00 alle 15:20 ricomincia alle 16:20, con tutti i 20 minuti. Il conto del giorno riparte a mezzanotte.
- Il menù dice quanto tempo resta. In gara non compare nessun avviso: se il tempo finisce si arriva comunque al traguardo, poi il gioco si ferma con il cartello **Ci vediamo fra un'ora** (finiti i minuti dell'ora) o **Ci vediamo domani** (finiti quelli del giorno). Quello che si guida in più conta come il resto.
- Il cartello sparisce da solo appena si può giocare di nuovo; l'ora precisa è nel menù. Se intanto si alza `minutiOgniOra` in `tempo.json`, la pausa finisce subito.
- Il tempo giocato è salvato sul tablet: ogni tablet ha il suo conto, unico per tutti i giocatori. Chi cancella i dati del sito o cambia l'ora del tablet lo aggira.

### Menù segreto

Per cambiare qualche impostazione dal tablet: nella schermata iniziale si tiene premuto per 3 secondi il numero di versione, in fondo, poi si scrive il codice di quattro cifre. Con un codice sbagliato non si va avanti, e viene chiesto di nuovo ogni volta che si apre.

- **Timer dei 20 minuti → Azzera**: i minuti dell'ora ripartono da capo e l'eventuale pausa finisce subito. Il conto del giorno non cambia: se sono finiti anche i minuti di oggi si rigioca domani.

Il codice è `codiceMenu` in `tempo.json`, tra virgolette; si cambia come gli altri numeri, e senza un codice di quattro cifre il menù non si apre. Il file è pubblico insieme al gioco: chi sa dove cercare può leggerlo.

**Il gioco è pensato per i tablet e non verrà usato sui telefoni cellulari. Si sterza sempre con le frecce.**

La nitidezza è fissa al 116% (133% sono tutti i pixel dello schermo): sull'iPad A16, dentro il browser, dà almeno 54 fotogrammi al secondo (senza ostacoli) sui primi cinque percorsi, mentre l'Olanda e Parigi sono ancora da misurare, e non cambia mai durante la guida. Il valore è `SHARP` in `index.html`. Aggiungendo `?misura` all'indirizzo la macchina guida da sola per circa 45 secondi sull'ultimo percorso scelto e mostra quanti fotogrammi al secondo si ottengono a ogni livello di nitidezza e, nell'ultima riga, con gli ostacoli sulla strada; con `?misura&pista=bosco` (oppure `canyon`, `montagna`, `faroe`, `islanda`, `olanda`) si sceglie il percorso.

## Contenuto del repository

| File | A cosa serve |
|---|---|
| `index.html` | Il gioco: disegno, guida, menù, suoni e tutto ciò che percorsi e veicoli hanno in comune |
| `percorsi/*.js` | I percorsi, un file ciascuno: `faroe`, `bosco`, `canyon`, `montagna`, `islanda`, `olanda`, `parigi` |
| `veicoli/*.js` | I veicoli, un file ciascuno: `rally`, `jeep`, `pickup`, `suv` |
| `tempo.json` | Quanto si può giocare, ogni ora e ogni giorno, e il codice del menù segreto |
| `manifest.webmanifest` | Nome, icone e modalità a schermo intero dell'app |
| `sw.js` | Service worker: salva il gioco sul tablet per giocare offline |
| `404.html` | Apre il gioco anche dai vecchi indirizzi `webgl/` e `canvas/`, quelli delle icone installate prima della v.16 |
| `icons/` | Icone dell'app (Home, Android, favicon) |
| `splash/` | Immagini mostrate dall'iPad mentre l'app si apre, una per ogni misura di schermo |
| `percorsi/*.jpg`, `percorsi/*.svg` | Immagini e mappe dei percorsi per questo README; il gioco non le usa |
| `prove/` | Programmi di prova: `urti.js` controlla che l'auto non attraversi niente, `fotogrammi.js` confronta quanto pesa disegnare i percorsi, `tempo.js` controlla i limiti sul tempo di gioco e il menù segreto, `ostacoli.js` gli ostacoli, `veicoli.js` guida, fango, nome sul vetro e record di ogni veicolo, `garage.js` le scelte del garage, `danni.js` i danni ai veicoli, `semaforo.js` le luci alla partenza, `giri.js` il tempo dell'ultimo giro, `offline.js` il gioco senza connessione e il passaggio a una versione nuova |
| `.nojekyll` | Dice a GitHub Pages di pubblicare i file così come sono |
| `IDEE-PERCORSI.md` | Idee per i prossimi percorsi, da riprendere più avanti |
| `TODO.md` | Lavori da fare |

## Pubblicare con GitHub Pages

1. Crea un nuovo repository su GitHub, per esempio `sterrato`. Può essere pubblico; con un piano gratuito GitHub Pages richiede un repository pubblico.
2. Carica tutti i file di questa cartella nella radice del repository, mantenendo le cartelle:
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

- **iPad (Safari):** apri il gioco, tocca **Condividi → Aggiungi alla schermata Home**.
- **Android (Chrome):** apri il gioco, tocca il menu **⋮ → Installa app** (o **Aggiungi a schermata Home**).

L'app si apre a schermo intero. Dopo la prima apertura funziona anche senza connessione.

## Aggiornare il gioco

1. Modifica i file e fai commit e push su `main`.
2. Aumenta il numero di versione in `sw.js` (la riga `const VERSION`), per esempio da `4.0.0` a `4.1.0`, e metti lo stesso numero nella scritta **v.** in `index.html`; quale numero aumentare è spiegato [qui sotto](#numeri-di-versione). Senza questo passaggio i tablet che hanno già installato l'app continuano a usare la versione salvata.
3. Sul tablet chiudi e riapri l'app, eventualmente due volte, per caricare la nuova versione.
4. Controlla la scritta **v.** in fondo al menù: dice quale versione stai giocando.

### Numeri di versione

La versione è scritta `x.y.z`, per esempio `4.1.2`:

| Numero | Quando aumenta | Esempi |
|---|---|---|
| **x** | Il gioco cambia in grande | Una nuova grafica, un modo di giocare diverso |
| **y** | C'è qualcosa di nuovo | Un percorso, un veicolo, un ostacolo, una modifica alla guida o a un percorso |
| **z** | Si sistema quello che c'è già | Un errore corretto, un ritocco all'aspetto, un disegno più leggero |

Quando un numero aumenta, quelli alla sua destra tornano a zero: dopo `4.1.2` viene `4.1.3`, `4.2.0` oppure `5.0.0`. Se una pubblicazione contiene più modifiche conta la più importante.

La `v.40` corrisponde alla `4.0.0`: cambia solo il modo di numerare. La prima versione pubblicata con i numeri nuovi è la `4.1.0`. Le versioni fino alla 40, citate anche in `TODO.md`, avevano un numero solo.

### Aggiungere un percorso o un veicolo

Ogni percorso ha il suo file in `percorsi/`, con la strada, il terreno, i colori e tutto ciò che c'è solo lì; ogni veicolo ha il suo in `veicoli/`, con la forma, le ruote e la guida. Per aggiungerne uno:

1. Scrivi il file nuovo, partendo da uno di quelli che ci sono. Che cosa deve contenere è spiegato nei commenti di `index.html`, sotto «tracks» e «the vehicles».
2. Aggiungi il suo nome in due elenchi: `RALLY` in `index.html`, nell'ordine del menù, e `TRACKS` o `VEHICLES` in `sw.js`. Senza il secondo il gioco non parte offline: `node prove/offline.js` lo controlla.
3. Aumenta la versione, come sopra.

In `index.html` restano gli effetti che la scheda grafica fa solo per alcuni percorsi (l'acqua e la neve dell'Islanda, i mattoni e i tulipani dell'Olanda, le finestre e le ringhiere di Parigi), perché fanno parte di programmi unici per tutto il disegno.

## Provare in locale

Il service worker funziona solo via `http://localhost` o `https`, non aprendo il file direttamente:

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

### Provarlo senza guidare

Servono Node e Playwright:

```bash
node prove/urti.js         # centinaia di uscite di strada su ogni percorso
node prove/fotogrammi.js   # peso di ogni percorso rispetto alle Faroe
node prove/tempo.js        # limiti sul tempo di gioco
node prove/veicoli.js      # guida, fango, nome sul vetro e record di ogni veicolo
node prove/semaforo.js     # il semaforo appeso sotto il tabellone della partenza
node prove/giri.js         # il tempo dell'ultimo giro sopra il record
node prove/ostacoli.js     # dove sono gli ostacoli e cosa succede a prenderli
node prove/garage.js       # scelte del garage, quanto durano ed effetto sulla guida
node prove/danni.js        # danni ai veicoli, che spariscono a ogni giro
node prove/offline.js      # il gioco senza connessione e il passaggio a una versione nuova
```

## Comandi

- Tablet: **GAS** e **FRENO** in basso a sinistra, frecce **sinistra/destra** in basso a destra.
- Se si esce di strada o si resta bloccati compare sopra il GAS il pulsante **↩ In pista**: riporta la macchina al centro della strada, da ferma, ma aggiunge 2 secondi al tempo del giro.
- In alto: **🔊** spegne e riaccende i suoni, **❚❚** mette in pausa, **↻** riporta alla schermata iniziale per cambiare percorso o veicolo.
- Tastiera: frecce oppure W A S D, Z per accelerare, X o spazio per frenare, R per tornare in pista, P o Esc per la pausa.

## La versione canvas

Il ramo `canvas` è una copia del progetto com'era alla v.15, con la versione canvas in `canvas/`: tre percorsi, quattro veicoli, giorno, notte e neve, ostacoli, danni e musica. Per rivederla sul computer:

```bash
git switch canvas
```

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000/canvas/`. Per tornare al gioco attuale:

```bash
git switch main
```
