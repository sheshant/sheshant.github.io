export type Route = { method: "GET" | "POST" | "PUT" | "DELETE" | "WS"; path: string };

export type Project = {
  repo: string;
  title: string;
  summary: string;
  stack: string[];
  routes?: Route[];
  /** For projects that are a job rather than an API: the steps data goes through. */
  flow?: string[];
  year: number;
};

export type Group = { title: string; intro: string; projects: Project[] };

export const GITHUB = "https://github.com/sheshant";

export const GROUPS: Group[] = [
  {
    title: "Real-time and search",
    intro: "Services that keep connections open or answer questions over a lot of text.",
    projects: [
      {
        repo: "sigiq",
        title: "WebSocket chat service",
        summary:
          "Keeps chat sessions alive over WebSockets. A dropped client reconnects to the same session, every client gets a heartbeat each 30 seconds, and a metrics page counts connections and messages. Ships as one Docker image with nginx, Daphne, Gunicorn and Redis, and has seven async tests.",
        stack: ["Django Channels", "Redis", "Docker", "nginx", "pytest"],
        routes: [
          { method: "WS", path: "/ws/chat/" },
          { method: "GET", path: "/chat/metrics/" },
        ],
        year: 2025,
      },
      {
        repo: "elasticsearch_python",
        title: "Tweet search API",
        summary:
          "Full-text search over about 500,000 tweets about ChatGPT, indexed in Elasticsearch, with filtering and paging on top of Django REST Framework.",
        stack: ["Django REST Framework", "Elasticsearch"],
        routes: [
          { method: "GET", path: "/myapp/search/?q=" },
          { method: "GET", path: "/myapp/search/chat_gpt_tweets/" },
          { method: "GET", path: "/myapp/chat_gpt_tweets/<id>/" },
        ],
        year: 2024,
      },
      {
        repo: "splitwise",
        title: "Shared expenses API",
        summary:
          "Tracks who owes whom: users, groups, transactions and an action log, behind a REST API with token sign-in.",
        stack: ["Django REST Framework", "JWT"],
        routes: [
          { method: "GET", path: "/api/accounts/" },
          { method: "GET", path: "/api/accounts/<id>/" },
          { method: "POST", path: "/api/accounts/add_transaction/" },
        ],
        year: 2019,
      },
    ],
  },
  {
    title: "APIs in Go and Java",
    intro: "The same kind of service built in different languages, each backed by PostgreSQL.",
    projects: [
      {
        repo: "questions",
        title: "Quiz API in Go",
        summary: "Create, read, update and delete questions, and group them into quizzes.",
        stack: ["Go", "Gin", "GORM", "PostgreSQL"],
        routes: [
          { method: "POST", path: "/questions" },
          { method: "GET", path: "/questions/:id" },
          { method: "PUT", path: "/quiz/:id" },
          { method: "DELETE", path: "/quiz/:id" },
        ],
        year: 2025,
      },
      {
        repo: "java_spring_boot",
        title: "Quiz API in Java",
        summary: "Builds a quiz from the question bank, hands it out without answers, and scores the responses.",
        stack: ["Java 21", "Spring Boot 3", "JPA", "PostgreSQL"],
        routes: [
          { method: "POST", path: "/question/addQuestion" },
          { method: "POST", path: "/quiz/create" },
          { method: "GET", path: "/quiz/getQuiz/{id}" },
          { method: "POST", path: "/quiz/submitQuiz/{id}" },
        ],
        year: 2025,
      },
      {
        repo: "go-crud",
        title: "To-do API in Go",
        summary: "A small, complete CRUD service with database migrations and settings read from the environment.",
        stack: ["Go", "Gin", "GORM", "PostgreSQL"],
        routes: [
          { method: "GET", path: "/todos" },
          { method: "POST", path: "/todos" },
          { method: "PUT", path: "/todos/:id" },
          { method: "DELETE", path: "/todos/:id" },
        ],
        year: 2025,
      },
    ],
  },
  {
    title: "Moving data",
    intro: "Getting large or remote datasets into a database quickly, without blocking on each request.",
    projects: [
      {
        repo: "FastAPI-SQL",
        title: "Bulk loader for Wikipedia edits",
        summary:
          "Streams a large Wikipedia revisions file in chunks of 100,000 rows and posts them to an async API that writes to PostgreSQL in bulk.",
        stack: ["FastAPI", "SQLAlchemy", "asyncpg", "aiohttp"],
        routes: [
          { method: "POST", path: "/items/bulk/" },
          { method: "POST", path: "/items/" },
          { method: "GET", path: "/items/{item_id}" },
        ],
        year: 2024,
      },
      {
        repo: "pokemon",
        title: "Pokémon fetcher",
        summary:
          "Requests every Pokémon from the public PokéAPI at once, retries failures with growing back-off, and saves the results to MongoDB.",
        stack: ["asyncio", "aiohttp", "MongoDB"],
        flow: ["PokéAPI", "aiohttp, 5 retries", "MongoDB"],
        year: 2024,
      },
    ],
  },
];

export const ANDROID_APK = "https://github.com/sheshant/games/releases/latest/download/snakes-ladders.apk";
export const TAASH_APK = "https://github.com/sheshant/cards/releases/latest/download/taash.apk";

export const GAMES = [
  {
    href: "/games/snakes-ladders",
    title: "Snakes & Ladders",
    summary: "Play a friend online. Sign in with Google, share a six-digit code, and take turns rolling.",
    art: "/snakes-ladders.svg",
    tone: "green",
  },
  {
    href: "/cards",
    title: "Taash",
    summary: "Callbreak with three friends, with or without bidding. Sign in with Google and share a six-digit code.",
    art: "/taash.svg",
    tone: "maroon",
  },
  {
    href: "/ghat-run",
    title: "Ghat Run",
    summary: "Race luxury supercars through monsoon hills, tea gardens, a salt desert and a snowy pass. No sign-in needed.",
    art: "/ghat-run.svg",
    tone: "teal",
  },
  {
    href: "/games/starforge",
    title: "Starforge",
    summary: "Slide matching matter together and forge your way from dust to a galaxy.",
    tone: "night",
  },
] as const;
