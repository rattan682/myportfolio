"use client";

import HelixRibbonHero, {
  type HelixProject,
} from "@/components/ui/helix-ribbon-hero";
import { ImmersiveField } from "@/components/helix-site/immersive-field";
import { ImmersiveRibbons } from "@/components/helix-site/immersive-ribbons";
import { SmoothScroll } from "@/components/helix-site/smooth-scroll";
import { TextTransitions } from "@/components/helix-site/text-transitions";
import { DATA } from "@/data/resume";
import { RESUME_FILE } from "@/data/spatial-media";
import "./helix-site.css";

type ResumeProject = {
  title: string;
  image: string;
  ribbonImage?: string;
  ribbonImages?: readonly string[];
  ribbonFit?: "cover" | "contain";
  imageFit?: "cover" | "contain";
  imageFrame?: "mark" | "photo";
};

function buildRibbonProjects(): HelixProject[] {
  const seen = new Set<string>();
  const out: HelixProject[] = [];

  for (const project of DATA.projects as readonly ResumeProject[]) {
    const frames =
      project.ribbonImages ??
      (project.ribbonImage ? [project.ribbonImage] : [project.image]);

    for (const src of frames) {
      if (seen.has(src)) continue;
      if (
        src.includes("highpoint-plp") ||
        src.includes("highpoint-ui-right") ||
        src.endsWith("/image.png") ||
        src.includes("massaed-panel") ||
        src.includes("allbros-inner") ||
        src.includes("allbros-case") ||
        src.includes("bro-explain") ||
        src.includes("mainland-catalog") ||
        src.includes("mainland-ui-mid")
      ) {
        continue;
      }
      seen.add(src);
      out.push({
        src,
        title: project.title,
        fit: "cover",
        cardSrc: project.image,
        cardFit: project.imageFit ?? "contain",
        cardFrame: project.imageFrame === "mark" ? "mark" : "photo",
      });
    }
  }

  return out;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

const MAIL = `mailto:${DATA.contact.email}`;

export function HelixSite() {
  const ribbonProjects = buildRibbonProjects();

  return (
    <div className="hx-site">
      <ImmersiveRibbons />
      <ImmersiveField />
      <SmoothScroll />
      <TextTransitions />
      <HelixRibbonHero
        greeting="Hey, I'm"
        name={DATA.name}
        brand={DATA.name}
        projects={ribbonProjects}
        count={`( ${DATA.projects.length} projects )`}
        bio={DATA.about.lead}
        scrollHint="Scroll down"
        background="#f2140c"
        foreground="#f7f3ee"
        screens={16}
        autoPlay={false}
        fontHref={null}
        links={[
          { label: "Work", href: "#work" },
          { label: "About", href: "#about" },
          { label: "Experience", href: "#experience" },
          { label: "Contact", href: "#contact" },
        ]}
        cta={{
          label: "Book a call",
          href: "#contact",
        }}
      />

      <section id="work" className="hx-section" aria-labelledby="work-title">
        <div className="hx-section-inner">
          <p className="hx-kicker">Selected work</p>
          <h2 id="work-title" className="hx-title">
            Shipped products
          </h2>
          <p className="hx-lead">
            Commerce, education, and operations software — built for real
            businesses, not mockups.
          </p>
          <ul className="hx-list">
            {DATA.projects.map((project, i) => (
              <li key={project.title} className="hx-row">
                <span className="hx-idx">{pad(i + 1)}</span>
                <div>
                  <h3 className="hx-row-title">{project.title}</h3>
                  <p className="hx-row-meta">{project.description}</p>
                </div>
                {project.href && project.href !== "#" ? (
                  <a
                    className="hx-row-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit ↗
                  </a>
                ) : (
                  <span className="hx-row-link" style={{ opacity: 0.4 }}>
                    Private
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="hx-section" aria-labelledby="about-title">
        <div className="hx-section-inner">
          <p className="hx-kicker">About</p>
          <h2 id="about-title" className="hx-title">
            {DATA.headline}
            <br />
            {DATA.headlineAccent}
          </h2>
          <div className="hx-grid-2">
            <div>
              <p className="hx-lead">{DATA.about.lead}</p>
              <p className="hx-body">{DATA.about.body}</p>
            </div>
            <div>
              <p className="hx-kicker">Approach</p>
              <ul className="hx-list">
                {DATA.about.approach.map((item, i) => (
                  <li key={item} className="hx-row" style={{ gridTemplateColumns: "48px 1fr" }}>
                    <span className="hx-idx">{pad(i + 1)}</span>
                    <p className="hx-row-meta" style={{ margin: 0, maxWidth: "none" }}>
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
              <ul className="hx-chips" aria-label="Skills">
                {DATA.skills.slice(0, 12).map((skill) => (
                  <li key={skill} className="hx-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="hx-section"
        aria-labelledby="experience-title"
      >
        <div className="hx-section-inner">
          <p className="hx-kicker">Experience</p>
          <h2 id="experience-title" className="hx-title">
            Where I&apos;ve built
          </h2>
          <ul className="hx-list">
            {DATA.work.map((job, i) => (
              <li key={`${job.company}-${job.start}`} className="hx-row">
                <span className="hx-idx">{pad(i + 1)}</span>
                <div>
                  <h3 className="hx-row-title">
                    {job.title} · {job.company}
                  </h3>
                  <p className="hx-row-meta">
                    {job.start} — {job.end} · {job.location}
                    <br />
                    {job.description}
                  </p>
                </div>
                {job.href && job.href !== "#" ? (
                  <a
                    className="hx-row-link"
                    href={job.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Site ↗
                  </a>
                ) : (
                  <span className="hx-row-link" style={{ opacity: 0.35 }}>
                    —
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="contact"
        className="hx-section"
        aria-labelledby="contact-title"
      >
        <div className="hx-section-inner">
          <p className="hx-kicker">Contact</p>
          <h2 id="contact-title" className="hx-title">
            Let&apos;s build
          </h2>
          <p className="hx-lead">
            Based in {DATA.location}. Open to product engineering, full-stack
            builds, and long-term product partnerships.
          </p>
          <div className="hx-contact-block">
            <a className="hx-contact-link" href={MAIL}>
              {DATA.contact.email}
            </a>
            <a className="hx-contact-link" href={`tel:${DATA.contact.tel}`}>
              +91 {DATA.contact.tel}
            </a>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 28px", marginTop: 8 }}>
              <a
                className="hx-row-link"
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="hx-row-link"
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="hx-row-link"
                href={RESUME_FILE.href}
                target="_blank"
                rel="noreferrer"
              >
                Resume ↗
              </a>
              <a className="hx-row-link" href="/blog">
                Notes ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="hx-footer">
        <span>
          © {new Date().getFullYear()} {DATA.name}
        </span>
        <span>{DATA.role} · {DATA.location}</span>
      </footer>
    </div>
  );
}