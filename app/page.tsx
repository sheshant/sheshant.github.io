import { ANDROID_APK, GAMES, TAASH_APK, GITHUB, GROUPS, type Project, type Route } from "@/lib/projects";
import styles from "./page.module.css";

// Starforge's matter, from dust to galaxy, as a tile strip for its card.
const STAR_STAGES = ["#8d8a86", "#a8322a", "#e89a22", "#e9d27a", "#3f9c94", "#f4f1e6", "#8fb6ff", "#d9a93f"];

function StarforgeArt() {
  return (
    <svg className={styles.gameArt} viewBox="0 0 220 110" aria-hidden="true">
      {STAR_STAGES.map((hue, i) => {
        const x = (i % 4) * 55 + 4;
        const y = Math.floor(i / 4) * 55 + 4;
        return (
          <g key={hue}>
            <rect x={x} y={y} width="47" height="47" rx="10" fill="#0a1e33" stroke="rgba(239,230,208,.14)" />
            <circle cx={x + 23.5} cy={y + 23.5} r={6 + i * 1.6} fill={hue} />
          </g>
        );
      })}
    </svg>
  );
}

function RouteSheet({ project }: { project: Project }) {
  if (project.flow) {
    return (
      <ol className={styles.flow} aria-label="How data moves">
        {project.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    );
  }
  return (
    <ul className={styles.routes} aria-label="Endpoints">
      {project.routes?.map((r: Route) => (
        <li key={r.method + r.path}>
          <span className={styles.method} data-method={r.method}>
            {r.method}
          </span>
          <code>{r.path}</code>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.name}>Sheshant Singh</h1>
        <p className={styles.intro}>
          Backend engineer. I build APIs, real-time services and the pipelines that fill their databases, mostly in
          Python and Go.
        </p>
        <p className={styles.links}>
          <a href={GITHUB}>GitHub profile</a>
        </p>
      </header>

      <section className={styles.section} aria-labelledby="games">
        <h2 id="games" className={styles.sectionTitle}>
          Games you can play here
        </h2>
        <div className={styles.games}>
          {GAMES.map((g) => (
            <a key={g.href} href={g.href} className={styles.game} data-tone={g.tone}>
              {"art" in g ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={styles.gameArt} src={g.art} alt="" width={110} height={110} />
              ) : (
                <StarforgeArt />
              )}
              <span className={styles.gameText}>
                <span className={styles.gameTitle}>{g.title}</span>
                <span className={styles.gameSummary}>{g.summary}</span>
                <span className={styles.play}>Play {g.title}</span>
              </span>
            </a>
          ))}
        </div>
        <p className={styles.appNote}>
          Snakes &amp; Ladders and Taash are also Android apps. Download <a href={ANDROID_APK}>Snakes &amp; Ladders</a>{" "}
          (9.5 MB) or <a href={TAASH_APK}>Taash</a> (9.6 MB) on your phone and open it to install.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="projects">
        <h2 id="projects" className={styles.sectionTitle}>
          Backend projects
        </h2>
        {GROUPS.map((group) => (
          <section key={group.title} className={styles.group} aria-label={group.title}>
            <div className={styles.groupHead}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <p className={styles.groupIntro}>{group.intro}</p>
            </div>
            {group.projects.map((p) => (
              <article key={p.repo} className={styles.project}>
                <div className={styles.projectText}>
                  <h4 className={styles.projectTitle}>{p.title}</h4>
                  <p className={styles.summary}>{p.summary}</p>
                  <ul className={styles.stack} aria-label="Built with">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className={styles.source}>
                    <a href={`${GITHUB}/${p.repo}`}>Code for {p.repo}</a>
                    <span className={styles.year}>Last changed {p.year}</span>
                  </p>
                </div>
                <RouteSheet project={p} />
              </article>
            ))}
          </section>
        ))}
      </section>

      <footer className={styles.footer}>
        <p>
          This site is a static Next.js export on GitHub Pages.{" "}
          <a href={`${GITHUB}/sheshant.github.io`}>See its code</a>.
        </p>
      </footer>
    </main>
  );
}
