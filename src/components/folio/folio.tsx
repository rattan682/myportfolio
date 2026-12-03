"use client";

import {
  FolioCursor,
  HeroSignal,
  LoadCurtain,
  Magnetic,
} from "@/components/folio/folio-interactions";
import { DATA } from "@/data/resume";
import { RESUME_FILE } from "@/data/spatial-media";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import "./folio.css";

const ease = [0.22, 1, 0.36, 1] as const;

export type FolioPost = {
  slug: string;
  title: string;
  date: string;
  summary?: string;
  html?: string;
};

const NAV = [
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#expertise", label: "Expertise" },
  { href: "#notes", label: "Notes" },
  { href: "#contact", label: "Contact" },
];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Folio({
  posts,
  startAt,
}: {
  posts: FolioPost[];
  startAt?: string;
}) {
  useEffect(() => {
    if (!startAt) return;
    document.getElementById(startAt)?.scrollIntoView();
  }, [startAt]);

  return (
    <LoadCurtain>
      <FolioCursor />
      <div className="folio">
        <Bar />
        <Hero />
        <Marquee />
        <About />
        <TechStack />
        <Work />
        <Experience />
        <Expertise />
        <Notes posts={posts} />
        <Contact />
      </div>
    </LoadCurtain>
  );
}

export function FolioArticle({
  title,
  date,
  html,
}: {
  title: string;
  date: string;
  html: string;
}) {
  return (
    <div className="folio">
      <Bar compact />
      <article className="folio-article">
        <a className="folio-back" href="/#notes">
          Notes
        </a>
        <p className="folio-kicker">{date}</p>
        <h1>{title}</h1>
        <div className="folio-prose" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </div>
  );
}

function Bar({ compact }: { compact?: boolean }) {
  return (
    <header className="folio-bar">
      <a className="folio-mark" href="/">
        {DATA.name}
      </a>
      {!compact ? (
        <nav className="folio-nav" aria-label="Sections">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      ) : (
        <nav className="folio-nav" aria-label="Sections">
          <a href="/">Home</a>
        </nav>
      )}
      <Magnetic>
        <a
          className="folio-ext folio-cta-chip"
          href={`mailto:${DATA.contact.email}`}
        >
          Contact
        </a>
      </Magnetic>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 36 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, ease, delay },
        };

  const stackPreview = DATA.skills.slice(0, 6);

  return (
    <section className="folio-hero" id="top">
      <motion.p className="folio-spine" {...rise(0.05)}>
        {DATA.name} · {DATA.role} · {DATA.location}
      </motion.p>
      <div className="folio-hero-shell">
        <div className="folio-hero-copy">
          <motion.h1 className="folio-display" {...rise(0.1)}>
            <span className="folio-display-line">{DATA.headline}</span>
            <span className="folio-display-accent">{DATA.headlineAccent}</span>
          </motion.h1>
          <motion.p className="folio-lead" {...rise(0.22)}>
            {DATA.tagline}
          </motion.p>
          <motion.ul className="folio-hero-stack" {...rise(0.32)}>
            {stackPreview.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </motion.ul>
          <motion.div className="folio-hero-actions" {...rise(0.42)}>
            <Magnetic>
              <a className="folio-btn folio-btn-primary" href="#work">
                View selected work
              </a>
            </Magnetic>
            <Magnetic strength={0.28}>
              <a
                className="folio-btn folio-btn-ghost"
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <ArrowUpRight className="folio-btn-icon" aria-hidden />
              </a>
            </Magnetic>
          </motion.div>
        </div>
        <motion.div
          className="folio-hero-visual"
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.12 }}
        >
          <HeroSignal />
          <div className="folio-portrait">
            <img src={DATA.avatarUrl} alt={`Portrait of ${DATA.name}`} />
          </div>
        </motion.div>
      </div>
      <motion.a
        className="folio-scroll"
        href="#about"
        {...rise(0.55)}
      >
        Scroll
      </motion.a>
    </section>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.75, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({
  title,
  index,
}: {
  title: string;
  index?: string;
}) {
  return (
    <p className="folio-section-label">
      <span>{title}</span>
      {index ? <span>{index}</span> : null}
    </p>
  );
}

function Marquee() {
  const line = [...DATA.skills, ...DATA.skills];
  return (
    <div className="folio-marquee" aria-hidden>
      <div className="folio-marquee-track">
        {line.map((skill, i) => (
          <span key={`${skill}-${i}`}>
            {skill}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="folio-about" id="about">
      <SectionLabel title="About" index="01" />
      <Reveal>
        <div className="folio-about-grid">
          <h2 className="folio-about-title">
            Engineering mindset, product restraint.
          </h2>
          <div className="folio-about-body">
            <p className="folio-about-lead">{DATA.about.lead}</p>
            <p>{DATA.about.body}</p>
            <ul className="folio-about-list">
              {DATA.about.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function TechStack() {
  return (
    <section className="folio-stack-section" id="stack">
      <SectionLabel title="Tech stack" index="02" />
      <div className="folio-stack-grid">
        {DATA.skillGroups.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.05} className="folio-stack-cell">
            <p className="folio-stack-label">{group.label}</p>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="folio-work" id="work">
      <SectionLabel title="Selected projects" index={pad(DATA.projects.length)} />
      {DATA.projects.map((project, i) => {
        const live = Boolean(project.href && project.href !== "#");
        const body = (
          <>
            <div
              className={cn(
                "folio-shot",
                project.imageFit === "contain" && "is-contain",
                "imageFrame" in project &&
                  project.imageFrame === "mark" &&
                  "is-mark"
              )}
            >
              <img src={encodeURI(project.image)} alt="" />
            </div>
            <div className="folio-case-copy">
              <span className="folio-num">{pad(i + 1)}</span>
              <div>
                <h3>{project.title}</h3>
                <p className="folio-blurb">{project.description}</p>
                <dl className="folio-case-facts">
                  <div>
                    <dt>Problem</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt>Built</dt>
                    <dd>{project.built}</dd>
                  </div>
                  <div>
                    <dt>Architecture</dt>
                    <dd>{project.architecture}</dd>
                  </div>
                  <div>
                    <dt>Impact</dt>
                    <dd>{project.impact}</dd>
                  </div>
                </dl>
                <p className="folio-stack">{project.technologies.join("  ·  ")}</p>
                {live ? (
                  <span className="folio-visit">
                    Visit live
                    <ArrowUpRight className="folio-visit-icon" aria-hidden />
                  </span>
                ) : null}
              </div>
            </div>
          </>
        );
        return (
          <Reveal key={project.title} delay={(i % 2) * 0.06}>
            <article className={cn("folio-case", i % 2 === 1 && "is-night")}>
              {live ? (
                <a href={project.href} target="_blank" rel="noreferrer">
                  {body}
                </a>
              ) : (
                <div className="folio-case-static">{body}</div>
              )}
            </article>
          </Reveal>
        );
      })}
    </section>
  );
}

function Experience() {
  return (
    <section className="folio-block" id="experience">
      <SectionLabel title="Experience" index="03" />
      <p className="folio-section-note">
        Roles, in order. The places I have shipped from.
      </p>
      {DATA.work.map((job, i) => (
        <Reveal key={job.company} delay={i * 0.05}>
          <article className="folio-role">
            <time>
              {job.start} — {job.end}
            </time>
            <div>
              <h3>
                {job.href && job.href !== "#" ? (
                  <a href={job.href} target="_blank" rel="noreferrer">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <p>
                {job.title}. {job.description}
              </p>
            </div>
            <span className="folio-place">{job.location.split(",")[0]}</span>
          </article>
        </Reveal>
      ))}

      <h2 className="folio-subhead">Education</h2>
      {DATA.education.map((item) => (
        <div className="folio-edu" key={`${item.school}-${item.degree}`}>
          <span>
            <strong>{item.degree}</strong>
            <span>{item.school}</span>
          </span>
          <em>
            {item.start} — {item.end}
          </em>
        </div>
      ))}
    </section>
  );
}

function Expertise() {
  return (
    <section className="folio-expertise" id="expertise">
      <SectionLabel title="Engineering expertise" index="04" />
      <div className="folio-expertise-grid">
        {DATA.expertise.map((block, i) => (
          <Reveal key={block.title} delay={i * 0.06} className="folio-expertise-card">
            <p className="folio-expertise-kicker">{block.title}</p>
            <h3>{block.summary}</h3>
            <ul>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Notes({ posts }: { posts: FolioPost[] }) {
  return (
    <section className="folio-block" id="notes">
      <SectionLabel title="Notes" index={pad(posts.length)} />
      {posts.map((post, i) => (
        <Reveal key={post.slug} delay={i * 0.04}>
          <article className="folio-note">
            <time dateTime={post.date}>{post.date}</time>
            <div>
              <h3>
                <a href={`/blog/${post.slug}`}>{post.title}</a>
              </h3>
              {post.summary ? <p>{post.summary}</p> : null}
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  );
}

function Contact() {
  const social = Object.values(DATA.contact.social).filter((s) => s.navbar);

  return (
    <section className="folio-contact" id="contact">
      <Reveal>
        <div className="folio-contact-inner">
          <p className="folio-section-label is-invert">
            <span>Contact</span>
            <span>05</span>
          </p>
          <h2 className="folio-contact-title">
            Let&apos;s build something that lasts.
          </h2>
          <p className="folio-contact-lead">
            Open to full-time roles, contract work, and ambitious product
            collaborations.
          </p>
          <div className="folio-contact-actions">
            <Magnetic>
              <a
                className="folio-btn folio-btn-invert"
                href={`mailto:${DATA.contact.email}`}
              >
                {DATA.contact.email}
              </a>
            </Magnetic>
            <a
              className="folio-contact-resume"
              href={RESUME_FILE.href}
              target="_blank"
              rel="noreferrer"
            >
              Download resume
            </a>
          </div>
          <ul className="folio-contact-social">
            {social.map((link) => (
              <li key={link.name}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.name}
                  <ArrowUpRight className="folio-btn-icon" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <footer className="folio-foot-inline">
            <small>
              {DATA.name} · {DATA.location}
            </small>
          </footer>
        </div>
      </Reveal>
    </section>
  );
}