# Log — cronologia delle operazioni

Ordine cronologico, più recente in fondo.

- **Setup iniziale**: caricati i file del sito già iniziato (6 pagine
  HTML, `style.css`, `script.js`, logo, immagini). Analizzato lo stato:
  buon punto di partenza, non un abbozzo.
- **Consolidamento CSS**: ripulito `style.css` da 5 blocchi di patch
  sovrapposte con `!important`, in un unico foglio coerente (~473
  righe). Confermata la direzione stilistica (nero/rosso/fucsia, Raleway
  maiuscolo, motivo angolo tagliato).
- **Conferma logo**: verificato che `logo-arrara.png` caricato dall'utente
  fosse identico (md5) a quello già in uso — nessuna modifica necessaria,
  poi ricopiato esplicitamente su richiesta.
- **Conferma immagine hero**: stesso pattern — `home-page-arrara-parallax.jpeg`
  era già l'immagine hero della home, confermato byte-per-byte.
- **Rimozione testo header**: tolto "GRAFICHE ARRARA" e poi anche
  "TIPOGRAFIA · LITOGRAFIA" accanto al logo, su richieste successive.
- **Hero full-bleed**: immagine hero della home resa a piena larghezza
  (edge-to-edge) tramite variabile CSS `--frame-pad-x`, mantenendo la
  cornice a taglio d'angolo (che essendo una pseudo-classe dell'hero si
  è automaticamente estesa con lui).
- **Hover — titolo fluttuante**: aggiunta animazione di bobbing verticale
  al titolo delle card al passaggio del mouse (`@keyframes titleFloat`).
- **Hover — alone interno rosso**: aggiunto `box-shadow: inset` alle
  card, oltre al bagliore esterno già presente.
- **Problema visualizzazione mobile**: l'utente non riusciva a vedere le
  anteprime HTML correttamente su telefono (Chrome riceveva i file via
  `content://` invece di `file://`, mostrando testo grezzo senza stile).
  Provate varie soluzioni (download+apertura manuale, `file:///` diretto)
  senza successo definitivo. **Soluzione adottata**: generare
  screenshot statici (immagini JPG) del sito via `wkhtmltoimage`, che si
  vedono in modo affidabile su qualsiasi dispositivo.
- **Bug alt-text**: risolto un caso in cui il testo alternativo
  descrittivo dell'immagine hero appariva sovraimpresso (quando
  l'immagine non si caricava, es. aprendo `index.html` senza gli asset
  a fianco). Svuotato l'`alt` dell'immagine hero.
- **Secondo logo in header**: aggiunta una seconda copia (più piccola)
  del logo accanto a quello principale, al posto del testo rimosso.
- **Cornice hero arretrata**: la cornice a taglio d'angolo dell'hero è
  stata scostata di 26px dal bordo dell'immagine (che resta a piena
  larghezza), invece di essere a filo pagina.
- **Struttura progetto**: creata organizzazione `raw/` (materiali
  grezzi: codice, immagini, font, testi estratti, screenshot),
  `src/` (sito in produzione), primo abbozzo di `wiki/` e `CLAUDE.md`.
- **Sistema wiki completo**: create tutte le pagine wiki previste
  (`index.md`, `project-overview.md`, `brand.md`, `visual-style.md`,
  `site-architecture.md`, `pages.md`, `components.md`,
  `animation-system.md`, `code-review.md`, `improvement-plan.md`,
  `log.md`) e aggiornato `CLAUDE.md` con le regole operative per le
  prossime sessioni.
- **Discussione rimandata**: l'utente ha proposto di caricare esempi di
  layout per i box di categoria da riprodurre graficamente — da
  riprendere quando avrà il materiale pronto.
- **Prima immagine reale al posto del placeholder**: caricata
  `raw/immagini/PASTEL.png` (foto di packaging/branding per il cliente
  "Pastel", pasticceria/caffetteria — box, macaron, tartellette su
  marmo). Convertita e ottimizzata in `src/portfolio-hero-pastel.jpg`
  (da PNG 3.4MB a JPG ~370KB, ridimensionata a 2000px). Aggiunta la
  classe `.subhero-portfolio` in `style.css` per usarla come sfondo
  della sola subhero di `portfolio.html`, al posto del placeholder
  condiviso `home-hero.jpg`. Primo passo della priorità #2 in
  `improvement-plan.md`: le altre pagine (`progettazione`, `produzione`,
  `azienda`, `contatti`) e le card della home restano ancora sul
  placeholder.
- **Overlay più chiaro sulla subhero Portfolio**: su richiesta
  dell'utente, il gradiente scuro sopra `portfolio-hero-pastel.jpg` è
  stato reso meno opaco (da `.35` a `.08` sul lato destro, da `.88` a
  `.42` al centro), per rendere l'immagine reale più leggibile mantenendo
  il testo a sinistra ancora ben contrastato.
- **Fix angolo tagliato — sistemico, su tutto il sito**: notato che il
  motivo "angolo tagliato" era solo una linea decorativa disegnata sopra
  lo sfondo (via `::before`/`::after` con mask "exclude"), non un vero
  ritaglio: sfondi/immagini restavano rettangolari e "sbordavano" nel
  triangolo tagliato in alto a sinistra (visibile soprattutto con foto,
  es. la subhero Portfolio). Corretto alla radice aggiungendo
  `clip-path:polygon(...)` (stesso poligono del bordo, 34px o 24px a
  seconda della scala) direttamente nelle regole condivise di
  `style.css`: quella dei pannelli grandi (`.subhero,.final-cta,
  .map-block,.process-card,.service,.project-card,.hero-panel-image`) e
  quella delle card piccole (`.link-card,.feature-card`). Rimosso il
  clip-path locale, ormai ridondante, da `.subhero-portfolio`. Verificato
  su home (hero, link-card, feature-card), Produzione (subhero) e
  Contatti (map-block): angolo sempre pulito, nessun elemento più
  "sbordante".
- **Bagliori hover molto più evidenti in tutto il sito**: su richiesta
  dell'utente, intensificati tutti i box-shadow/text-shadow che si
  attivano al passaggio del mouse in `style.css`: alone principale delle
  card (`.link-card`, `.feature-card`, `.process-card`, `.service`,
  `.project-card` — raddoppiato blur e opacità, `filter:brightness`
  1.05→1.14), sottolineatura del menu (`.main-nav a::after`, 1px→2px con
  doppio bagliore), simbolo "+" dell'hero e delle card, link testuali
  (`.text-link`, `.outline-link`), pulsanti CTA (`.cta-button`,
  `.form-button`). Verificato applicando temporaneamente la classe hover
  a una card home (rimossa subito dopo lo screenshot): alone rosso/fucsia
  molto più diffuso e visibile rispetto a prima.
- **Rimosso il doppio logo nell'header**: le 6 pagine avevano due `<img>`
  identici (`.brand-mark` + `.brand-mark-secondary`, entrambi
  `logo-arrara.png`) affiancati nel link `.brand`. Su richiesta
  dell'utente rimosso il secondo, mantenendo un solo logo in alto a
  sinistra con `alt="Grafiche Arrara"` (spostato dal secondo img, per
  mantenere l'accessibilità sulle pagine dove il link `.brand` non ha
  `aria-label`). Rimossa anche la regola CSS `.brand-mark-secondary`,
  ormai inutilizzata.
- **Bug cache del browser risolto alla radice**: l'utente ha segnalato
  che la subhero Portfolio mostrava ancora l'immagine vecchia dopo le
  modifiche — causa: il browser teneva in cache `style.css` (il server
  di sviluppo Python non manda header di cache), quindi le modifiche
  CSS non venivano viste finché non si forzava un refresh. Risolto in
  modo permanente aggiungendo `?v=1` ai link di `style.css`/`script.js`
  in tutte e 6 le pagine — vedi la convenzione descritta in
  `site-architecture.md` (da incrementare a ogni modifica rilevante di
  CSS/JS).
- **Fix bug "Progettazione" evidenziato in home**: il link
  "Progettazione" nel menu di `index.html` aveva `class="active"` per
  errore (probabilmente copiato da `progettazione.html`). Rimosso: in
  home nessuna voce del menu deve risultare evidenziata.
- **Nuova feature: intro animata sulla home (lampadina → logo)**.
  Concept dell'utente: su sfondo nero, una piccola lampadina si accende
  e si trasforma nel logo Arrara, come "video di caricamento" prima
  della home — l'utente non ha ancora un video reale pronto, quindi
  realizzata per ora un'animazione CSS/SVG equivalente (struttura
  pensata per essere sostituita da un `<video>` reale in futuro, vedi
  `improvement-plan.md` punto 7). Solo su `index.html`, solo la prima
  volta per sessione (`sessionStorage`), non saltabile, ~3s, rispetta
  `prefers-reduced-motion`. Dettagli tecnici completi in `components.md`.
  Verificato via test "al rallentatore" (animazioni temporaneamente
  rallentate 13x, solo per QA in sessione) che ogni fase renderizza
  correttamente, poi verificato il ciclo completo a velocità reale e la
  non-ripetizione alla seconda visita.
- **Scoperto un bug di cache specifico del pannello Browser di anteprima**
  (non del sito): `localhost:8000` veniva servito con contenuti vecchi
  anche dopo riavvio del server e nuova tab, mentre `curl` confermava che
  il server rispondeva correttamente. Soluzione: usare `127.0.0.1:8000`
  invece di `localhost:8000` nel pannello di anteprima per bypassare la
  cache. Non è un problema che riguarda i visitatori reali del sito.
- **Intro home — lampadina più realistica e durata estesa a ~7s**: su
  richiesta dell'utente. La lampadina non è più solo line-art: vetro con
  gradiente radiale (effetto lucido/riflesso), filamento a spirale
  (curve invece di zig-zag), base metallica con gradiente e più fili di
  vite, due "reofori" (fili) che collegano il filamento alla base.
  Aggiunta anche una fase di colore in due passaggi — il bagliore parte
  bianco/giallo caldo (come una vera lampadina a incandescenza) e solo
  durante la dissolvenza verso il logo vira al rosso/fucsia del brand,
  per una transizione motivata invece di un salto di colore brusco.
  Timeline estesa da ~2.2s a ~7s totali (accensione più lenta e con un
  lieve sfarfallio iniziale, hold più lungo, dissolvenza finale invariata
  nella durata ma spostata più avanti) — vedi i tempi esatti in
  `components.md`. `script.js` aggiornato di conseguenza (attesa prima
  della dissolvenza dell'overlay portata da 2.6s a 6.5s).
  Verificato con una tecnica di "scrub" preciso (Web Animations API:
  pausa le animazioni e imposta `currentTime` a un valore esatto in ms,
  bypassando l'attesa in tempo reale) su più istanti chiave: lampadina
  spenta, lampadina accesa (bianco caldo), dissolvenza a metà, logo
  finale — tutte le fasi corrette.
- **Chiarito un equivoco**: l'utente vedeva un tasto del menu
  "sottolineato" tornando in home nel pannello di anteprima condiviso —
  non era un bug del sito ma il cursore del mouse dell'automazione
  rimasto per errore sopra quel link (essendo lo stesso pannello
  condiviso, l'artefatto era visibile anche all'utente). Risolto
  spostando il cursore fuori dalla nav dopo i test; il codice non aveva
  bisogno di modifiche (già verificato pulito in una sessione precedente).
- **Bug scoperto e corretto: versioni `?v=` disallineate**. Notato che
  solo `index.html` era stato aggiornato a `?v=3` negli interventi
  precedenti, mentre le altre 5 pagine erano rimaste a `?v=1` nonostante
  `style.css` fosse cambiato più volte nel frattempo (rischio reale di
  cache-visitatore con contenuti vecchi). Riallineate tutte e 6 le
  pagine.
- **Eccezione di stile: Portfolio in versione chiara** (richiesta
  esplicita dell'utente, in deroga alla regola "mai sfondo chiaro" di
  `visual-style.md`). Chiarito con l'utente che l'eccezione riguarda
  **l'intera pagina**, header e footer inclusi (non solo l'area
  centrale) — vedi domanda di chiarimento e risposta in questa sessione.
  Realizzato con scoping `body.portfolio-page`, per non toccare le altre
  5 pagine che condividono lo stesso `style.css`:
  - Pagina grigio molto chiaro (`#f4f3ef`), card/zone di contenuto
    bianche (`#fff`) — l'alternanza crea le "zone bianche e grigio
    molto chiaro" richieste.
  - **Problema scoperto e risolto**: il logo (`logo-arrara.png`) ha il
    testo "ARRARA GRAFICHE 1923" in bianco puro *dentro il file
    immagine* — invisibile su sfondo chiaro. Generata una variante
    `logo-arrara-dark.png` via script Python/Pillow: i pixel bianchi
    (color puro, distinto dal rosso dell'icona) ricolorati in `#1a1a1a`,
    icona rossa lasciata invariata. Usata solo nell'header di
    `portfolio.html`.
  - Testi principali ricoloriti in scuro (`#1a1a1a` / grigio scuro),
    mantenendo rosso/fucsia dove già presenti (sottolineatura nav,
    pulsanti CTA) e aggiungendo un piccolo accento rosso nuovo (linea
    sotto il titolo di ogni card portfolio) per rispettare la richiesta
    di lasciare "alcuni testi rossi".
  - Motivo "angolo tagliato": linea da bianca a scura
    (`rgba(20,20,20,.35)`) — più autentico come richiamo alle vere
    crocette di stampa (nere su carta bianca) rispetto al bianco su nero
    usato nel resto del sito.
  - Hover delle card ridisegnato per lo sfondo chiaro (ombra leggera +
    bordo rosso sottile, invece dell'alone interno pensato per sfondi
    scuri).
  - Verificato su desktop e mobile (incl. menu hamburger a schermo
    intero, anch'esso ricolorato) tramite screenshot e controlli diretti
    di `getComputedStyle` (più affidabili in questa sessione, lo
    screenshot del pannello di anteprima ha avuto alcuni scatti/blocchi
    temporanei non legati al codice).
- **Video reale per l'intro home, al posto della lampadina disegnata**.
  L'utente ha fornito un video generato con Adobe Firefly (lampadina che
  si accende di rosso, 8s, 1920×1080). Installati **Homebrew e ffmpeg**
  sul Mac dell'utente (non presenti di default) — l'utente ha eseguito
  di persona i comandi che richiedevano la password di amministratore,
  guidato passo passo.
  - **Problema scoperto**: il video sorgente finiva con una propria
    ricostruzione IA del logo, con l'anno sbagliato ("1933" invece di
    "1923") e uno stile diverso dal logo reale — usarlo così com'è
    avrebbe mostrato un logo scorretto in home.
  - **Soluzione**: tagliato il video ai primi 4.2s (solo la lampadina,
    verificato il punto di taglio frame per frame), poi composto con
    ffmpeg (`filter xfade`, transizione "fade" 0.8s) insieme a una scena
    del logo reale generata da zero con Python/Pillow (logo vero,
    `logo-arrara.png`, su sfondo quasi nero). Video finale ~7.4s,
    qualità alta (crf 15, ~2.5 Mbps, in linea con l'originale).
  - Rimossa la vecchia animazione CSS/SVG della lampadina (bulb line-art)
    e il crossfade separato verso il logo: ora tutto è dentro l'unico
    file video. `script.js` aggiornato di conseguenza (attesa portata a
    7.5s). File sorgente originale spostato in
    `raw/video/intro-lampadina-firefly.mp4` (materiale grezzo, non
    modificabile), il video finale composito vive in
    `src/intro-completo.mp4`.
  - **Due correzioni su feedback dell'utente dopo la prima resa**:
    (1) rimosso un alone/glow sfocato attorno al logo finale nella scena
    composita — l'utente lo trovava "sporco", ora il logo appare pulito
    su sfondo quasi nero; (2) il video aveva una dimensione fissa
    centrata e si vedeva il bordo rettangolare sopra lo sfondo della
    pagina — risolto rendendolo a schermo intero
    (`object-fit:cover`, nessun contenitore di dimensione fissa).
  - Verificato con `ffmpeg -ss <t> -frames:v 1` per estrarre e ispezionare
    fotogrammi precisi in ogni fase (lampadina, transizione, logo finale)
    e via browser con scrubbing diretto (`video.currentTime`).
- **Ulteriori rifiniture dell'intro su una serie di feedback ravvicinati
  dell'utente**, nella stessa sessione:
  1. **"più piccola e discreta" + barra di caricamento**: il video è
     tornato a una dimensione piccola e discreta (non più a schermo
     intero) con una barra di avanzamento sottile sotto, che si riempie
     nella stessa durata del video.
  2. **"non far vedere il riquadro"**: anche da piccolo, il video
     mostrava un bordo rettangolare percepibile sopra lo sfondo della
     pagina. Prima corretto con un `mask-image` CSS (radiale), poi
     rifinito ulteriormente (raggio/sfumatura insufficienti lasciavano
     intravedere un angolo arrotondato) fino a una sfumatura molto
     anticipata e ampia che elimina ogni bordo percepibile.
  3. **"barra più dinamica"**: aggiunto un riflesso bianco che scorre
     dentro la parte riempita della barra e un bagliore che pulsa, oltre
     al semplice riempimento lineare.
  4. **"effetto stampa più realistico"**: sostituita la dissolvenza
     semplice tra lampadina e logo con `xfade=transition=hrwind` (un
     effetto "vento" orizzontale con striature), più organico di un wipe
     geometrico netto.
  5. **Bug scoperto durante queste rifiniture**: applicando una
     vignettatura incisa nel video (per rendere i bordi affidabilmente
     neri, non dipendendo solo dal CSS), un primo tentativo con formato
     `rgb24` nel filtro `blend` di ffmpeg ha colorato la lampadina di
     **verde** invece che rossa. Causa: `blend=multiply` con `rgb24`
     (formato packed) gestisce male i piani colore; risolto usando
     `gbrp` (RGB planare), che dà il risultato cromaticamente corretto.
  6. Aggiunto anche `-movflags +faststart` in fase di encode, per un
     corretto streaming/seek del video via browser (mancava nelle
     versioni precedenti).
- **Aggiunta sequenza di icone sotto la barra di caricamento**: su
  richiesta dell'utente, 4 piccole icone SVG bianche a tema
  progettazione/stampa (matita, layout, stampante, goccia d'inchiostro)
  compaiono una alla volta, in sequenza, con un rapido fade-in/out
  ciascuna, durante la fase finale dell'intro (quando il logo si
  assesta). Tratto reso più sottile (`stroke-width` da 1.6 a 1.1) su
  ulteriore richiesta, per coerenza con lo stile "wireframe" sottile già
  usato altrove nel sito (numeri di sezione, eyebrow).
- **Logo finale ingrandito del 25%**: rigenerata la scena del logo
  (Python/Pillow, `logo_w` da 620px a 775px su tela 1920×1080) e
  ricomposto il video con la stessa pipeline (vignetta `gbrp` +
  `xfade=hrwind` + `faststart`).
- **Aggiunta una piccola transizione tra pagine**, su richiesta
  dell'utente, presente su tutte e 6 le pagine: dissolvenza a nero in
  uscita (al click su un link interno, che ritarda la navigazione di
  320ms) e in entrata (al caricamento di ogni pagina). Esclusi
  esplicitamente da questo comportamento: le ancore nella stessa pagina
  (es. "Vai alle sezioni" in home), i link esterni, i link
  `target="_blank"` e i click con tasti modificatori (Cmd/Ctrl aprono in
  nuova scheda normalmente). Rispetta `prefers-reduced-motion`
  (nessun ritardo, overlay istantaneo). Verificato: click su un link di
  navigazione → dissolvenza → pagina nuova → overlay tornato trasparente;
  click su un'ancora `#sezioni` → nessuna dissolvenza, solo scroll.
- **Nuova immagine hero della home**: sostituita `home-page-arrara-parallax.jpeg`
  con `home-hero-stationery.jpg`, un mockup fotografico (generato con
  Gemini) di cancelleria/materiali brandizzati Arrara — biglietti da
  visita, notebook, matite, gomma, carta intestata — su sfondo grigio
  scuro con nastri rossi/fucsia decorativi. File fornito dall'utente in
  `~/Downloads`, ottimizzato (ridimensionato a 2000px, compresso) e
  copiato in `src/`. Il vecchio file resta su disco ma non è più
  referenziato da nessuna pagina.
  Su richiesta dell'utente ("alza i testi"), il blocco di testo
  sull'hero (`.hero-copy-overlay`) è stato spostato più in alto:
  `top` da 50% a 34% (36% nei breakpoint mobile), per adattarsi meglio
  alla nuova immagine.
- **Hero della home animato con un video**: l'utente ha fornito un
  secondo file (`~/Downloads/vorrei_che_questa_immagine_fos.mp4`, 1280×720,
  10s) che mostra la stessa scena di cancelleria brandizzata mentre si
  "assembla" — scrivania vuota, nastri rosso/fucsia che scorrono, poi
  tutti gli oggetti (notebook, biglietti, matite, gomme, graffette)
  che appaiono in sequenza fino alla composizione completa (la stessa
  dell'immagine statica appena impostata). Copiato in `src/` come
  `home-hero-build.mp4` (ri-codificato senza audio, `faststart` per lo
  streaming). L'`<img>` dell'hero è diventato un `<video autoplay muted
  playsinline poster="home-hero-stationery.jpg">`: gioca una sola volta
  al caricamento (niente `loop` — un riavvio brusco da "scrivania vuota"
  sarebbe stridente) e resta fermo sull'ultimo fotogramma (la
  composizione completa) finché non si ricarica la pagina. Il filtro
  scurente e il parallasse allo scroll già esistenti (`script.js`,
  `.home-hero-image`) si applicano invariati, essendo basati sulla
  classe e non sul tag. Aggiunta gestione `prefers-reduced-motion`:
  toglie `autoplay` e porta il video direttamente all'ultimo fotogramma
  (niente riproduzione, ma comunque la scena completa, non quella
  vuota).
- **Due rifiniture sull'hero video, su richiesta dell'utente**:
  1. **Timing**: il video hero partiva subito all'autoplay, in parallelo
     all'intro — quando l'intro finiva, l'animazione di assemblaggio era
     già a metà o conclusa e l'effetto si perdeva. Tolto `autoplay` dal
     tag e sostituito con un avvio esplicito via `script.js`
     (`startHeroVideo()`), chiamato solo a intro conclusa
     (dentro `finishIntro`) — o subito, se l'intro non parte affatto
     (già vista in sessione, o `prefers-reduced-motion`). Rimosso anche
     il `poster` iniziale (mostrava la scena già completa, creando un
     salto visivo prima che il video ripartisse dalla scrivania vuota).
  2. **Qualità**: ricodificato `home-hero-build.mp4` con `crf` più basso
     (da 18 a 14, più alta qualità, bitrate ~3.25 Mbps invece di ~2.2).
  3. **Cornice ed effetto in alto**: rimossa la cornice a taglio d'angolo
     dell'hero (`.hero-panel-image::before/::after` — su richiesta
     esplicita, "elimina cornice della hero"). Lo spazio liberato è
     stato riusato per una sfumatura nera in alto (`linear-gradient`
     dall'alto, ~90% opaco a trasparente, altezza responsive
     `clamp(120px,16vw,220px)`), per un passaggio morbido tra l'header e
     il video sottostante invece di un taglio netto.
- **Watermark Gemini rimosso dal video hero**: il video fornito
  dall'utente aveva un piccolo watermark a forma di stella/scintilla
  (tipico dei contenuti generati con Gemini) in basso a destra
  (~1160,595 su un fotogramma 1280×720). Rimosso alla fonte con il
  filtro `delogo` di ffmpeg (`delogo=x=1115:y=550:w=95:h=95`) prima
  della codifica finale — verificato via estrazione di fotogrammi che
  non lascia artefatti visibili.
- **Sincronizzato l'oscuramento e il testo con la fine dell'animazione
  hero** (richiesta esplicita: "non fosse ancora scuro... l'alone scuro
  comparisse solo quando interviene il testo... a fine animazione").
  Prima il filtro scurente (`brightness(.5)`) era applicato sempre, fin
  dal primo fotogramma, e il testo (`.hero-copy-overlay`, `.hero-plus`)
  era sempre visibile. Ora:
  - Il video riproduce l'assemblaggio a piena luminosità (solo
    `contrast`/`saturate`, niente `brightness` ridotta).
  - Quando il video termina (evento `ended`, gestito in `script.js`),
    si attiva la classe `.is-dimmed` sul video (`brightness(.5)`, con
    `transition:filter 1.1s ease` per una dissolvenza morbida) e insieme
    compaiono in dissolvenza (`opacity`, 1.1s) sia il testo che l'icona
    "+" di scroll.
  - Rete di sicurezza: se l'evento `ended` non dovesse scattare per
    qualche motivo, un timeout a 11.5s dall'avvio forza comunque la
    comparsa di testo e oscuramento.
  - `prefers-reduced-motion`: oscuramento e testo compaiono da subito,
    nessuna attesa.
- **Rifinitura di formato dell'hero, in più passaggi successivi**
  (richieste esplicite dell'utente): il video, che prima riempiva tutto
  il pannello, è stato ridotto e riposizionato: ancorato in alto (subito
  sotto la barra di navigazione, non più centrato verticalmente), con
  altezza automatica in base al suo rapporto d'aspetto nativo (16:9)
  invece di essere stirato. Aggiunta una maschera CSS (`mask-image`,
  gradiente lineare) sui bordi del video per farlo sfumare nel nero di
  sfondo del pannello invece di un taglio netto. Dimensione finale
  (dopo due richieste di ingrandimento successive): larghezza **74%**
  del pannello (partito dal 50%, poi 62%, infine 74%), centrato
  (`left:13%`). Sfumatura nera aggiunta su **tutti e 4 i lati**:
  in alto e in basso tramite `.hero-panel-image::before`/`::after`
  (`linear-gradient` verticale, stessa tecnica già usata per il
  passaggio header→hero), a sinistra e destra tramite la `mask-image`
  sul video stesso.
- **Bug scoperto e corretto: sfumatura in basso invisibile**. L'utente
  ha segnalato che la sfumatura inferiore non si vedeva. Causa: la
  regola condivisa per `::after` (usata altrove per la lineetta
  diagonale del motivo "angolo tagliato") imposta `width:49px` e
  `transform:translateY(34px) rotate(-45deg)` — non avendole annullate
  nell'override per `.hero-panel-image::after`, la sfumatura veniva
  renderizzata come una fetta di 49px ruotata e fuori posizione invece
  che come barra a piena larghezza. Risolto aggiungendo `width:auto` e
  `transform:none` espliciti nell'override.
- **Animazione hero raddoppiata di velocità**: `heroVideo.playbackRate = 2`
  impostato in `script.js` prima di avviare la riproduzione (il video da
  10s ora si vede in ~5s). L'evento `ended` scatta comunque
  correttamente a velocità aumentata; la rete di sicurezza è stata
  accorciata di conseguenza (da 11.5s a 6.5s dall'avvio).
- **Bug scoperto e corretto: fotogramma fermo visibile all'avvio
  dell'hero**. L'utente segnalava di vedere "un'immagine statica"
  invece del video all'inizio. Causa: `startHeroVideo()` veniva chiamato
  dentro `finishIntro`, cioè **dopo** che la dissolvenza dell'intro
  (`.is-done`, transizione di opacità ~0.55s) fosse completamente
  terminata — ma durante quei ~550ms l'overlay diventa progressivamente
  trasparente, rendendo visibile l'hero sottostante, il cui video era
  ancora fermo sul primo fotogramma (la scrivania vuota) perché non
  ancora avviato. Risolto spostando la chiamata a `startHeroVideo()` nel
  punto in cui si aggiunge `.is-done` (inizio della dissolvenza), non
  più dentro `finishIntro` (fine dissolvenza) — così il video è già in
  movimento nel momento in cui l'intro comincia a diventare trasparente.
- **Serie di rifiniture rapide su richiesta dell'utente**:
  - **Intro ingrandita del 25%**: video (`clamp(150-260px)` →
    `clamp(188-325px)`), barra di caricamento (`clamp(120-190px)` →
    `clamp(150-238px)`) e icone (26px → 33px) del widget di caricamento
    iniziale, tutti scalati proporzionalmente.
  - **L'hero non riparte più tornando in home**: solo l'intro
    (lampadina→logo) aveva un flag di sessione; il video hero
    (assemblaggio cancelleria) ripartiva da capo ogni volta che si
    tornava sulla home da un'altra pagina. Aggiunto un secondo flag
    `sessionStorage.arraraHeroPlayed`: se già impostato, il video salta
    direttamente all'ultimo fotogramma (già scuro, testo già visibile),
    senza rigiocare l'animazione — stesso meccanismo già usato per
    `prefers-reduced-motion`.
  - **Bug scoperto e corretto: fascia nera vuota sotto l'hero**. Dopo
    aver rimpicciolito e riposizionato il video (ancorato in alto, 74%
    di larghezza), il pannello (`.hero-panel-image`) manteneva ancora il
    vecchio `min-height:clamp(520px,62vw,880px)` — dimensionato per il
    vecchio video a schermo intero. Con tutti i figli del pannello
    (video, testo, "+") posizionati `absolute` (fuori dal flusso), il
    pannello non aveva più nulla che ne determinasse l'altezza
    naturalmente, quindi restava alto quanto il vecchio `min-height`,
    lasciando una fascia nera vuota tra il fondo del video (più corto) e
    la sezione successiva. Risolto riducendo il `min-height` a
    `clamp(320px,47vw,560px)`, proporzionato alla nuova altezza reale del
    video (74% larghezza, rapporto 16:9). Rimossi anche due
    `min-height` residui nel breakpoint mobile, ormai incoerenti con le
    nuove dimensioni basate sul rapporto d'aspetto.
  - **Zoom lento sull'hero a fine animazione**: quando il video termina
    e compaiono oscuramento/testo (`revealHeroContent`), parte anche uno
    zoom lento e continuo (`startHeroZoom`, 9s, easing quadratico,
    scala da 1.018 a 1.09) per dare un leggero movimento sotto ai testi
    invece di un fotogramma completamente fermo. Implementato con una
    variabile CSS dedicata (`--hero-zoom`, usata nel `transform` insieme
    a `--hero-parallax`) aggiornata via `requestAnimationFrame` in JS,
    per non entrare in conflitto con la transizione veloce (`.08s`)
    già usata per il parallasse allo scroll. Disattivato se
    `prefers-reduced-motion`.
  - **Le 5 card di navigazione sotto l'hero rimpicciolite**: su
    richiesta esplicita, ridotte dimensione (`min-height` 310px→230px,
    padding 36×30px→26×22px) e font (numero 20px→15px, titolo
    24px→18px, testo 16px→13px) delle 5 `.link-card` (Progettazione,
    Produzione, Portfolio, Azienda, Contatti). Le `.feature-card`
    ("Progetti in evidenza", sezione diversa) restano invariate: le
    regole condivise sono state sovrascritte con selettori dedicati a
    `.link-card` da soli, per non toccare l'altro componente.
- **Evoluzione font Averta + accento ciano, dal fondo pagina alla home
  intera** (richiesta esplicita dell'utente, con allegato
  `~/Desktop/FONDO PAGINA.pdf`): vedi `visual-style.md` per la direzione
  aggiornata e `components.md` per i dettagli tecnici di `.stat-grid` e
  `.final-cta`. Cronologia del intervento:
  - **Lettura del PDF senza poppler**: `pdftoppm` non installato,
    l'utente non ha approvato l'installazione di Homebrew/poppler in
    quel momento. Risolto con `qlmanage -t -s 1600 -o . "FONDO PAGINA.pdf"`
    (Quick Look da riga di comando, nessuna installazione necessaria) per
    ottenere un PNG del PDF da analizzare.
  - **Font sbagliato al primo tentativo**: dall'immagine è stato scelto
    "Baloo 2" (Google Fonts) come il font visivamente più vicino
    disponibile via CDN. L'utente ha corretto: i font reali usati nel
    riferimento sono **Averta e Raleway**. Rimosso Baloo 2, e poiché
    Averta è un font commerciale non scaricabile legalmente da fonti
    arbitrarie, chiesto esplicitamente all'utente se avesse i file con
    licenza propria — l'utente li ha forniti in `raw/font/`
    (`AvertaStd-Bold.ttf`, `AvertaStd-Black.ttf`) insieme ai file Raleway
    (`Raleway-VariableFont_wght.ttf`, `Raleway-Italic-VariableFont_wght.ttf`).
    Copiati in una nuova cartella `src/fonts/` e caricati via 4 regole
    `@font-face` locali, rimuovendo l'`@import` Google Fonts — completa
    anche un punto già segnato in `improvement-plan.md` (font locale,
    indipendenza dal CDN).
  - **Colore ciano campionato dal PDF**: pixel-sampling diretto
    sull'immagine (due punti distinti, link "CONOSCI" e testo della CTA
    finale) → `#58D1E8` in entrambi i casi, aggiunto come nuova variabile
    `--cyan` (si affianca a rosso/fucsia, non li sostituisce).
  - **`.stat-grid` ridisegnata**: celle con bordo individuale (non più
    sfondo pieno), angolo tagliato solo sulla prima cella, numeri in
    Averta/fucsia. Testi della sezione "05/esperienza" riscritti per
    aderire al riferimento (titolo, paragrafo, didascalie delle 4
    statistiche).
  - **`.final-cta` ristrutturata**: dal grid a 2 colonne a un flex
    verticale a 3 righe (eyebrow / titolo diviso in due `<span>`
    affiancati / paragrafo+bottone), per replicare il layout del
    riferimento. In questo primo passaggio la foto di sfondo prevista dal
    riferimento (pianta/natura con overlay digitale) **non era
    disponibile** — nessun file fornito — quindi si è proceduto solo col
    gradiente esistente come sfondo, annotando il gap in
    `improvement-plan.md`.
  - **Foto della CTA finale ricevuta e integrata in un secondo momento**:
    l'utente ha incollato l'immagine mancante direttamente in chat (non
    come file allegato via percorso). Nessun tool disponibile estrae
    direttamente un'immagine incollata in chat su disco; recuperata
    leggendo il byte-per-byte dal transcript di sessione (`.jsonl`, campo
    `attachment.prompt[].source.data`, base64) e decodificata su disco —
    salvata come materiale originale in
    `raw/immagini/cta-finale-pianta.jpg`, poi copiata in
    `src/final-cta-bg.jpg` (nessun ridimensionamento necessario, già
    ~176KB a 2000px). Aggiunta come layer di `background` su `.final-cta`
    sotto il velo di scurimento esistente. `background-position`
    calibrato campionando via script (PIL) le righe con più verde
    (foglie del germoglio) per centrare la foto sul soggetto (`center 63%`)
    invece di lasciare la posizione a caso. Verificato via screenshot a
    tre larghezze (375px mobile, 800px tablet, 1600px desktop): il
    layout a due colonne del titolo con la pianta visibile nel mezzo
    funziona correttamente su desktop, impilato in colonna sotto i
    1100px.
  - Versione di cache-busting incrementata più volte nel corso di questo
    intervento (arrivata a `?v=27`), ogni volta su tutte e 6 le pagine.
  - **Scope escluso esplicitamente, su richiesta dell'utente**: nessuna
    modifica alle animazioni esistenti (intro lampadina→logo, video hero,
    transizione tra pagine) — restano identiche a prima di questo
    intervento.
  - **Rifiniture successive sul trattamento immagine di `.final-cta`**,
    su una serie di feedback ravvicinati dell'utente: "parta dal basso e
    sia fuori dalla cornice, adattata a tutta larghezza" → rimossa la
    cornice/angolo tagliato per questa sezione, resa a piena larghezza
    (stessa tecnica `--frame-pad-x` già usata per l'hero), immagine
    ancorata in basso. Poi "non tagliarla, né sopra né sotto" →
    passata da `background-size:cover` (che ritagliava) a
    `aspect-ratio:2000/1458` (identico rapporto del file sorgente) +
    `background-size:contain`, cosicché l'immagine sia sempre mostrata
    per intero, mai ritagliata, a costo di apparire più piccola nei
    layout dove il testo impilato (mobile) richiede più altezza di
    quanta ne dia il rapporto d'aspetto della foto.
  - **Tentativo intermedio poi annullato**: ricevuto un secondo PDF più
    grande (`~/Documents/FONDO PAGINA/FONDO PAGINA.pdf`, 59 pagine,
    letto via `qlmanage` — poppler non installato, disponibile solo la
    pagina 1) con "fai il testo come da pdf con font e disposizione
    identica". La pagina 1 del nuovo PDF mostra la cornice/angolo
    tagliato ancora presente con la pianta che sconfina solo sopra il
    bordo: provata una versione con bordo ripristinato + layer immagine
    separato che sconfina solo in alto. **Annullata subito su richiesta
    esplicita dell'utente** ("mantieni impostazione dell'immagine come
    detto prima") — il trattamento immagine resta quello del punto
    precedente (piena larghezza, nessuna cornice, mai ritagliata); il
    PDF va usato solo per verificare testo/font/dimensioni, non il
    layout dell'immagine.
  - **Dimensioni testo di `.final-cta` calibrate sul PDF**: misurato il
    cap-height dei caratteri nel render del PDF (pannello 1600×1166,
    combacia esattamente con le dimensioni renderizzate dal sito a
    quella larghezza) e confrontato con le metriche reali dei font
    caricati (`canvas.measureText`, cap-ratio diverso tra Averta e
    Raleway). Risultato: titolo aumentato da `clamp(32px,4vw,58px)` a
    `clamp(36px,4.6vw,72px)`, paragrafo da 20px fisso a
    `clamp(18px,1.6vw,25px)` con `max-width` aumentato da 480px a 580px
    per mantenere un a-capo simile a quello del riferimento alla
    dimensione più grande.
- **Verifica sitewide del nuovo font + bug di contrasto trovato e
  corretto in Portfolio**: controllate tutte e 6 le pagine (font
  caricati via `document.fonts`, screenshot) dopo il lavoro sopra.
  Trovato un problema **preesistente** (non introdotto in questa
  sessione, mai coperto dall'eccezione "Portfolio chiara" originale):
  il bottone `.footer .cta` ("Richiedi un preventivo ↗"), condiviso
  dalle 5 pagine interne, ha `color:#fff` fisso — corretto per sfondo
  scuro, ma su `portfolio.html` (sfondo quasi bianco `#f4f3ef`) risultava
  testo bianco su bianco, illeggibile. Corretto con un override mirato
  `.portfolio-page .footer .cta{color:#1a1a1a}`, coerente con gli altri
  colori scuri già usati nel footer di quella pagina. Versione
  cache-busting portata a `?v=28`.

- **SEO completo del sito — 04/08/2026**: definita una mappa delle
  ricerche per le sei pagine (`wiki/seo-strategy.md`) e riscritti i
  passaggi testuali necessari in modo naturale, mantenendo titoli
  creativi, struttura, palette e animazioni. Inseriti title e meta
  description unici, canonical, robots, Open Graph, Twitter Card e dati
  strutturati (`LocalBusiness`/`WebSite` in Home; WebPage/CollectionPage/
  AboutPage/ContactPage e breadcrumb nelle pagine interne). Aggiunti
  `sitemap.xml` e `robots.txt`. Due immagini già presenti nei materiali
  sono state copiate e ottimizzate a 2000px con nomi descrittivi per le
  subhero di Progettazione e Produzione; Portfolio mantiene l'immagine
  Pastel e l'hero Home mantiene il trattamento decorativo e le regole alt
  già deliberate. Aggiunti telefono, email e orari nella pagina
  Contatti. Corretto anche il testo della statistica "2" in Home in
  "anime integrate: progettazione e produzione". Cache-busting portato
  a `?v=41`. Verificati: un solo H1 per pagina, titoli/descrizioni unici,
  JSON-LD valido, riferimenti locali esistenti e sei URL in sitemap.
- **Video hero sostituito con un nuovo render 4K + fix testo IA**:
  l'utente ha fornito un secondo tentativo di video (Firefly, stesso
  concept, generato usando l'immagine corretta come riferimento —
  archiviato in `raw/video/home-hero-build-source-v2.mp4`, 1920×1080
  nativo). Stesso problema di testo IA illeggibile sotto il logo,
  risolto con la stessa tecnica: trim al punto di assestamento del
  movimento (~6.4s), transizione `fadeblack` (0.8s) verso il fotogramma
  finale corretto (`raw/immagini/home-hero-final-frame.jpg`), scala
  dell'immagine ricalibrata sui due render (diversi tra loro) via
  confronto di punti di riferimento, bordi riempiti con sfondo sfocato
  invece di bande nere. Consegnato stavolta a **3840×2160 nativo** (non
  1080p) su richiesta esplicita dell'utente — upscaling per
  interpolazione dal sorgente 1920×1080, ~18.7MB. Cache-busting `?v=43`.
- **Bug scoperto e corretto: doppio bagliore rosso nell'intro**.
  L'utente ha notato una sfumatura rossa "poco coerente con lo sfondo"
  nel video lampadina→logo. Causa: `.site-intro` aveva un
  `radial-gradient` rosso ambientale su tutto lo schermo (residuo della
  vecchia animazione CSS/SVG pre-video-reale, mai ripulito) **in più**
  rispetto al bagliore già naturale della lampadina incorporato nel
  video stesso — i due non coincidevano (uno stretto e naturale, l'altro
  ampio e uniforme), creando un doppio alone. Rimosso il
  radial-gradient CSS, lasciato solo `#020202` piatto: ora l'unico
  bagliore è quello naturale del video. Cache-busting `?v=44`.
- **Redesign home fedele a `HOME.pdf` — 28/08/2026**: l'utente ha
  fornito `HOME.pdf` (mockup InDesign, pagina singola 1920×5000pt) come
  design definitivo della nuova home. Pianificato in
  `improvement-plan.md`, poi implementato in `src/index.html` e
  `src/style.css`:
  - Sfondo hero sostituito con foto reale (notebook/penne/nastro
    rosso-fucsia), estratta dal PDF come `home-hero-notebook.jpg`
    (solo porzione fotografica, senza testo, per non duplicare
    l'overlay HTML già presente).
  - Aggiunta una nuova sezione **`.icon-row`** dopo le 5 card
    01–05: 5 tile con icone isometriche 3D (progettazione, stampa,
    grande formato, allestimenti, digitale), assenti prima d'ora.
    Estratte dal PDF come 5 file `icon-*.jpg` (512×345px ciascuno),
    con link alle rispettive pagine.
  - Sezione **Processo**: aggiunto `process-wave.jpg` come sfondo
    reale della grafica ad onda rosso→fucsia (prima `.ribbon` era
    vuoto). Prima estrazione includeva per errore il testo degli step
    già presenti in HTML (`"Un processo completo"`, `"Dalla
    strategia..."`), creando un effetto "doppia scritta"/ghosting
    sovrapposta al testo live: risolto ritagliando una fascia più
    stretta della sola parte grafica dell'onda, senza testo.
  - Sezione **Progetti in evidenza**: aggiunta didascalia corsiva
    sotto ciascuna foto progetto (`.project-caption`, es. "/ brochure
    comune di boffalora"), mantenendo il badge ciano esistente
    sull'immagine e aggiungendo un'icona "+" al badge.
  - Sezione **Esperienza**: aggiunta foto reale di una persona
    (giacca blu/camicia fucsia) accanto alla griglia statistiche,
    estratta dal PDF come `team-portrait.jpg`. Prima versione del CSS
    (`margin-right:-56px`) faceva sovrapporre la foto alla statistica
    "1" e parte del suo testo: corretto riducendo la larghezza
    (`width:190px`) e usando un margine positivo (`margin-right:6px`)
    così la foto affianca la griglia senza coprirla.
  - Verifica visiva completa via screenshot Playwright (1440×900,
    server locale) confrontata sezione per sezione con le fasce del
    PDF: header/hero, card 01–05 + icon-row, visione, processo,
    progetti, esperienza, CTA/footer — tutte coerenti.
  - Nota per il futuro: le foto usate nelle card "Progetti in
    evidenza" (`progetto-boffalora.jpg`, `progetto-luxury.jpg`,
    `progetto-antonino.jpg`, `portfolio-hero-pastel.jpg`, già
    esistenti nel progetto prima di questo intervento) contengono già
    una scritta bianca "in-immagine" nello stesso punto dove ora
    compare anche il badge ciano live con lo stesso testo (es.
    "COMUNICAZIONE") — leggera ridondanza visiva preesistente, non
    introdotta da questa redesign; da valutare in futuro se
    ricroppare quelle foto.
  - Nessuna delle altre 5 pagine è stata toccata, come da richiesta.
  Le modifiche sono state fatte direttamente nella cartella del
  progetto sul Mac; **in attesa di indicazione dell'utente per il
  commit/push su GitHub**.
- **Bug critico scoperto e corretto: CSS/JS condiviso sovrascritto dal
  redesign home — 28/08/2026**. Riscrivendo per intero `style.css` e
  `script.js` durante il redesign della home (voce precedente), erano
  state perse tutte le regole di stile e la logica condivise dalle
  altre 5 pagine: struttura `.site-frame`/`.site-header`/`.subhero`/
  `.content-page`, il menu ad hamburger (`.menu-toggle`/`.main-nav`),
  la transizione dissolvenza tra pagine (`#pageTransition`) e il video
  di apertura lampadina→logo (`.site-intro`, `intro-completo.mp4`).
  Le 5 pagine erano quindi completamente senza stile (verificato con
  screenshot). Individuato chiedendo all'utente di riattivare l'intro:
  la richiesta ha fatto emergere il problema più ampio.
  **Correzione**: recuperato lo `style.css` (795 righe) e lo
  `script.js` (157 righe) originali e completi dal progetto sorgente
  `grafiche-arrara-project` (cartella separata sul Mac, autorizzata
  dall'utente per l'occasione), poi:
  - Usato quel `style.css` come base (invariato), applicando anche il
    fix già documentato per il doppio bagliore rosso dell'intro
    (rimosso il radial-gradient residuo, mai stato aggiornato in
    questa copia parallela).
  - Aggiunte in coda le regole del redesign home, rinominando le
    classi che sarebbero altrimenti entrate in conflitto con quelle
    già usate dalle altre pagine: `.eyebrow`→`.home-eyebrow`,
    `.footer`→ riuso di `.home-footer`/`.socials` già esistenti,
    `.cta`→ riuso di `.final-cta`/`.final-cta-heading`/`.final-cta-foot`
    già esistenti (stesso asset `final-cta-bg.jpg`), `.process-grid`→
    `.home-process-grid`, e così via per le altre classi home-specifiche
    (`.home-section`, `.home-two-col`, `.home-step`, `.home-project*`,
    ecc.) — verificato con un controllo automatico che non ci fosse più
    nessuna sovrapposizione di nomi con le classi usate dalle altre 5
    pagine.
  - Riportato l'header/footer/nav di `index.html` alla stessa struttura
    condivisa (`site-frame`/`site-header`/`menu-toggle`/`main-nav`)
    delle altre pagine, mantenendo però tutti i contenuti nuovi del
    redesign PDF (hero, riga icone, visione, processo, progetti,
    esperienza).
  - Ricostruito `script.js` a partire dall'originale, rimuovendo solo
    la logica ormai non più pertinente del vecchio hero-video (zoom,
    parallax) sostituito dal nuovo hero statico, e mantenendo intatte
    transizione tra pagine, menu, intro e form contatti.
  - Verificato con screenshot Playwright tutte e 6 le pagine: menu,
    transizioni, intro (video + barra di caricamento + icone), home
    completa e le 5 pagine interne — tutte correttamente stilizzate.
  Nota: la versione rotta era già stata inclusa nel primo commit Git
  (`679fd68`); il commit non era ancora stato aggiornato con la
  correzione — da rifare al prossimo push richiesto dall'utente.

- **21/10/2026 — Sostituito `src/` con la nuova versione del sito (ramo `intro-ufficio-2026-10-20`)**
  - `src/` ora contiene la versione di lavoro di Gianluca (cartella
    `homepage-interattiva-versione-claude/dist`): nuova intro con video
    dell'ufficio (schermo con logo, dissolvenza), fascia "coming soon"
    in WebGL (`intro-onda.js`) che compare dal basso e svanisce, logo
    senza alone (`assets/intro-logo-pulito.mp4`), animazioni di
    apertura pagina (`pagine.css/js`), pulsante "Chatta con noi"
    (`chat.css/js`, numero WhatsApp ancora da inserire in `chat.js`),
    mappa interattiva Google nei contatti (`mappa-live.js`,
    `mappa-zoom.js`), pagina Clienti.
  - Struttura diversa dalla precedente: `styles.css` al posto di
    `style.css`, niente `portfolio.html` (il portfolio è una sezione
    della home), nuove pagine `clienti.html` e
    `progettazione-ambiti.html`. Mantenuti `robots.txt` e
    `sitemap.xml` (nella sitemap `portfolio.html` → `clienti.html`).
  - La vecchia `src/` resta consultabile nella storia Git (ramo
    `main`). La regola "6 pagine con lo stesso `style.css`" in
    `CLAUDE.md` e le pagine wiki `site-architecture.md`, `pages.md`,
    `components.md` descrivono ancora la struttura precedente: da
    aggiornare.

- **21/10/2026 — Pagina Clienti: griglia segnaposto loghi**
  - In `clienti.html` i 5 segnaposto con nomi sono stati sostituiti da
    una griglia di 12 riquadri "Logo 1 … Logo 12" (4 colonne, 3 sotto
    i 1200px, 2 sotto i 700px; stile in fondo a `clienti.css`).
    Ogni riquadro è un `<li class="cl-logo"><span class="cl-logo-ph">`:
    per inserire un logo basta mettere un `<img>` al posto dello span.


## 21/10/2026 — Mappa contatti scorrevole e zoomabile
- La mappa stilizzata (blu scuro con tratti azzurri) è ora una carta vettoriale
  più grande della cornice (praticamente illimitata: pan libero, zoom 0,08×–30×; prima 2800×1250 unità, SVG inline in `contatti.html`):
  si trascina sempre (mouse/dito), si zooma con rotellina, pizzico, doppio clic,
  pulsanti `+ − ⌂` e tastiera. Pan/zoom cambiano il `viewBox` → tratti nitidi.
- `mappa-zoom.js` riscritto; `mappa-live.js` (Google Maps incorporata) non è più
  caricato dalla pagina per mantenere i colori e garantire pan/zoom ovunque;
  resta il pulsante "Apri in Google Maps".
- Mappa reale opzionale (`mappa-tiles.js`): se la pagina è aperta da sola, online e un
  riquadro di prova Esri Dark Gray si carica (CARTO dark_all ora mostra "API KEY REQUIRED"), parte Leaflet + Esri Dark Gray con etichette (stile scuro,
  tinta blu da `contatti.css`) con pan/zoom illimitati; altrimenti resta la carta
  vettoriale stilizzata. `mappa-zoom.js` si disattiva quando la mappa reale è attiva.

## 21/10/2026 — Pannelli testuali nelle pagine interne
- Le parti testuali di tutte le pagine tranne la home (`.am-copy` di Produzione e
  Cosa progettiamo, `.az-story`/`.az-values`/`.az-copy` di Azienda, `.cl-cta` di Clienti,
  `.ct-side` di Contatti) usano lo sfondo del blocco "Processo" di Progettazione:
  grigio #d1d2d0 puntinato con sfumature verde/acqua e angolo in basso a destra tagliato.
  Regola unica in fondo a `pagine.css`. Il form di Contatti resta scuro.

## 21/10/2026 — Pagina Contatti: modifiche dal design riportate nel sito
- Il box "Preferisci scriverci?" parte dalla stessa altezza del campo "Nome e cognome" e finisce
  alla base di "Raccontaci il progetto" (form e box dentro `.ct-top`; consenso/pulsante/nota in `.ct-bottom`).
- Titolo "PARLIAMONE." leggermente più piccolo (6,74vw), pulsante "Invia la richiesta" più basso,
  bordo del pulsante "Apri in Google Maps" chiuso (niente smusso), padding superiore della sezione 50px.
- Non riportati: riquadro mappa in posizione assoluta con misure fisse (non responsive).

## 2026-10-21 — Audio nell'intro
- Aggiunto `intro-audio.js`: colonna sonora sintetizzata (Web Audio, nessun file): ambiente d'ufficio, sweep all'uscita dal video, rintocco sul logo.
- Pulsante Audio/Muto in basso a sinistra nell'intro (scelta ricordata per la sessione). I browser bloccano l'audio senza gesto: parte al primo clic/tasto ("Tocca per audio").

## 2026-10-27 — Produzione: categoria Tabloid
- Tabloid è ora una sotto-categoria dentro Piccolo formato (`#tabloid` in `produzione.html`): solo titolo + 4 immagini (`assets/tabloid-1..4.webp`), non cliccabili. Testo con parole chiave presente ma nascosto visivamente (`.tb-seo`, sr-only). Nessun link nel menu `.am-jump`.
- Piccolo formato: i 2 segnaposto sostituiti da un'unica immagine grande (`assets/piccolo-formato.webp`, mockup stampati generici).
- Piccolo formato: l'immagine segue sempre l'altezza del box testo accanto (align stretch + object-fit cover); sotto i 900 px torna 3:2.
- Piccolo formato: nuova immagine 16:9 a tutta larghezza che passa sotto il box testo (sovrapposizione a sinistra, continuità visiva); sotto i 900 px box sopra e immagine sotto.
- Ripristinata la versione precedente di Piccolo formato: immagine (mockup stampati) affiancata al box testo, alta quanto il box; niente sovrapposizione.
- Piccolo formato: immagine avvicinata al box di sinistra (gap 14 px su desktop), leggermente allargata; altezza sempre pari al box.
- Piccolo formato: nuova sotto-categoria BIGLIETTI DA VISITA sopra Tabloid (`#biglietti-da-visita`, 3 immagini 16:9 `assets/biglietti-1..3.webp`, testo SEO nascosto come per Tabloid).
- Piccolo formato: nuova sotto-categoria CARTOTECNICA sotto Tabloid (`#cartotecnica`, 2 immagini 16:9: calendari da tavolo e quaderni The Abbiàtenser; testo SEO nascosto).

## 2026-10-27 — Bagliori verdi animati nei pannelli
- In `pagine.css`: pseudo-elemento `::before` con 3 macchie verdi sfocate (blur 18px, multiply) animate da `@keyframes pnGlow` (14–18 s) in tutti i pannelli di testo; disattivato con prefers-reduced-motion.

## 2026-10-27 — Produzione: hero con immagine e sezioni che entrano dai lati
- Hero di `produzione.html` con immagine (`assets/produzione-hero.webp`, mockup coordinato Arrara) sotto un gradiente scuro a sinistra per la leggibilità.
- Nuovo `produzione-scroll.js`: box, immagini, titoli e gallerie entrano da fuori pagina (dai lati) e si compongono scrollando; legato allo scroll (reversibile), disattivato con prefers-reduced-motion; `main{overflow-x:clip}` evita lo scroll orizzontale.
- `produzione-scroll.js`: alcuni elementi (immagine principale di Piccolo formato, gallerie Tabloid e Cartotecnica) non volano dai lati ma si aprono in orizzontale da una linea centrale (clip-path inset 50% → 0), sempre legati allo scroll.
- Apertura orizzontale: parte solo quando il fondo dell'elemento è già entrato nello schermo (non appena compare il bordo alto).
- Scatole e packaging: niente ingresso di testo/immagini; palco grigio (`.bx-stage`) con la scatola Pastel (`assets/scatola-pastel.webp`, trasparente) che entra da destra ruotando (-300° → 0) e si ingrandisce, con ombra (drop-shadow) che si definisce atterrando; legata allo scroll (`mode:'box'` in `produzione-scroll.js`). Il box di testo resta fermo.
- Scatole: il box di testo a sinistra compare solo a rotazione completata (classe `box-done` sulla sezione, fade+slide da sinistra); scatola ingrandita (84% del palco, max 600 px; palco più alto).
- Scatole: a fine movimento la scatola resta ruotata di 20°; tolto il fondino grigio dietro la scatola (resta il grigio della pagina), box ridotto a 76% (max 540 px) per stare nella colonna.
- Rimossi i bagliori verdi animati dai pannelli di testo: ripristinati i bagliori statici originali (`pnGlow` eliminato da `pagine.css`).
- Scatole: aggiunta scatolina bianca con logo Arrara (`assets/scatola-arrara.webp`, generata: coperchio bianco + logo con testo scuro), in basso a sinistra del palco; entra da sinistra ruotando (+330° → -14°), con ombra, leggermente in ritardo sulla scatola Pastel. Il box di testo compare quando entrambe sono ferme.
- Scatole: le due scatole non si sovrappongono (posizionate in modo assoluto: Pastel a destra al 54%, Arrara in basso a sinistra al 24%); la scatolina bianca entra in diagonale da fuori in alto a sinistra dello schermo.
- Scatole: entrambe le scatole ingrandite (Pastel 62%, Arrara 33% dell'area) e molto più vicine a fine movimento, senza sovrapporsi; area più alta.
- Scatole: scatola bianca Arrara rigenerata con spessore, scanalatura coperchio/base, spigoli smussati e ombra di contatto più realistici (scatola-arrara.webp); larghezza 36%.
- Scatole: la scatola bianca entra da destra (dal basso a destra, sotto la Pastel) partendo dopo la Pastel, quindi movimento più lungo e lento; verificato per simulazione che non si sovrappongono mai durante lo scroll (desktop e mobile).
- Scatole: tassello di testo a sinistra non più stirato (altezza del solo contenuto, centrato) e compare appena la scatola Pastel ha finito di ruotare, così a centro pagina è visibile completo.
- Scatole: ridotto lo spazio grigio sopra e sotto la sezione (area scatole proporzionata alla larghezza, margini ridotti); percorso d'entrata della scatola bianca corretto (sale da sotto) e riverificato: nessuna sovrapposizione in tutto lo scroll.
- Nuova pagina servizio-web.html ("ANCHE ONLINE", servizio aggiuntivo): siti vetrina, landing page, coordinato con la stampa; stesso stile di Produzione, immagini segnaposto. Non è nel menu principale: si raggiunge da una fascia "Serve anche un sito?" in produzione.html e progettazione-ambiti.html. Da definire con Gianluca: prezzi, hosting/dominio/assistenza, esempi reali.
- Servizio web: tolte le fasce da produzione.html e progettazione-ambiti.html; aggiunto in home (index.html) un banner rosso con pulsante "Scopri" sopra le 5 card, che porta a servizio-web.html (stili in styles.css, .web-banner).
- Servizio web: il banner in home diventa una linguetta rossa fissa (position:fixed, in basso a destra) che entra con fade + scorrimento da destra quando compaiono le card, arriva fino a metà della card Azienda (larghezza calcolata da web-tab.js), poi resta fissa e pulsa (scala/luminosità + freccia). Disattivata con prefers-reduced-motion e durante l'intro.
- Linguetta servizio web spostata sopra le card (non più fissa in basso): entra da destra in fade quando compare, arriva a metà della card Azienda, resta lì e pulsa.
- Linguetta servizio web: la pulsazione ora è solo di colore (rosso → rosa chiaro), senza cambio di dimensione.
- Linguetta servizio web: aggiunto bagliore come le card (bordo rosa, luce interna e alone esterno rosso) che pulsa insieme al colore.
- Home: ridotto lo spazio tra hero e card (hero senza altezza minima forzata, meno padding sotto, linguetta e card più vicine): card più alte nello schermo (desktop ~940px → ~745px).
- Servizio web (home), nuova versione: globo (immagine fornita dall'utente, ritagliata) che entra da destra rotolando (rotazione = distanza/raggio, si ferma dritto) con ombra e riflesso che lo seguono; posizione come da mockup (centro globo ≈ card Contatti + 0,27·D); poi il tassello rosso con 'Ti serve anche un sito web?' e freccia esce da dietro il globo verso destra (senza etichetta SERVIZIO AGGIUNTIVO), pulsa di colore con bagliore. Al passaggio del mouse sul globo i colori diventano quelli reali della Terra (globo-earth.webp). File: index.html (#wg-row), styles.css (.wg-*), web-tab.js, assets/globo-red.webp, globo-earth.webp.
- 30/10/2026: tassello servizio web: Terra a colori anche in hover sul tassello; freccia sostituita da + (ruota di 90° in hover).
- 30/10/2026: tassello servizio web: ora scorre fuori da dietro il globo (translateX da -101% a 0, ritagliato al centro del globo) invece del reveal a maschera.
- 30/10/2026: globo servizio web: una volta in posizione fa un giro completo su sé stesso ogni 3 secondi (giro 1,7s + pausa 3s, ease in-out); disattivato con prefers-reduced-motion.
- 30/10/2026: rimosso il giro del globo ogni 3 secondi (richiesta utente): il globo resta fermo in posizione.
- 15/12/2026: pagina Clienti per settori (solo nomi dei 13 settori, tipografia light); sezione Esperienza: donna frontale che gira testa e sguardo verso i numeri quando compaiono (team-frontale.webp / team-sguardo.webp).
- 15/12/2026: donna accanto ai numeri: transizione resa fluida (un solo livello con blend/maschera, dissolvenza solo su opacity/transform su livelli GPU, immagini decodificate prima di partire).
- 15/12/2026: ripristinata la versione originale senza animazione della donna (index/styles/script tornati allo stato precedente); riallineati anche "+" del tassello web e web-tab.js senza giro del globo.
- 15/12/2026: pagina Clienti: tolti i numeri accanto ai settori; titoli settori in Helvetica Neue 400 e leggermente più piccoli.
- 17/12/2026: home: tolta l'animazione in quadricromia del titolo (hero-stampa.css/js); il titolo resta statico, bianco con punto rosso.

- 18/12/2026: Progetti in evidenza (home): 4 immagini scontornate su fondo comune scuro (boffalora, antonino, pastel, progetto-iulm-gep in .webp 1800x1000, centrate 50% 50%) al posto dei vecchi PNG da 2,5-7,6 MB. Recuperate dall'anteprima dell'altra chat (vetrina scura).

- 18/12/2026: **Versione unificata** (decisione di Gianluca: da ora si usa questa come base). Unite la versione di questa chat e quella dell'altra chat («Richieste multiple e confuse»): dall'altra portati meta SEO/Open Graph e canonical su tutte le pagine, immagini Grande formato in Produzione (gf-*.webp + stili in ambiti.css), card della home in .webp al posto dei PNG pesanti (press, portfolio, building, contact), og-image.jpg, animazione scroll di Produzione una sola volta, numeri con separatore migliaia. Mantenuti qui: titolo hero statico, settori senza numeri, globo/tab web, animazione parola Progettazione, vetrina scura.

- 18/12/2026: Home, sezione Esperienza: il segnaposto «n. clienti» (contatore vuoto) sostituito dai nomi dei clienti mostrati nel sito (Boffalora · IULM · Il Banco di Antonino · Pastèl) con link «e molti altri →» alla pagina Clienti. Nessun numero inventato.

- 18/12/2026: Home, Esperienza: contatore «2.200+ clienti» (anima da 0). Numero = cartelle cliente rilevate sul NAS /Volumes/GA (2.251 cartelle A–Z e #, arrotondato per difetto perché possono esserci doppioni).

- 18/12/2026: Video hero sostituito con «Firefly 540584.mp4» (Desktop di Gianluca), ricodificato H.264 senza audio, 8 s, con dissolvenza finale di 1 s verso hero.jpg (ultimo frame ≈ hero.jpg). Niente timbro.

- 18/12/2026: Tolta la graffetta a destra da hero.jpg (inpainting) e rigenerata la dissolvenza finale del video hero verso la nuova hero.jpg. hero.jpg vive solo sul Mac (dist/assets), non nel repo.

- 18/12/2026: hero.jpg (senza graffetta) aggiunta al repo in src/assets/ (ultimo frame del video hero).

- 18/12/2026: Video hero sostituito con «Arrara-Grafiche-1923.mp4» (nuova generazione di Gianluca): ricodificato H.264 crf29 + lieve denoise, senza audio, 54 MB -> 4,4 MB, faststart. hero.jpg rifatta dall'ultimo frame del video (stessa composizione, niente dissolvenza).

- 18/12/2026: Tema chiaro/scuro annullato su richiesta di Gianluca («andava bene prima»): tolti tema.css/tema.js e i riferimenti nelle pagine. Il commit 9635b47f resta nella cronologia se servisse recuperarlo.

- 18/12/2026: Immagine Pastel della vetrina sostituita con il nuovo packaging verde (borsa, scatole, macaron, rotolo adesivi): ritagliata e messa sul fondo scuro comune (blu/bordeaux) delle altre card, con ombra morbida. Un piccolo residuo di marmo dietro il vasetto è stato cancellato a mano.

- 18/12/2026: Vetrina uniformata allo sfondo chiaro (parete crema + marmo) dell'immagine Pastel: Boffalora, GEP IULM e Antonino ritagliati e ricomposti sul fondo crema con ombra morbida; Pastel usa la foto originale fornita da Gianluca.

- 18/12/2026: Vetrina di nuovo scura (sfondo chiaro annullato su richiesta): le 4 card (Boffalora, GEP IULM, Antonino, nuovo Pastel) ritagliate sul blu della home #111d2d con leggero alone centrale e ombra morbida.

- 18/12/2026: Progettazione > Brand identity: i due segnaposto sostituiti con l'immagine Luméa (assets/brand-lumea.webp, 1536x1024) in una colonna sola.

- 18/12/2026: Vetrina, card Antonino: sostituita con la nuova immagine (roll-up, leggii e menu), ritagliata sul blu della home come le altre.

- 18/12/2026: Vetrina: Antonino e Pastel usano le immagini originali fornite da Gianluca, con il loro sfondo (niente ritaglio). Boffalora e GEP restano sul blu home.
- 18/12/2026 — Produzione > Scatole e packaging: aggiunta la confezione Luméa (assets/scatola-lumea.webp) all'animazione; arriva per ultima dal basso ruotando e, a fine corsa, spuntano 8 foglie da sotto con ombra a terra (ambiti.css, produzione-scroll.js, produzione.html).
- 18/12/2026 — Packaging: Luméa spostata a sinistra della Pastel (sovrapposta leggermente), Arrara in basso a destra; foglie più grandi, fitte e realistiche (gradiente, nervature).
- 18/12/2026 — Packaging: Luméa più in alto/a sinistra, non tocca la Pastel e si sovrappone alla scatola bianca Arrara; foglie solo su lato sinistro e in alto (nessuna sotto).
- 18/12/2026 — Progettazione > Packaging personalizzati: sostituiti i 2 segnaposto con l'immagine MaleStreet (assets/packaging-malestreet.webp).
- 18/12/2026 — Progettazione: la card Brand identity ha l'immagine MaleStreet come sfondo (design-card--img, velo scuro a sinistra).
- 18/12/2026 — Packaging: posizione finale Luméa come da riferimento dell'utente (grande, inclinata -22°, a sinistra della Pastel, sopra il bordo della card testo); foglie solo in alto.
- 18/12/2026 — Progettazione: card Packaging con immagine MaleStreet; card Brand identity con immagine Luméa (brand-lumea.webp).
- 18/12/2026 — Packaging (Produzione): tolte le foglie dall'animazione della scatola Luméa (resta l'ombra).
- 18/12/2026 — Packaging (Produzione): aggiunte due MaleStreet viste dall'alto (scatola Solid Clean e lattina Prime Wax, ritagliate dalla foto: assets/male-scatola.webp, male-lattina.webp) che scivolano da destra in sequenza, senza sovrapposizioni, con ombra.
- 18/12/2026 — Progettazione: hero ridotta in altezza (desktop 39,75vw → 31vw, mobile 690 → 560 px) con margini interni più compatti.
- 18/12/2026 — Progettazione > Brand identity: aggiunta sotto la prima la seconda immagine Luméa (immagine coordinata: biglietti, flyer, coupon) — assets/brand-lumea-coordinata.webp.
- 18/12/2026 — Packaging: MaleStreet perfettamente dall'alto (rotazione 0°) e ingrandite del 20%.
- 18/12/2026 — Packaging: le 2 MaleStreet sostituite da un'unica scatola Electronic World (vista dall'alto, fondo trasparente, ombra) — assets/male-electronic.webp; rimossi male-scatola/male-lattina.
- 18/12/2026 — Packaging: scatola Electronic World ruotata di 9° a destra, avvicinata alla scatola bianca, ombra spostata a destra.
- 18/12/2026 — Packaging: aggiunto accenno di spessore (bordo laterale scuro a destra/in basso) alla scatola Electronic World.
- 18/12/2026 — Azienda: sostituito il segnaposto con l'immagine della sede (assets/sede-arrara.webp, fondo trasparente) che esce dalla hero e scende sul pannello 'La nostra storia'; testo storia su colonna sinistra; su mobile immagine a cavallo hero/pannello.
- 18/12/2026 — Azienda mobile: sede a cavallo tra hero blu e pannello 'La nostra storia'; spazi sopra/sotto adeguati.
- 18/12/2026 — Azienda: timeline (4 riquadri) alzata sotto il testo, spazi verticali tra i pannelli ridotti.
- 18/12/2026 — Azienda: bagliore rosso che si muove a caso sui pannelli fotovoltaici della sede (maschera assets/sede-pannelli.webp, 3 gradienti spostati via JS ogni ~3 s; fermo con prefers-reduced-motion).
- 18/12/2026 — Azienda, sezione I macchinari: 4 foto reali (macchina da stampa, taglio LIYU, Fujifilm Revoria PC1120, plotter Summa) al posto dei segnaposto, griglia 2x2 formato 16:9; assets/macchina-*.webp.
- 18/12/2026 — Azienda, I macchinari: tassello testo allineato in alto al margine superiore delle foto (az-split--top).
- 21/12/2026 — Home: eliminato il video/animazione di introduzione (overlay, script intro-onda.js e intro-audio.js, tre video intro-*.mp4); la home parte direttamente dall'hero. CSS dell'intro rimasto inutilizzato in styles.css.
- 21/12/2026 — Barra laterale: ogni voce prende il colore della fascia che le scorre sotto (sidenav.js campiona lo sfondo dietro la barra; testo chiaro/scuro in base alla luminosità; voce attiva resta rossa).
- 21/12/2026 — Barra laterale: vetro sfocato semitrasparente sopra il colore di fascia, così mostra anche le tinte delle onde rosa/rosse (fascia Un processo completo).
- 21/12/2026 — Packaging (Produzione): l'animazione delle scatole parte quando la sezione sbuca dal basso e si completa, per tutte, quando la sezione è centrata nello schermo (produzione-scroll.js).
- 21/12/2026 — Banner semplice "Ti serve anche un sito web?" (testo + bottone verso servizio-web.html) subito dopo l'hero di Progettazione, Progettazione-ambiti e Produzione (.web-banner in styles.css).
- 21/12/2026 — Tassello "Ti serve anche un sito web?" che entra da destra (web-tile.js, .web-tile in styles.css) al posto del banner: su Progettazione, Progettazione-ambiti, Produzione, Clienti, Contatti, Azienda. Home invariata. (Nota: pagine Contatti/Azienda/Produzione hanno già uno scorrimento orizzontale di ~50-80px dopo lo scroll, preesistente.)
- 21/12/2026 — Tassello servizio siti web: ora a cavallo del bordo inferiore dell'hero (riga a altezza 0 + translateY), spazio hero→box ridotto (margini specifici per pagina); su Azienda a cavallo tra 'La nostra storia' e 'Come lavoriamo'.
- 21/12/2026 — Tassello servizio siti web: ora identico alla barra della home (gradiente magenta, titolo, cerchio con +, pulsazione e bagliore) senza globo; entra da destra a cavallo dell'hero (.web-tile / .web-tile-in, web-tile.js aggiunge is-live).
- 21/12/2026 — Tassello servizio siti web: tolto da Clienti e Azienda; più corto (318px); entrata da destra con animazione (keyframes wt-in, parte 450ms dopo la comparsa).
- 22/12/2026 — servizio-web.html rifatta sul disegno ANCHE_ONLINE.pdf: hero azzurra con onda, scena scura con negozio/landing/coordinato (assets/sw-stage.webp, sw-hero-blob.webp), didascalie riposizionate, dettagli e CTA sotto. Nuovo servizio-web.css.
- 22/12/2026 — servizio-web: hero molto più sottile (titolo su una riga, altezza ~280px).
- 22/12/2026 — servizio-web: hero a mezza altezza (~446px, titolo su due righe).
- 22/12/2026 — servizio-web: le 3 immagini (negozio, landing, coordinato) separate dalla scena e animate con comparsa a pixel all'apertura (sw-pixel.js veloce ~0,5s, assets/sw-obj-*.webp, sw-stage-bg.webp). Su mobile e con riduzione movimento restano statiche.
- 22/12/2026 — servizio-web: animazione a pixel più veloce (0,45s per immagine, stacco 0,3s).
- 22/12/2026 — servizio-web: sequenza scena — all'apertura compare il monitor e si aggiungono le 3 fasce (strati sw-l-*.webp su sw-stage-base.webp), allo scroll le 3 immagini compaiono a pixel in sequenza (sw-pixel.js). Funziona anche su mobile.
- 22/12/2026 — servizio-web: eliminati i riquadri netti (bagliori di negozio/landing con bordi sfumati, strato finale unico sw-l-all.webp con bordi ammorbiditi).
- 22/12/2026 — servizio-web: monitor e fasce fissi, senza animazione (unico sfondo sw-l-all.webp); resta solo la comparsa a pixel delle 3 immagini allo scroll. Rimossi gli strati sw-l-mon/left/top/ring e sw-stage-base.
- 22/12/2026 — servizio-web: monitor e fasce ora dal nuovo ANCHE_ONLINE_1.pdf (sfondo pulito senza oggetti, sw-l-all.webp).
- 22/12/2026 — servizio-web: le 3 grafiche partono da sole dopo 1,5 s (pixel), poi compaiono titoletti e testi.
- 22/12/2026 — servizio-web: avvio animazione dopo 1 s (era 1,5 s).
- 22/12/2026 — servizio-web: creata in Design la tavola statica "Anche online — Grafiche Arrara" (artifact 83e724ae-a9cc-42ac-8b5b-9ae36f6f369c), stesse immagini e testi del sito.
- 22/12/2026 — tassello "Ti serve anche un sito web?": ora azzurro come l'hero (testo navy, + su cerchio navy); tolta l'animazione ripetuta (glow/pulse), resta solo l'ingresso da destra.
- 22/12/2026 — home: tassello del globo azzurro come l'hero (testo navy, + su cerchio navy), globo ~17% più piccolo, tolto il pulsare/bagliore continuo dopo l'ingresso.
- 22/12/2026 — azienda: il tassello "I macchinari" arriva fino al bordo inferiore delle immagini (stessa altezza).
- 22/12/2026 — azienda: i 5 pulsanti sezione (STORIA…I MACCHINARI) restano tutti visibili anche a larghezze medie (1000–1400 px): vanno a capo prima della sede, che li copriva.
- 22/12/2026 — servizio-web: fascia azzurra "Cosa include" con taglio basso alzato (meno spazio sotto SCRIVICI, prima del footer).
- 22/12/2026 — servizio-web: linea netta (non sfumata) tra scena e fascia azzurra; eliminati i 3 pulsanti RICHIEDI UN PREVENTIVO/PARLIAMONE e la voce "Raccolta di contatti" (commenti).
- 22/12/2026 — servizio-web: la fascia azzurra e tutto quello che c'è sotto salgono: ora la fascia parte poco sotto il testo "unico referente" (scena tagliata in basso, solo desktop).
- 22/12/2026 — servizio-web: hero azzurra ridotta in altezza del 10% (446→401 px a 1440).
- 22/12/2026 — servizio-web: immagine azzurra dell'hero ridotta (larghezza 48% → 40%).
- 22/12/2026 — servizio-web (mobile ≤900px): punti elenco spostati sotto ogni categoria nella parte blu scura; la fascia azzurra resta solo con "Ti serve anche un sito?"; aggiunto overflow-x:clip per evitare scroll orizzontale.
- 22/12/2026 — servizio-web: bagliore azzurro che si muove a caso sullo schermo del monitor (sw-glow.js + .sw-glow in servizio-web.css), sotto le 3 immagini; fermo se prefers-reduced-motion.
- 22/12/2026 — servizio-web: bagliore limitato alla sola zona nera dello schermo (maschera assets/sw-glow-mask.png: esclude cornice e nastri), colore azzurro più saturo.
- 22/12/2026 — servizio-web: il bagliore azzurro compare per ultimo (dissolvenza 2 s dopo la comparsa dei testi; sw-pixel.js + .sw-px .sw-glow).
- 22/12/2026 — progettazione-ambiti: nella sezione COMUNICAZIONE inserita l'immagine Comune di Magenta (assets/comunicazione-magenta.webp) al posto dei due segnaposto, stesso schema di MaleStreet.
- 22/12/2026 — home, "Progetti in evidenza": la card COMUNICAZIONE ora mostra l'immagine Comune di Magenta (assets/comunicazione-magenta.webp) al posto della brochure di Boffalora (card, didascalia e finestra di dettaglio in script.js). Annullato l'inserimento in progettazione-ambiti (tornati i segnaposto).
- 22/12/2026 — home, "Progetti in evidenza": titoli, didascalie, descrizioni e testi alternativi dei 4 box resi generici, senza nomi di clienti (script.js + index.html).
- 22/12/2026 — azienda e clienti: aggiunto il tassello azzurro "Ti serve anche un sito web?" (sotto l'hero, come su progettazione/produzione/contatti) + web-tile.js; ora è su 5 pagine, non su servizio-web.
- 22/12/2026 — azienda: il tassello "Ti serve anche un sito web?" spostato sotto l'immagine della sede (azienda.html + azienda.css, desktop e mobile; su mobile più spazio sopra "La nostra storia").
- 22/12/2026 — servizio-web: fascia azzurra dell'hero ridotta di un altro 25% in altezza (402→301 px a 1440; titolo ~18% più piccolo, margini e padding ridotti).
- 22/12/2026 — Barra laterale visibile anche su mobile (≤900px): versione più stretta (28px, font .58rem), appare quando l'header esce dallo schermo; prima era nascosta (sidenav.css).
- 22/12/2026 — Home, sezione Un processo completo: su schermi >1000px l'altezza minima segue l'onda (min-height calcolata sulla larghezza), così l'onda non viene più tagliata in basso (styles.css, in coda).
- 22/12/2026 — Azienda (schermi >1000px): il testo di "La nostra storia" non va più sotto la sede (max-width calcolata sulla posizione della sede, anche sui monitor larghi) e il blocco lascia lo spazio per sede + tassello sopra la linea del tempo (azienda.css).
- 22/12/2026 — Revisione sito, punti 1/5/6: (1) `html,body{overflow-x:clip}` globale in styles.css, niente più scorrimento orizzontale su nessuna pagina (causa: animazioni di ingresso da destra); (5) tolto `assets/luxury.jpg` (11 MB, non usato), video home ricompresso 4,4→2,4 MB (crf 31, senza audio); (6) mobile: aree di tocco ≥44px per link footer, text-link, pill, CTA, pulsanti di sezione; casella di spunta 24px; barra laterale mobile 26px e più vicina al bordo.
- 22/12/2026 — Home: "Progetti in evidenza" sale verso il processo (margine negativo, da ~44px a ~110px e proporzionale sui monitor larghi) per ridurre lo spazio vuoto sotto l'onda; onda ancora intera (styles.css).
- 22/12/2026 — Anche online (servizio-web): per ciascuna delle 3 sezioni (Sito vetrina, Landing Page, Coordinato) due finestre web finte (browser con barra, indirizzo e pagina in CSS, aria-hidden) che compaiono al passaggio della sezione; su desktop sono sulla scena (posizioni in %/cqw), su mobile in riga sotto ogni card. Aspettano la card dell'animazione a pixel (sw-wins.js); con prefers-reduced-motion compaiono subito.
- 2026-12-22: Pagina "Anche online": le finestre web ora sono screenshot di siti dall'aspetto reale (Lumea, Pastèl, MaleStreet: desktop + smartphone, assets/sw-site-*.webp) e su desktop compaiono una sezione alla volta solo al passaggio del mouse sull'immagine della sezione (sw-wins.js, hit-test sulla forma dell'immagine); su mobile restano sotto la card. Sposta le finestre del Coordinato per non uscire dallo stage.
- 2026-12-22: Barra laterale: aggiunta in alto l'iconcina globo azzurra che porta a "Anche online" (sidenav.js/css, su tutte le pagine; evidenziata quando sei su servizio-web).
- 2026-12-22: Anche online: animazione delle 3 immagini più fluida (pixelatura continua invece di 6 scatti, 1,15 s, tela max 900 px, ease-out; card e finestre con transizioni più lunghe e morbide).
- 2026-12-23: Anche online, rollover: monitor e immagini scuriti e sfocati; la coppia di pagine web appare più grande e centrata nello schermo (position fixed). Sw-wins.js aggiunge .has-win a .sw-art.
- 2026-12-23: Anche online, rollover: i testi delle card spariscono e titolo + spiegazione della sezione compaiono in primo piano sotto la coppia di pagine web (.sw-cap).
- 2026-12-23: Anche online, rollover: velo scuro a tutta pagina (anche le fasce azzurre diventano scure) e didascalia più vicina alle pagine web, centrata (.sw-dim, .sw-cap dentro .sw-wins).
- 2026-12-23: Progettazione: nuova fascia ad anello (progettazione-fascia-anello.webp) presa dal file aggiornato da Gianluca sul Mac (quadrato 1254x1254), adattata alla tela 1659x948 con lo stesso ingombro del vecchio anello per non cambiare il layout.
- 2026-12-23: Progettazione, smartphone in verticale: della corona si vede solo un arco in basso a destra (non passa più dietro a titolo e testo); parola BRAND/EDITORIALE nascosta in quella vista (progettazione.css).
- 2026-12-23: Clienti, smartphone in verticale: stesso trattamento di Progettazione, della corona si vede solo un arco in basso a destra (clienti.css); ritoccato Progettazione tra 560 e 700 px perché l'arco non sfiori il testo.
- 2026-12-23: Clienti: iconcine fini e minimal (linea 0,9) per i 13 settori nella lista "I settori che serviamo" (SVG in linea, clienti.html/css); sul passaggio il tratto diventa rosso.
- 2026-12-23 — Progettazione: nuova voce 05 «Visualizzazione e render» (azzurro a sinistra, immagine AI ritagliata a destra, card bassa, etichetta NOVITÀ); Azienda: fascia «Strumenti di oggi» in «Come lavoriamo» (IA come capacità, controllata da persone).
- 2026-12-23 — Progettazione 05: scheda fissa, non cliccabile (div senza link né hover).
- 2026-12-23 — Progettazione 05: palette grigio-verde (verdino a sinistra, appena grigio all'estremità; immagine AI ricolorata verde salvia, puntini).
