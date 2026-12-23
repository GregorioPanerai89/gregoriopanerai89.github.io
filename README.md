# Portfolio artistico-scientifico / Art & science portfolio

Template statico bilingue, modificabile con VS Code. Nessuna dipendenza o compilazione.

## Apri in locale

1. Estrai lo ZIP e apri questa cartella in VS Code (File > Apri cartella).
2. Puoi aprire `index.html` nel browser, ma per testare i percorsi delle lingue usa un server locale.
3. Dal terminale di VS Code, se hai Python 3, avvia `python3 -m http.server 8000` (su Windows puoi usare `py -m http.server 8000`). In alternativa usa un'estensione di anteprima locale.
4. Visita **http://localhost:8000/**. Termina il server con Ctrl+C.

## Personalizza

- `index.html`: versione italiana.
- `en/index.html`: versione inglese. Mantieni gli stessi contenuti, tradotti.
- `css/style.css`: palette, tipografia, layout responsivo.
- `js/soundcloud.js`: configurazione dei brani condivisa tra entrambe le versioni.
- `assets/`: immagini e documenti.

Modifica nome, titoli, biografia, descrizioni delle opere, ricerche, pubblicazioni e contatti. I testi tra parentesi quadre sono segnaposto, non informazioni reali. Per le immagini sostituisci il blocco `project-media placeholder` usando gli esempi nei commenti HTML. Scrivi un alt descrittivo per ogni immagine. Sostituisci il motivo decorativo della home con oppure senza una tua opera se lo desideri. Usa lo stesso nome reale in entrambe le versioni. Per una pubblicazione reale, inserisci l'anno e un collegamento al DOI o a una pagina pubblica.

## SoundCloud

1. Apri il tuo brano o playlist pubblico su SoundCloud; assicurati che sia incorporabile.
2. Vai su **Condividi / Share > Embed** e copia l'URL del brano oppure l'attributo `src` dell'iframe proposto. Non inserire link segreti o brani privati in file pubblici.
3. In `js/soundcloud.js`, sostituisci le stringhe vuote di `work1` e `work2` con i link HTTPS. Per una playlist o per un embed con caratteristiche particolari è preferibile usare l'URL src fornito da SoundCloud.
4. Modifica i titoli e le descrizioni delle due composizioni in ciascuna pagina. I due player verranno caricati al clic, senza riproduzione automatica.
5. Per un terzo brano, aggiungi `work3` alla configurazione e duplica un blocco `sound-card` in entrambe le pagine, cambiando `data-track="work3"` e `data-title`.
6. Dopo la pubblicazione, prova la riproduzione. Dipende dalle autorizzazioni e disponibilità del brano e dalla connessione a SoundCloud.

Guida ufficiale: https://help.soundcloud.com/hc/en-us/articles/115003453587-Embedding-a-track-or-playlist

Il player è un contenuto di terze parti: viene caricato soltanto dopo un clic. Valuta l'informativa privacy appropriata alle funzioni che aggiungerai al sito.

## Pubblicazione gratuita su GitHub Pages

1. Crea un account su https://github.com/ (se non lo possiedi).
2. Crea un repository **Public** chiamato esattamente `TUO-USERNAME.github.io`, con il tuo username al posto del segnaposto.
3. Nella pagina del repository scegli **Add file > Upload files** e trascina il contenuto della cartella estratta (non la cartella esterna). In alternativa usa Git da VS Code. Assicurati che index.html, en/, css/, js/, assets/ e .nojekyll siano nella radice; se il caricamento web non include i file nascosti, crea .nojekyll direttamente su GitHub.
4. Seleziona **Commit changes**.
5. Apri **Settings > Pages**, scegli **Deploy from a branch**; poi seleziona `main` e `/(root)` e salva.
6. Attendi che GitHub Pages completi la pubblicazione. Visita `https://TUO-USERNAME.github.io/` e prova anche `/en/`.

Per aggiornare il sito, modifica i file in VS Code e salva; carica i file modificati sullo stesso repository, oppure usa Git commit e push. Non pubblicare password, token o dati riservati.

Guida ufficiale: https://docs.github.com/en/pages/quickstart
