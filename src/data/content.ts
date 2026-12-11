/**
 * Tutti i testi del sito stanno qui. I componenti non contengono copy:
 * cambiare una frase non deve voler dire aprire un file di layout.
 */

export const persona = {
  nome: "Martino Parisi",
  handle: "mar7yyy",
  ruolo: "Programmatore full stack",
  luogo: "Rovereto, Trentino",
  claim:
    "Faccio siti e app per web, iPhone e Android, dall'idea fino al giorno in cui vanno online.",
  bio: [
    "Sono di Rovereto e mi piace seguire un progetto per intero: l'interfaccia, le app native per iPhone e Android, il server e il database, fino alla messa online.",
    "Quasi tutto quello che faccio nasce da un problema concreto, mio o di qualcuno che conosco. Ci tengo che un'app faccia esattamente quello che promette: semplice da usare, senza farti perdere tempo. Lavoro soprattutto in TypeScript, Swift e Kotlin.",
  ],
};

export const links = [
  {
    id: "email",
    label: "Email",
    value: "martinoparisi@mar7yyy.it",
    href: "mailto:martinoparisi@mar7yyy.it",
    nota: "Scrivimi per proposte e collaborazioni",
  },
  {
    id: "github",
    label: "GitHub",
    value: "@martinoparisi",
    href: "https://github.com/martinoparisi",
    nota: "Il codice dei miei progetti, quasi tutto in TypeScript",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@mar7yyy.dev",
    href: "https://instagram.com/mar7yyy.dev",
    nota: "Quello che faccio quando non programmo",
  },
  {
    id: "discord",
    label: "Discord",
    value: "mar7yyy",
    href: "https://discordapp.com/users/730430436035133450",
    nota: "Se preferisci parlarne a voce",
  },
] as const;

export type Progetto = {
  id: string;
  nome: string;
  tagline: string;
  descrizione: string;
  anno: string;
  stato: string;
  href?: string;
  hrefLabel?: string;
  /** Sito giù: il bottone resta visibile ma non è un link. */
  offline?: boolean;
  repo?: string;
  repoLabel?: string;
  accento: "viola" | "ciano";
  /**
   * Logotipo del progetto, da /public/loghi: prende il posto del titolo.
   * Colori del progetto in index.css sotto html[data-tema=<id>], caratteri
   * sotto [data-progetto=<id>].
   */
  logo: string;
  stack: string[];
  punti: { titolo: string; testo: string }[];
  numeri: { valore: string; etichetta: string }[];
  /**
   * shot[0] sta nel telefono in primo piano. shot[1] sta dietro: se è
   * verticale diventa un secondo telefono, se è orizzontale una finestra
   * di browser. Decide il rapporto, non un flag.
   */
  shot: { src: string; alt: string; nota: string; ratio: string }[];
};

export const progetti: Progetto[] = [
  {
    id: "rabar",
    nome: "RaBar",
    tagline: "La mappa dei bar, con i voti di chi ci è stato.",
    descrizione:
      "Una mappa interattiva dove ogni bar viene giudicato su cinque cose che contano: quanto costa, quanto sono buoni i drink, quanta scelta c'è, quanto ci si sta bene e se gli orari sono quelli giusti. Nessun punteggio calato dall'alto: il voto è della comunità. Stesso account e stessi dati su web, Android e iPhone.",
    anno: "2026",
    stato: "Pre-lancio",
    href: "https://www.rabar.it",
    hrefLabel: "Apri RaBar",
    repo: "https://github.com/orgs/barscore/",
    repoLabel: "Organizzazione GitHub",
    accento: "ciano",
    logo: "/loghi/rabar.svg",
    stack: [
      "React",
      "Vite",
      "Tailwind",
      "react-leaflet",
      "Hono.js",
      "Supabase",
      "PostGIS",
      "Kotlin",
      "SwiftUI",
      "Docker",
    ],
    punti: [
      {
        titolo: "Cinque voti, non una stella sola",
        testo:
          "Prezzo, qualità dei drink, varietà, socialità e orari restano cinque numeri separati. Un posto può essere economico e triste, o caro e bellissimo, o perfetto ma sempre chiuso quando ti serve: una media unica cancellerebbe proprio l'informazione utile.",
      },
      {
        titolo: "Nativa su tre piattaforme",
        testo:
          "Webapp installabile come PWA, client Android in Kotlin e client iOS in SwiftUI. Tre interfacce vere, un solo backend Hono e un solo database.",
      },
      {
        titolo: "Zero API a pagamento",
        testo:
          "Mappa, ricerca dei locali e geocoding girano su OpenStreetMap — tile OSM, Overpass, Nominatim. Nessuna chiave, nessun costo per utente, nessun fornitore che può cambiare i prezzi domani.",
      },
      {
        titolo: "Dati geografici seri",
        testo:
          "PostGIS su Postgres: le query per raggio e le classifiche di zona le fa il database, non il telefono. La mappa resta fluida anche con migliaia di locali caricati.",
      },
    ],
    numeri: [
      { valore: "3", etichetta: "Piattaforme native" },
      { valore: "5", etichetta: "Assi di voto" },
      { valore: "0", etichetta: "API a pagamento" },
    ],
    shot: [
      {
        src: "/img/rabar-mappa.webp",
        alt: "RaBar: la mappa con i locali e i pin dei punteggi",
        nota: "Screenshot mobile della mappa con i pin",
        ratio: "9 / 19.5",
      },
      {
        src: "/img/rabar-scheda.webp",
        alt: "RaBar: la scheda di un locale con il grafico dei cinque punteggi",
        nota: "Scheda locale con il grafico dei cinque punteggi",
        ratio: "9 / 19.5",
      },
    ],
  },
  {
    id: "mart",
    nome: "MART",
    tagline: "Video e live streaming, con regole chiare per chi crea.",
    descrizione:
      "Piattaforma di video e live streaming costruita su un patto semplice con i creator: le regole stanno scritte, e non cambiano di nascosto. Percentuali dichiarate, soglie pubbliche, moderazione fatta da persone. Vive su watchmart.it, ma il progetto si chiama MART.",
    anno: "2026",
    stato: "In sviluppo",
    href: "https://watchmart.it/landing",
    hrefLabel: "Presto online",
    offline: true,
    accento: "viola",
    logo: "/loghi/mart.png",
    stack: [
      "React",
      "TypeScript",
      "Streaming live",
      "OAuth",
      "TOTP 2FA",
      "Stripe",
      "Postgres",
    ],
    punti: [
      {
        titolo: "Nessuno strike automatico",
        testo:
          "Le segnalazioni entrano in una coda che legge una persona. Anche il copyright viene esaminato a mano prima che qualcosa sparisca: un bot non chiude un canale mentre dormi.",
      },
      {
        titolo: "Percentuali scritte in chiaro",
        testo:
          "Creator verificati: 75% degli abbonamenti, 90% delle donazioni, 50% della pubblicità. Abbonamento canale a 4,99 € al mese, prelievo da 100 €. Numeri sulla pagina, non nascosti in un contratto.",
      },
      {
        titolo: "Soglie pubbliche",
        testo:
          "500 follower, 5.000 ore guardate e 30 video in 90 giorni. Sai in anticipo cosa serve per essere verificato, e un registro tiene traccia di acquisti e conversioni.",
      },
      {
        titolo: "Il tuo spazio, davvero tuo",
        testo:
          "Profilo componibile a riquadri con drag-and-drop, HTML in sandbox, colori e caratteri scelti da te. Catalogo senza algoritmo che decide al posto tuo.",
      },
    ],
    numeri: [
      { valore: "75%", etichetta: "Sugli abbonamenti" },
      { valore: "90%", etichetta: "Sulle donazioni" },
      { valore: "0", etichetta: "Strike automatici" },
    ],
    shot: [
      {
        src: "/img/mart-live.webp",
        alt: "MART: una diretta con la chat a lato",
        nota: "Diretta con chat a lato, vista mobile",
        ratio: "9 / 19.5",
      },
      {
        src: "/img/mart-home.webp",
        alt: "MART: la home con il catalogo dei video",
        nota: "Home desktop con il catalogo video",
        ratio: "16 / 9",
      },
    ],
  },
  {
    id: "nutriquore",
    nome: "NutriQuore",
    tagline: "La spesa pronta, con i prodotti del tuo supermercato.",
    descrizione:
      "Un'app che compone la lista della spesa con i prodotti, i prezzi e le offerte del supermercato dove fai la spesa, su misura per chi siede alla tua tavola, e ti suggerisce cosa cucinare con quello che compri. Dietro c'è un sistema intero: app per iPhone e Android, pannello per i supermercati, app ordini per il personale e pannello per la nutrizionista. Non è un dispositivo medico: niente calorie, niente diagnosi.",
    anno: "2026",
    stato: "Pre-lancio",
    href: "https://www.nutriquore.it",
    hrefLabel: "Apri NutriQuore",
    accento: "ciano",
    logo: "/loghi/nutriquore.svg",
    stack: [
      "SwiftUI",
      "GRDB",
      "Kotlin",
      "Jetpack Compose",
      "Supabase",
      "Postgres",
      "Deno",
      "React",
      "Vite",
    ],
    punti: [
      {
        titolo: "La lista parte dallo scaffale",
        testo:
          "Il supermercato carica il suo catalogo e in lista finisce solo quello che c'è davvero nel punto vendita, preferendo offerte e prodotti freschi di giornata. Niente lista teorica da correggere in corsia.",
      },
      {
        titolo: "Carrelli a tema, ricette dalla lista",
        testo:
          "Bambini, sport, leggerezza: dici per chi cucini e cosa non vuoi trovare. Le ricette partono da quello che hai comprato, e alle domande della community risponde una nutrizionista vera.",
      },
      {
        titolo: "Due app native, un solo comportamento",
        testo:
          "SwiftUI su iPhone, Kotlin su Android, entrambe offline-first su un database locale. La logica che sceglie ricette e prodotti è scritta due volte e verificata identica, piatto per piatto.",
      },
      {
        titolo: "Anche dalla parte del negozio",
        testo:
          "Pannello per il punto vendita con import del gestionale, statistiche e ordini con ritiro a fascia oraria, più un'app per chi prepara la spesa. Il negozio piccolo entra spuntando i prodotti che ha.",
      },
    ],
    numeri: [
      { valore: "2", etichetta: "App native" },
      { valore: "0", etichetta: "Calorie da contare" },
      { valore: "0 €", etichetta: "Per chi fa la spesa" },
    ],
    shot: [
      {
        src: "/img/nutriquore-home.webp",
        alt: "NutriQuore: la home con i pasti del giorno e la lista della spesa",
        nota: "Home dell'app con i pasti del giorno",
        ratio: "9 / 19.5",
      },
      {
        src: "/img/nutriquore-sito.webp",
        alt: "NutriQuore: la home del sito nutriquore.it",
        nota: "Home desktop di nutriquore.it",
        ratio: "16 / 9",
      },
    ],
  },
];

/** Sezione "valori": ogni valore porta la prova, presa dai progetti. */
export const valori = [
  {
    id: "promesse",
    titolo: "Fa quello che promette",
    testo:
      "Un'app deve fare bene quello che dice, senza sorprese. Se una cosa non la fa, lo scrivo chiaro invece di lasciartelo scoprire dopo.",
    prova:
      "NutriQuore dice subito che non è un dispositivo medico, SchedinaLab che non promette vincite.",
  },
  {
    id: "regole",
    titolo: "Regole scritte in chiaro",
    testo:
      "Prezzi, percentuali e condizioni stanno dove li vedi, non in fondo a un contratto. Sai in anticipo come funziona.",
    prova:
      "Su MART le percentuali per i creator e le soglie per la verifica sono sulla pagina.",
  },
  {
    id: "dati",
    titolo: "I tuoi dati restano tuoi",
    testo:
      "Quando si può, i dati stanno sul tuo dispositivo e l'app funziona anche offline. Niente account se non servono.",
    prova:
      "GestioneSoldi funziona senza account e senza server, Organizer lavora offline e sincronizza quando può.",
  },
  {
    id: "persone",
    titolo: "Le persone prima dei bot",
    testo:
      "Quando una decisione pesa su qualcuno, la prende una persona. L'automazione aiuta, ma non decide al posto tuo.",
    prova:
      "Su MART le segnalazioni le legge una persona, su NutriQuore alle domande risponde una nutrizionista vera.",
  },
] as const;

/** Sezione "altri progetti": si raccontano, non si linkano. */
export const altriProgetti = [
  {
    id: "gestionesoldi",
    nome: "GestioneSoldi",
    tipo: "PWA finanze personali",
    testo:
      "App per tenere i conti che non parla con nessuno: nessun account, nessun backend, nessuna chiamata di rete mentre la usi. Conti, movimenti e categorie vivono in IndexedDB sul dispositivo e funzionano offline. Tema e colore d'accento si scelgono a mano e vengono applicati prima del primo disegno della pagina, così non c'è il lampo bianco all'apertura.",
    stack: ["React", "Dexie", "Zustand", "Recharts", "Service Worker"],
  },
  {
    id: "schedinalab",
    nome: "SchedinaLab",
    tipo: "Analisi statistica sul calcio",
    testo:
      "Guarda come sono andate le partite passate e da lì calcola quanto è probabile ogni risultato. Poi mette la sua stima accanto alla quota del bookmaker e dice dove le due cose non coincidono: è lì che una giocata vale qualcosa. Suggerisce anche quanto puntare, tenendo bassa la parte di soldi a rischio. Alla fine rigioca tutto sulle stagioni vecchie per far vedere quante volte ci avrebbe preso davvero. È uno strumento di statistica, non una promessa di vincita.",
    stack: ["Next.js", "TypeScript", "Prisma", "Postgres", "Vitest"],
  },
  {
    id: "bot_investimenti",
    nome: "Analisi Mercati",
    tipo: "Analisi quantitativa di borsa",
    testo:
      "Guarda FTSE MIB, FTSE 100, NASDAQ 100 e S&P 500 e calcola con metodi statistici la probabilità che un titolo salga o scenda sull'orizzonte scelto. Classifiche dei dieci migliori e dei dieci peggiori, grafici aggiornati, watchlist salvata nel browser e un portafoglio che calcola le plusvalenze. Nessuna API a pagamento e nessun account. Non è consulenza finanziaria: il passato non decide il futuro.",
    stack: ["Next.js", "TypeScript", "Neon", "Vercel Cron"],
  },
  {
    id: "convertimelo",
    nome: "Convertimelo",
    tipo: "Convertitore tutto-in-uno — archiviato",
    testo:
      "Convertitore di file, unità, valute e testo che girava interamente nel browser: FFmpeg compilato in WebAssembly per audio e video, e Pyodide per eseguire davvero la libreria Python pint sulle unità di misura. I file non lasciavano mai il dispositivo. Progetto chiuso per problemi strutturali sul database, ma è quello che mi ha insegnato di più su cosa può fare il browser da solo.",
    stack: ["FFmpeg.wasm", "Pyodide", "jsPDF", "TypeScript"],
  },
  {
    id: "organizer",
    nome: "Organizer",
    tipo: "Gestore di progetti multipiattaforma — in costruzione",
    testo:
      "Progetti con scadenze, task con priorità e checklist, vista Oggi, matrice di Eisenhower e calendario. Gira su web, Linux, iPhone, iPad, Apple Watch e Mac, ed è local-first: ogni client lavora offline sul suo database e sincronizza appena può, risolvendo i conflitti colonna per colonna. Il backend è un Supabase ridotto all'osso che ospito sul mio server.",
    stack: ["React", "Dexie", "Tauri", "SwiftUI", "GRDB", "Postgres"],
  },
  {
    id: "gyyym",
    nome: "gyyym",
    tipo: "App per la palestra, solo per me",
    testo:
      "Scheda degli esercizi, piano alimentare e modalità allenamento, su iPhone e Apple Watch. Il recupero tra le serie corre nella Dynamic Island e suona anche a telefono bloccato; i progressi si leggono su una mappa dei muscoli. Niente calorie e niente App Store: il telefono è la fonte di verità, e una copia completa finisce su un mio server a ogni allenamento.",
    stack: ["SwiftUI", "SwiftData", "ActivityKit", "watchOS", "HealthKit", "Node"],
  },
  {
    id: "employyyer",
    nome: "employyyer",
    tipo: "Ore e spese di lavoro, solo per me",
    testo:
      "Timbro inizio, pause e fine dal telefono, e il tempo corre nella Dynamic Island finché non stacco. Va bene da dipendente e da freelance: per il contratto conta gli straordinari, saltando i festivi, e tiene il saldo di ferie e permessi; per i clienti moltiplica le ore per la tariffa e dice quanto fatturare. Gli scontrini si scansionano con la fotocamera, i chilometri diventano rimborso e a fine mese esce un PDF con il riepilogo e tutte le ricevute. Niente App Store: i dati stanno sul telefono e una copia finisce su un mio server.",
    stack: ["SwiftUI", "SwiftData", "ActivityKit", "VisionKit", "Node"],
  },
] as const;

/** Invito sotto il palco bloccato dei progetti. */
export const scorri = "Continua a scorrere";

export const sezioni = [
  { id: "home", label: "Inizio" },
  { id: "progetti", label: "Progetti" },
  { id: "altro", label: "Altro" },
] as const;
