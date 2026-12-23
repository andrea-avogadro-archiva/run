# Da fare

Lavori per **Ale Rally 3D** (`webgl/`). Quando un punto è finito si segna con `[x]`.

L'obiettivo è abbandonare poco per volta la versione canvas. Fino ad allora `canvas/` resta online così com'è, senza novità.

Vale per tutti: il gioco deve restare ad almeno 50 fotogrammi al secondo sull'iPad A16: il dettaglio viene prima dei fotogrammi. Il limite è il numero di pixel da colorare, quindi ogni aggiunta va misurata.

Il gioco 3D è pensato per i tablet:

- **Non verrà usato sui telefoni cellulari**: comandi, menù e prove si fanno solo sulle misure di un tablet.
- **Si sterza sempre e solo con le frecce**: lo sterzo inclinando il tablet, che c'è nella versione canvas, non va portato.

## 1. Portare i percorsi dalla versione canvas, uno alla volta

- [x] Bosco (v.3)
- [x] Canyon (v.3)
- [x] Montagna (v.3)
- [x] Provarli sull'iPad: fotogrammi al secondo, difficoltà, durata dei giri

Mantenere le proporzioni del percorso delle Faroe, più equilibrate tra strada e veicolo: strada larga 8,8 m, auto da rally larga circa 1,8 m.

## 2. Portare i veicoli dalla versione canvas

- [ ] Jeep
- [ ] Pickup
- [ ] Monster truck

Per ognuno sistemare anche il rumore del motore e la guida. I valori di partenza sono in `VEH`, in `canvas/index.html`. L'auto da rally c'è già.

## 3. Ostacoli

- [ ] Verificare quali ostacoli si possono aggiungere senza appesantire il disegno
- [ ] Mantenere l'effetto degli ostacoli che si rompono

Nella versione canvas la balla di fieno e il pupazzo di neve vanno in pezzi, i bidoni rotolano via, gli pneumatici si sparpagliano; il masso e i sassi caduti fermano la macchina.

## 4. Record con il nome del guidatore

- [x] Quando si fa un record, mostrare una schermata per inserire il nome del guidatore
- [x] Aggiungere una schermata con tutti i record, divisi per percorso, con nome e data (v.11)
- [ ] Dividerli anche per veicolo, quando ce ne sarà più di uno (il veicolo è già salvato con ogni record)

Per ogni percorso si salvano gli ultimi cinque record (`sterrato-webgl-<percorso>-top`). Se si faranno notte e neve (punto 5), decidere se dividere i record anche per ambiente.

## 5. Ambienti

- [ ] Capire se si può aggiungere la notte senza appesantire il disegno
- [ ] Capire se si può aggiungere la neve senza appesantire il disegno

## 6. Preparare il gioco 3D

- [x] Pubblicare la v.2
- [x] Mettere nel progetto i programmi di prova (`prove/`); `webgl/index.html` si modifica direttamente
- [x] Preparare il codice per avere più percorsi (`TRACKS` e `DRESS` in `webgl/index.html`)
- [x] Menù per scegliere il percorso
- [ ] Menù per scegliere il veicolo

Nella versione canvas la strada è un elenco di curve e salite, non una vera mappa: Bosco, Canyon e Montagna sono stati ridisegnati in pianta. Sono riconoscibili, non identici.

## 7. Più giocatori

- [x] Da 2 a 4 giocatori a turno, con nomi, classifica e rivincita (v.11)

Quando ci saranno gli ostacoli (punto 3), in una gara devono essere negli stessi punti per tutti i giocatori.

## 8. Comandi

- [x] Pulsante «In pista», con 2 secondi di penalità (v.9)

## 9. Musica e festa al traguardo

- [ ] Musica di sottofondo, con il suo pulsante per spegnerla
- [ ] Coriandoli e squillo di tromba al traguardo, più ricchi se è un record

## 10. Danni visibili

- [ ] Ammaccature, fanale rotto, lunotto incrinato e vapore dal motore; spariscono a ogni giro

Da fare insieme agli ostacoli (punto 3).

## 11. Tipi di strada

- [x] Fango e guado (Bosco; il fango anche nel Canyon)
- [x] Rampe e curva sopraelevata (Canyon)
- [x] Dossi per i piccoli salti (Montagna)

## 12. Togliere la versione canvas

- [ ] Portare alla versione 3D chi ha già installato la canvas sul tablet
- [ ] Togliere `canvas/` e sistemare la pagina iniziale e il README

Solo quando la versione 3D ha tutto quello che serve.

## 13. Sensazione di velocità

- [ ] Verificare se l'auto sembra lenta rispetto alla versione canvas, e se serve cambiare qualcosa

I numeri sono uguali nelle due versioni: 160 km/h al massimo, raggiunti in 6,5 secondi. Nel gioco 3D però i giri sono molto più lunghi (Bosco 4 km contro 1,2), gli alberi sono circa il doppio e mancano la sfocatura del terreno e le strisce a bordo strada. Due strade possibili:

- **Solo effetto velocità**: visuale che si allarga di più, telecamera più bassa, più dettagli vicino alla strada. La difficoltà non cambia.
- **Auto più veloce**, per esempio 200 km/h: giri più corti, ma curve più difficili e sterzo, salti e fango da ritarare.

## Ordine consigliato

1. Provare i nuovi percorsi sull'iPad (1).
2. Record, nomi e più giocatori (4 e 7).
3. Ostacoli e danni (3 e 10).
4. Veicoli (2).
5. Notte e neve (5).
6. Togliere la versione canvas (12).

Comandi, musica e festa al traguardo (8 e 9) e la sensazione di velocità (13) sono separati: si possono fare in qualsiasi momento.
