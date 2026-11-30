export const projects = {
  flagship: [
    {
      id: "stagecraft",
      title: "StageCraft",
      contribution:
        "As a primary developer in the SparkHacks 2026 team prototype, I fixed multi-turn cart tracking by passing product IDs across assistant requests and updated cart retrieval to use the signed-in user.",
      category: "Full-stack / Applied AI",
      context: "SparkHacks 2026 team prototype",
      summary:
        "A theatrical marketplace prototype for finding costumes, props, and equipment through natural-language search.",
      stack: [
        "Next.js",
        "TypeScript",
        "Supabase pgvector",
        "OpenAI embeddings",
      ],
      repoUrl:
        "https://github.com/saturn-amarbat/SparkHacks-26-Project-Stage-Craft-Web-App",
      publicLink: {
        href: "https://spark-hacks-26-project-stage-craft.vercel.app/",
        label: "Live prototype",
      },
      notes: [
        "Next.js API routes connect the marketplace to Supabase Postgres and authentication.",
        "OpenAI embeddings turn search queries into vectors, and pgvector retrieves related inventory.",
        "The chat assistant can search inventory and add items to an authenticated cart. The casting board is a stub.",
      ],
    },
    {
      id: "trials-of-tempo-mobile",
      title: "Trials of Tempo",
      contribution:
        "I continued development of our team-origin ART151 browser game and extended it to Android with Capacitor, adding audio latency calibration and AdMob rewarded ads in test mode.",
      category: "Mobile / Game engineering",
      context: "Cross-platform rhythm game · ART151 origin",
      preview: {
        src: "/media/tempo-run.mp4",
        poster: "/media/tempo-run.webp",
        width: 768,
        height: 432,
      },
      summary:
        "A beat-synchronized rhythm runner with browser gameplay, mobile controls, and an Android Capacitor extension. Broader desktop and mobile distribution is a future goal.",
      stack: ["Capacitor v6", "JavaScript", "p5.js", "Android"],
      repoUrl:
        "https://github.com/saturn-amarbat/Trials-Of-Tempo-The-Game-Mobile-version",
      publicLink: {
        href: "https://saturn-amarbat.github.io/Trials-Of-Tempo-The-Game/",
        label: "Original browser game",
      },
      notes: [
        "The JavaScript and p5.js game loop runs in the browser and inside a Capacitor Android shell.",
        "Tap-based latency calibration adjusts for device timing differences, and the Android build runs AdMob rewarded ads in test mode.",
      ],
    },
    {
      id: "checkers2088",
      title: "Checkers2088",
      contribution:
        "Developed as a solo academic project, I built the TCP client–server engine, JavaFX interface, SQLite player records, JUnit rules tests, and later accessibility and instructions updates.",
      category: "Networking / Multiplayer",
      context: "Solo academic Java project",
      summary:
        "Multiplayer checkers with a JavaFX client and a TCP server that validates moves and manages matches.",
      stack: ["Java 17", "JavaFX", "TCP sockets", "SQLite", "JUnit 5"],
      repoUrl: "https://github.com/saturn-amarbat/online-checkers",
      notes: [
        "Live matches run in memory on the server, which enforces forced captures, multi-jump sequences, and king promotion.",
        "SQLite stores player records for the leaderboard, and JUnit tests verify core game rules.",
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
      notes: [
        "Alpaca supplies one-minute market bars for momentum screening and bull-flag detection.",
        "Discord webhooks deliver alerts, SQLite stores the trade journal, and cron schedules the process.",
      ],
    },
    {
      id: "castward",
      title: "Castward",
      contribution:
        "As Student Project Lead and Primary Implementer, I recruited research participants, synthesized user research, and built run controls plus whole-run forecast logic across midnight crossings and coverage gaps.",
      category: "Mobile web / Product design",
      context: "UIC CS 422 team running planner",
      summary:
        "A running planner that compares start times, evaluates weather over the full run, and suggests what to wear.",
      stack: ["HTML", "CSS", "JavaScript", "Open-Meteo & NWS APIs", "localStorage"],
      repoUrl: "https://github.com/jignacio1299/castward",
      publicLink: {
        href: "https://jignacio1299.github.io/castward/",
        label: "Live prototype",
      },
      notes: [
        "Evaluates live Open-Meteo hourly forecasts with National Weather Service hourly fallback and alerts across the full planned run.",
        "Browser localStorage saves clothing plans and post-run reflections.",
      ],
    },
  ],
  systems: [
    {
      id: "custom-memory-allocator",
      title: "Custom Memory Allocator",
      summary:
        "A C implementation of malloc and free over a fixed 1 MB static heap with best-fit scanning, coalescing of adjacent free blocks, and 8-byte size rounding.",
      stack: ["C"],
      repoUrl:
        "https://github.com/saturn-amarbat/Personal_Project_Memory_Allocator",
    },
    {
      id: "uic-campus-router",
      title: "UIC Campus Router",
      summary:
        "A campus navigation tool that builds a walking graph from OpenStreetMap data and finds shortest paths for a web map and command-line interface.",
      stack: ["C++", "Dijkstra’s algorithm"],
      repoUrl: "https://github.com/saturn-amarbat/uic-campus-map-router",
    },
  ],
  webAndCreative: [
    {
      id: "tethyn",
      title: "TETHYN — Music & Creative Direction",
      summary:
        "A personal creative project built around my electronic music alias, exploring visual identity, immersive web design, animation, and interactive audio.",
      artwork: {
        src: "/media/tethyn.webp",
        alt: "The TETHYN homepage with its silver wordmark and blue booking button.",
        width: 480,
        height: 270,
      },
      websitePreview: {
        src: "/media/tethyn-preview.mp4",
        poster: "/media/tethyn.webp",
        width: 768,
        height: 432,
      },
      publicLink: { href: "https://tethynmusic.com/", label: "Visit website" },
    },
    {
      id: "jipuk",
      title: "Digital Letter Website",
      artwork: {
        src: "/media/jipuk.webp",
        alt: "A black envelope with a wax seal below the title A Little Letter.",
        width: 480,
        height: 270,
      },
      websitePreview: {
        src: "/media/jipuk-preview.mp4",
        poster: "/media/jipuk.webp",
        width: 768,
        height: 432,
      },
      summary:
        "An interactive digital letter exploring CSS animations, typography, and visual storytelling.",
      repoUrl: "https://github.com/saturn-amarbat/Digital-Letter-Website",
      publicLink: { href: "https://jipuk.pages.dev/", label: "Visit website" },
    },
    {
      id: "st-detailing",
      title: "ST Detailing",
      artwork: {
        src: "/media/st-detailing.webp",
        alt: "Three detailing packages with prices and included services.",
        width: 480,
        height: 270,
      },
      websitePreview: {
        src: "/media/st-detailing-preview.mp4",
        poster: "/media/st-detailing.webp",
        width: 768,
        height: 432,
      },
      publicLink: { href: "https://stchicagolanddetailing.com/", label: "Visit website" },
      summary:
        "A self-directed automotive website concept exploring pricing presentation, package selection, and a booking-request form.",
      repoUrl: "https://github.com/saturn-amarbat/St-detailing-website",
    },
  ],
};
