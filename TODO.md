# Da fare

Lavori per **Ale Rally 3D** (`webgl/`). Quando un punto è finito si segna con `[x]`.

L'obiettivo è abbandonare poco per volta la versione canvas. Fino ad allora `canvas/` resta online così com'è, senza novità.

Vale per tutti: il gioco deve restare a 60 fotogrammi al secondo sull'iPad A16, dove il margine è piccolo. Il limite è il numero di pixel da colorare, quindi ogni aggiunta va misurata.

## 1. Portare i percorsi dalla versione canvas, uno alla volta

- [ ] Bosco
- [ ] Canyon
- [ ] Montagna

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

- [ ] Quando si fa un record, mostrare una schermata per inserire il nome del guidatore
- [ ] Aggiungere una schermata con tutti i record, divisi per percorso e veicolo

Oggi il gioco 3D salva un solo tempo, senza nome (`sterrato-webgl-faroe-best`). Se si faranno notte e neve (punto 5), decidere se dividere i record anche per ambiente.

## 5. Ambienti

- [ ] Capire se si può aggiungere la notte senza appesantire il disegno
- [ ] Capire se si può aggiungere la neve senza appesantire il disegno

## 6. Preparare il gioco 3D

- [ ] Provare la v.2 sull'iPad (fotogrammi al secondo, suono) e pubblicarla
- [ ] Mettere nel progetto i file da cui si monta `webgl/index.html` e i programmi di prova, che ora sono in una cartella temporanea
- [ ] Preparare il codice per avere più percorsi: oggi è costruito solo attorno alle Faroe
- [ ] Menù per scegliere percorso e veicolo

Nella versione canvas la strada è un elenco di curve e salite, non una vera mappa: Bosco, Canyon e Montagna vanno ridisegnati in pianta. Devono essere riconoscibili, non identici.

## 7. Più giocatori

- [ ] Da 2 a 4 giocatori a turno, con nomi, classifica e rivincita

Da fare insieme ai record (punto 4), perché entrambi usano i nomi dei guidatori.

## 8. Comandi

- [ ] Pulsante «In pista», con 3 secondi di penalità

Si sterza solo con i pulsanti: lo sterzo inclinando il tablet, che c'è nella versione canvas, non va portato.

## 9. Musica e festa al traguardo

- [ ] Musica di sottofondo, con il suo pulsante per spegnerla
- [ ] Coriandoli e squillo di tromba al traguardo, più ricchi se è un record

## 10. Danni visibili

- [ ] Ammaccature, fanale rotto, lunotto incrinato e vapore dal motore; spariscono a ogni giro

Da fare insieme agli ostacoli (punto 3).

## 11. Tipi di strada

- [ ] Fango e guado (Bosco; il fango anche nel Canyon)
- [ ] Rampe e curva sopraelevata (Canyon)
- [ ] Dossi per i piccoli salti (Montagna)

Da fare insieme al percorso che li usa (punto 1).

## 12. Togliere la versione canvas

- [ ] Portare alla versione 3D chi ha già installato la canvas sul tablet
- [ ] Togliere `canvas/` e sistemare la pagina iniziale e il README

Solo quando la versione 3D ha tutto quello che serve.

## Ordine consigliato

1. Preparare il gioco 3D (6).
2. Record, nomi e più giocatori (4 e 7).
3. Bosco, con fango, guado, primi ostacoli e danni (1, 3, 10 e 11).
4. Veicoli (2).
5. Canyon e Montagna (1 e 11).
6. Notte e neve (5).
7. Togliere la versione canvas (12).

Comandi, musica e festa al traguardo (8 e 9) sono separati: si possono fare in qualsiasi momento.
