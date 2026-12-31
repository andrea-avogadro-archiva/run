# Da fare

Lavori per **Ale Rally 3D**. Quando un punto è finito si segna con `[x]`.

La versione canvas non è più online: ce n'è una copia nel ramo `canvas`, da cui riprendere quello che manca ancora qui.

Vale per tutti: il gioco deve restare ad almeno 50 fotogrammi al secondo sull'iPad A16: il dettaglio viene prima dei fotogrammi. Il limite è il numero di pixel da colorare, quindi ogni aggiunta va misurata.

Il gioco 3D è pensato per i tablet:

- **Non verrà usato sui telefoni cellulari**: comandi, menù e prove si fanno solo sulle misure di un tablet.
- **Si sterza sempre e solo con le frecce**: lo sterzo inclinando il tablet, che c'è nella versione canvas, non va portato.

## 1. Portare i percorsi dalla versione canvas, uno alla volta

- [x] Bosco (v.3)
- [x] Canyon (v.3)
- [x] Montagna (v.3)
- [x] Provarli sull'iPad: fotogrammi al secondo, difficoltà, durata dei giri
- [x] Bosco, Canyon e Montagna tolti dal gioco (v.4.2.0): restano nel ramo `old-paths`. I record già salvati sui tablet non si cancellano

Percorsi nuovi, che nella versione canvas non ci sono:

- [x] Islanda (v.20)
- [x] Provare l'Islanda sull'iPad: fotogrammi al secondo (54 a nitidezza piena)
- [ ] Provare l'Islanda sull'iPad: difficoltà, durata dei giri
- [x] Cavalli islandesi in branchi nei recinti, insieme alle pecore (v.29)
- [x] Olanda (v.29)
- [ ] Provare l'Olanda sull'iPad: fotogrammi al secondo (`?misura&pista=olanda`), difficoltà, durata dei giri
- [ ] Provare Parigi sull'iPad: fotogrammi al secondo (`?misura&pista=parigi` e `?auto&pista=parigi`), difficoltà, durata dei giri

Mantenere le proporzioni del percorso delle Faroe, più equilibrate tra strada e veicolo: strada larga 8,8 m, auto da rally larga circa 1,8 m.

## 2. Portare i veicoli dalla versione canvas

- [x] Jeep (v.15)
- [x] Pickup (v.15)
- [x] SUV, ispirato alla Dacia Duster (v.4.1.0): non c'era nella versione canvas
- [ ] Monster truck

Per ognuno sistemare anche il rumore del motore e la guida. I valori di partenza sono in `VEH`, in `canvas/index.html` del ramo `canvas`. L'auto da rally c'è già. Nel gioco 3D i veicoli sono in `veicoli/`, un file ciascuno.

- [ ] Provare jeep, pickup e SUV sull'iPad: guida, rumore del motore, fotogrammi al secondo

## 3. Ostacoli

- [x] Verificare quali ostacoli si possono aggiungere senza appesantire il disegno (v.21)
- [x] Mantenere l'effetto degli ostacoli che si rompono (v.21)
- [x] Misurare gli ostacoli sull'iPad: da 46 a 53 fotogrammi al secondo a nitidezza piena (tabella al punto 13)
- [x] Mucche con più volume, sulla strada in Olanda e nei prati di Olanda e Montagna, senza più triangoli nelle mandrie (v.38)

Nelle Faroe e in Islanda ci sono solo balle di fieno e pecore (una pecora rotola via o rimbalza, poi si rialza e va a bordo strada), in Olanda biciclette in città e mucche in campagna.

Nella versione canvas la balla di fieno e il pupazzo di neve vanno in pezzi, i bidoni rotolano via, gli pneumatici si sparpagliano; il masso e i sassi caduti fermano la macchina.

## 4. Record con il nome del guidatore

- [x] Quando si fa un record, mostrare una schermata per inserire il nome del guidatore
- [x] Aggiungere una schermata con tutti i record, divisi per percorso, con nome e data (v.11)
- [x] Dividerli anche per veicolo (v.15)

Per ogni percorso e ogni veicolo si salvano gli ultimi cinque record (`sterrato-webgl-<percorso>-top` per l'auto da rally, `sterrato-webgl-<percorso>-<veicolo>-top` per gli altri); dove la strada è cambiata il nome del percorso è seguito da un 2 (Islanda, Bosco, Montagna, Olanda). Se si faranno notte e neve (punto 5), decidere se dividere i record anche per ambiente.

## 5. Ambienti

- [ ] Capire se si può aggiungere la notte senza appesantire il disegno
- [ ] Capire se si può aggiungere la neve senza appesantire il disegno

## 6. Preparare il gioco 3D

- [x] Pubblicare la v.2
- [x] Mettere nel progetto i programmi di prova (`prove/`); `index.html` si modifica direttamente
- [x] Preparare il codice per avere più percorsi (`TRACKS` e `DRESS` in `index.html`)
- [x] Un file per ogni percorso (`percorsi/`) e per ogni veicolo (`veicoli/`) (v.4.1.1)
- [x] Menù per scegliere il percorso
- [x] Menù per scegliere il veicolo (v.15)

Nella versione canvas la strada è un elenco di curve e salite, non una vera mappa: Bosco, Canyon e Montagna sono stati ridisegnati in pianta. Sono riconoscibili, non identici.

## 7. Più giocatori

- [x] Da 2 a 4 giocatori a turno, con nomi, classifica e rivincita (v.11)
- [x] Nome di chi guida sul vetro posteriore (v.15)

In una gara gli ostacoli (punto 3) sono negli stessi punti per tutti i giocatori.

## 8. Comandi

- [x] Semaforo orizzontale alla partenza, insieme al conto alla rovescia: tre luci rosse una alla volta, poi verdi al via (v.26)
- [x] Il semaforo è un oggetto vero, appeso sotto il tabellone «ALE RALLY»; si spegne quando l'auto si allontana (v.27)
- [x] Dal secondo giro il tempo dell'ultimo giro, sopra il record (v.26)
- [x] Pulsante «In pista», con 2 secondi di penalità (v.9)
- [x] Mappa del percorso sotto il contachilometri, con un puntino dove si trova la macchina (v.31)
- [x] Quattordici difficoltà nuove sui sei percorsi: chicane, S, strettoie, dossi, buche e un tratto di ghiaccio (v.31). Bosco, Montagna e Olanda hanno curve nuove, quindi i record ripartono da zero
- [x] Urtare o strisciare contro il bordo della strada fa perdere velocità (v.32; `knockOff` e `SCRAPE`, in `index.html`)
- [x] Islanda: la strettoia lungo il fiordo non è più tra i massi, è la strada che si restringe tra due guard rail; niente gabbiani dalla salita fino alla fine del ghiaccio (v.37)
- [x] Islanda: ghiaccio più scivoloso e più spruzzi nel guado; Olanda: gabbiani solo lungo la diga, dove c'è il mare (v.37)
- [x] Montagna: le case sono baite di tronchi, negli stessi posti di prima; la chiesetta resta in muratura (v.39; `hut`, in `percorsi/montagna.js`)
- [ ] Provarle sull'iPad: se sono troppo facili o troppo difficili, e i fotogrammi al secondo (`?misura`)

## 9. Musica e festa al traguardo

- [ ] Musica di sottofondo, con il suo pulsante per spegnerla
- [ ] Coriandoli e squillo di tromba al traguardo, più ricchi se è un record

## 10. Danni visibili

- [x] Ammaccature, fanale rotto, lunotto incrinato e vapore dal motore; spariscono a ogni giro (v.4.1.0)
- [ ] Provarli sull'iPad: se si rompe troppo o troppo poco, e se gli urti fanno scattare il gioco

Non cambiano la guida. Quanto danneggia ogni urto è in `hurt` e `BUMP`, da quando si incrina il lunotto e esce il vapore in `CRACK` e `STEAM`, i punti dove la carrozzeria cede in `dents`, nel file di ogni veicolo in `veicoli/`. La carrozzeria ammaccata si calcola solo al momento dell'urto.

## 11. Tipi di strada

- [x] Fango e guado (Bosco; il fango anche nel Canyon, il guado anche in Islanda)
- [x] Il fango sporca il veicolo, il guado lo pulisce (v.15)
- [x] Rampe e curva sopraelevata (Canyon)
- [x] Dossi per i piccoli salti (Montagna)

## 12. Togliere la versione canvas

- [x] Portare alla versione 3D chi ha già installato la canvas sul tablet (v.16, `404.html`)
- [x] Togliere `canvas/` e sistemare la pagina iniziale e il README (v.16)
- [ ] Provare sull'iPad che le icone già installate aprano la v.16, con i record di prima

## 13. Sensazione di velocità

- [x] Verificare se l'auto è più lenta rispetto alla versione canvas: no, ma sembra più lenta
- [x] Aumentare solo l'effetto velocità, senza cambiare la guida (v.13)
- [x] Provare sull'iPad la sensazione di velocità: va bene
- [x] La nitidezza risale da sola anche durante la guida, quando c'è margine (v.25; tolto nella v.26)
- [x] Nitidezza fissa al 116%: i cambi durante la guida si vedevano come una brevissima interruzione (v.26)
- [x] In gara fotogrammi e nitidezza sono sempre visibili, anche se si tocca l'indicatore (v.26)
- [x] Misurare i fotogrammi al secondo sull'iPad A16 (v.24, rally, dentro il browser, con `?misura`):

  | Percorso | 133% | 116% | 100% | 133% con ostacoli |
  |---|---|---|---|---|
  | Isole Faroe | 57,7 | 56,7 | 57,3 | 53,4 |
  | Islanda | 54,5 | 57,2 | 56,9 | 47,9 |
  | Canyon | 49,6 | 54,6 | 55,6 | 48,6 |
  | Bosco | 49,3 | 54,5 | 55,5 | 46,5 |
  | Montagna | 47,8 | 55,0 | 56,6 | 49,0 |

- [x] Alleggerire i punti dove sull'iPad i fotogrammi scendono a 40 (v.36): montagne colorate, ghiaccio e laguna in Islanda, tulipani e città lontana in Olanda, polvere ovunque
- [x] Riprovare quei punti sull'iPad con la v.36 (`?auto&pista=islanda`, `?auto&pista=olanda`, `?auto&pista=montagna`): almeno 50 fotogrammi al secondo
- [x] Barconi tipici nei canali di Amsterdam: tjalk e luxe motor, fermi agli ormeggi (v.40)
- [ ] Riprovare sull'iPad le vie di Amsterdam con i barconi (`?auto&pista=olanda`): fotogrammi al secondo nel primo chilometro
- [ ] Provare sull'iPad la nitidezza fissa: niente interruzioni, almeno 50 fotogrammi al secondo anche con il gioco installato

Misurato prima della modifica, sugli stessi 500 metri (la strada larga 8,8 m fa da metro in tutte e due):

| | Canvas | 3D |
|---|---|---|
| 500 m a 60 km/h | 30,3 s | 30,0 s |
| 500 m a 100 km/h | 18,2 s | 18,0 s |
| 500 m a 160 km/h | 11,4 s | 11,3 s |
| Da fermo a 160 km/h, su strada piana e asciutta | 6,5 s | 6,5 s |
| Bordo strada 5 m davanti all'auto, a 160 km/h: larghezze di schermo al secondo | 1,5 | 0,8 |

La velocità è la stessa, ma vicino all'auto il terreno scorre sullo schermo a circa metà velocità: la telecamera canvas è più vicina (3 m dietro invece di 7) e ha un angolo più largo. Oltre i 20 m non c'è differenza. Nel gioco 3D inoltre i giri sono molto più lunghi (Bosco 4 km contro 1,2), gli alberi sono circa il doppio e mancavano la sfocatura del terreno e le strisce a bordo strada.

Cosa fa adesso la v.13, tanto di più quanto più si va forte; da fermi è tutto come prima:

- la telecamera si avvicina e si abbassa (da 7,1 a 5,3 m dietro, da 2,65 a 2,15 m di altezza) e la visuale si allarga da 67 a 81 gradi in verticale: accanto all'auto il terreno scorre il 36% più veloce;
- i sassi vicini diventano strisce lungo la strada;
- l'immagine vibra appena.

Se non bastasse resta l'altra strada, un'auto più veloce, per esempio 200 km/h: giri più corti, ma curve più difficili e sterzo, salti e fango da ritarare.

## 14. Tempo di gioco

- [x] Limite di 20 minuti ogni ora e 60 al giorno, da cambiare in `tempo.json` (v.13)
- [x] Menù segreto con codice, aperto tenendo premuto il numero di versione, per azzerare il timer dei 20 minuti (v.4.1.0)
- [x] Un suono a ogni tasto del tastierino (v.4.2.1)
- [ ] Provare il menù segreto sull'iPad: la pressione di 3 secondi e la tastiera dei numeri

## 15. Garage

- [x] Colore, numero e quattro cerchioni, che non cambiano la guida (v.24)
- [x] Numero fino a 999 (v.26)
- [x] Pneumatici, motore e sospensioni, che la cambiano (v.24)
- [x] Con più giocatori ognuno prepara il suo veicolo, prima che parta il primo (v.24)
- [x] Officina intorno al veicolo, e veicoli più dettagliati solo lì (v.24)
- [x] Chi gioca da solo ritrova il veicolo come l'ha preparato, anche sugli altri percorsi (v.32)
- [x] I veicoli dettagliati del garage anche nella schermata iniziale, sulla strada del percorso scelto (v.33)
- [x] Pneumatici, motore e sospensioni più evidenti: prontezza, frenata, coda che scivola, dondolio e vibrazioni, non solo la tenuta (v.4.1.0)
- [ ] Provare il garage sull'iPad: quanto si sentono le differenze di guida, fotogrammi al secondo

Il garage è facoltativo e deve restarlo: chi preme «Partenza» senza aprirlo guida il veicolo di serie. Con più giocatori le scelte valgono per la gara, rivincite comprese; chi gioca da solo le ritrova anche cambiando percorso, finché non chiude il gioco. Non dividono i record. I valori dell'assetto sono in `KIT`, in `index.html`.

## Ordine consigliato

1. Provare la v.4.2.1 sull'iPad (1, 2, 3, 10, 12, 13 e 15).
2. Monster truck (2).
3. Notte e neve (5).

Musica e festa al traguardo (9) è separato: si può fare in qualsiasi momento.
