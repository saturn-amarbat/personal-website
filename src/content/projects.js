export const projects = {
  flagship: [
    {
      id: "stagecraft",
      title: "StageCraft",
      contribution: "I built Next.js API routes for listings and search and fixed how the assistant adds earlier search results to the cart.",
      category: "Full-stack / Applied AI",
      context: "Theatrical rentals · SparkHacks 2026",
      preview: {
        src: "/media/stagecraft-preview.mp4",
        poster: "/media/stagecraft-home.webp",
        alt: "StageCraft homepage featuring theatrical rentals and scene search",
      },
      summary: "A marketplace where theater crews can describe a scene to find costumes, props, and equipment.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "pgvector"],
      decisions: [
        "Hybrid search combines PostgreSQL full-text matches with pgvector similarity so exact names and scene descriptions both work.",
        "An atomic reservation flow locks cart items and records rentals in one transaction to prevent partial checkouts.",
      ],
      publicLink: {
        href: "https://spark-hacks-26-project-stage-craft.vercel.app/",
        label: "Open website",
      },
      repoUrl:
        "https://github.com/saturn-amarbat/SparkHacks-26-Project-Stage-Craft-Web-App",
      notes: [
        "If embeddings time out, search falls back to text matches.",
        "Checkout recalculates totals from catalog prices before clearing the cart.",
      ],
    },
    {
      id: "trials-of-tempo-mobile",
      title: "Trials of Tempo Mobile",
      contribution: "I ported the game to Android and built audio latency calibration.",
      category: "Mobile / Game engineering",
      context: "Android port · Touch controls",
      preview: {
        src: "/media/tempo-run.mp4",
        poster: "/media/tempo-menu.webp",
        alt: "Trials of Tempo title menu with Start, Customize and Instructions",
      },
      summary:
        "A rhythm runner where players dodge obstacles as the tempo rises.",
      stack: ["Capacitor v6", "JavaScript", "p5.js", "Android"],
      repoUrl:
        "https://github.com/saturn-amarbat/Trials-Of-Tempo-The-Game-Mobile-version",
      publicLink: {
        href: "https://saturn-amarbat.github.io/Trials-Of-Tempo-The-Game/",
        label: "Play game in browser",
      },
      decisions: [
        "Capacitor keeps the original p5.js loop, while calibration lets players tune timing for their device.",
      ],
      notes: [
        "Players can adjust timing to account for device latency.",
        "The Android build uses a Capacitor plugin for AdMob test ads.",
      ],
    },
    {
      id: "castward",
      title: "Castward",
      contribution: "I led a four-person team, wrote about 80% of the core JavaScript, and ran three rounds of user studies.",
      category: "Mobile web / Product design",
      context: "Browser-based running planner prototype",
      summary:
        "A running planner that compares start times, shows weather over the full run, and suggests what to wear.",
      stack: ["Vanilla JS", "HTML5", "CSS3", "Open-Meteo API", "NWS API", "Playwright"],
      repoUrl: "https://github.com/jignacio1299/castward",
      publicLink: {
        href: "https://jignacio1299.github.io/castward/",
        label: "Try Castward",
      },
      decisions: [
        "NWS takes over when Open-Meteo fails, but lacks precipitation amounts, so the app marks readiness as partial.",
      ],
      notes: [
        "If neither weather service returns a forecast, the app marks it unavailable.",
        "Browser storage saves clothing plans and post-run notes.",
      ],
    },
    {
      id: "checkers2088",
      title: "Checkers2088",
      contribution: "I added the instructions screen and refined the JavaFX styles and accessibility controls.",
      category: "Networking / Multiplayer",
      context: "Client–server architecture",
      summary:
        "Multiplayer checkers with a JavaFX client and a TCP server that validates moves and manages matches.",
      stack: ["Java 17", "JavaFX", "TCP sockets", "SQLite", "JUnit 5"],
      repoUrl: "https://github.com/saturn-amarbat/online-checkers",
      decisions: [
        "The TCP server validates moves centrally, so clients wait for the server before a move counts.",
      ],
      notes: [
        "The server owns the game state and enforces forced jumps, multi-jump sequences, and kinging.",
        "SQLite stores player records. JUnit tests cover game rules.",
      ],
    },
    {
      id: "trade-ops",
      title: "Trade Ops",
      contribution: "I set up the scanner, bull flag detector, alerts, command-line interface, and scheduler.",
      category: "Automation / Data pipelines",
      context: "Headless Python service",
      summary:
        "A stock momentum scanner that detects bull flags in one-minute market data and sends alerts to Discord.",
      stack: ["Python", "Alpaca API", "Discord webhooks", "SQLite", "cron"],
      repoUrl: "https://github.com/saturn-amarbat/trade-ops",
      decisions: [
        "Scheduled scans use one-minute bars, trading tick-level detail for a simpler batch process.",
      ],
      notes: [
        "Alpaca supplies one-minute market bars for momentum screening and bull-flag detection.",
        "Discord webhooks deliver alerts, SQLite stores the trade journal, and cron schedules the process.",
      ],
    },
  ],
  web: [
    {
      id: "jipuk",
      title: "Digital Letter Website",
      alt: "Black envelope with a dark wax seal",
      summary: "An interactive letter that opens with an animated envelope and reveals a personal message.",
      publicLink: { href: "https://jipuk.pages.dev/", label: "Open letter" },
      repoUrl: "https://github.com/saturn-amarbat/Digital-Letter-Website",
    },
    {
      id: "st-detailing",
      title: "ST Detailing",
      alt: "ST Chicagoland mobile detailing homepage with a parked car",
      summary: "A local detailing website where drivers can compare service packages and pricing.",
      publicLink: { href: "https://stchicagolanddetailing.com/", label: "Open website" },
      repoUrl: "https://github.com/saturn-amarbat/St-detailing-website",
    },
    {
      id: "tethyn",
      title: "TETHYN",
      alt: "TETHYN homepage with a silver wordmark and booking link",
      summary: "I designed the visual identity and interactive site for my electronic music project, pairing motion and sound with mixes and booking links.",
      publicLink: { href: "https://tethynmusic.com/", label: "Open website" },
    },
  ],
};
