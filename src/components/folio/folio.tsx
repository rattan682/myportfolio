"use client";

import {
  FolioCursor,
  LoadCurtain,
  Magnetic,
  PageEnter,
  ScrollProgress,
  useHydrated,
  useSectionSpy,
} from "@/components/folio/folio-interactions";
import { FolioMenu, MenuToggle } from "@/components/folio/folio-menu";
import { DATA } from "@/data/resume";
import { RESUME_FILE } from "@/data/spatial-media";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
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
  { href: "#about", label: "About", id: "about" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#expertise", label: "Expertise", id: "expertise" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#notes", label: "Notes", id: "notes" },
  { href: "#contact", label: "Contact", id: "contact" },
] as const;

const SECTION_IDS = NAV.map((item) => item.id);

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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!startAt) return;
    document.getElementById(startAt)?.scrollIntoView();
  }, [startAt]);

  return (
    <LoadCurtain>
      <FolioCursor />
      <ScrollProgress />
      <FolioMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={[...NAV]}
      />
      <div className="folio">
        <Bar menuOpen={menuOpen} onToggle={() => setMenuOpen((v) => !v)} />
        <Hero />
        <About />
        <Work />
        <Expertise />
        <Experience />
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
    <LoadCurtain>
      <FolioCursor />
      <ScrollProgress />
      <motion.div
        className="folio"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <Bar compact menuOpen={false} onToggle={() => undefined} />
        <PageEnter>
          <article className="folio-article">
            <a className="folio-back" href="/#notes">
              Notes
            </a>
            <p className="folio-kicker">{date}</p>
            <h1>{title}</h1>
            <div
              className="folio-prose"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </article>
        </PageEnter>
      </motion.div>
    </LoadCurtain>
  );
}

function Bar({
  compact,
  menuOpen,
  onToggle,
}: {
  compact?: boolean;
  menuOpen: boolean;
  onToggle: () => void;
}) {
  const active = useSectionSpy(compact ? [] : [...SECTION_IDS]);

  return (
    <header className="folio-bar">
      <a className="folio-mark" href="/">
        {DATA.name}
      </a>
      {!compact ? (
        <p className="folio-bar-index" aria-live="polite">
          {active
            ? pad(Math.max(0, NAV.findIndex((item) => item.id === active)) + 1)
            : "00"}
        </p>
      ) : null}
      <motion.div className="folio-bar-end">
        {!compact ? (
          <MenuToggle open={menuOpen} onToggle={onToggle} />
        ) : (
          <a className="folio-link-quiet" href="/">
            Home
          </a>
        )}
        <Magnetic>
          <a
            className="folio-link-quiet folio-link-mail"
            href={`mailto:${DATA.contact.email}`}
          >
            {compact ? "Contact" : "Email"}
          </a>
        </Magnetic>
      </motion.div>
    </header>
  );
}

function LineReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  if (reduce || !hydrated) {
    return <span className={cn(className)}>{children}</span>;
  }
  return (
    <span className={cn("folio-mask-line", className)}>
      <motion.span
        className="folio-mask-inner"
        initial={{ y: "108%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.95, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  return (
    <section className="folio-hero folio-panel" id="top">
      <div className="folio-hero-grid">
        <div className="folio-hero-type">
          <LineReveal className="folio-hero-eyebrow" delay={0.08}>
            Creative developer · {DATA.role}
          </LineReveal>
          <h1 className="folio-hero-title" aria-label={DATA.name}>
            <LineReveal className="folio-hero-name" delay={0.16}>
              {DATA.name}
            </LineReveal>
          </h1>
          <LineReveal className="folio-hero-headline" delay={0.28}>
            {DATA.headline} {DATA.headlineAccent}
          </LineReveal>
          <motion.p
            className="folio-hero-lead"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.42 }}
          >
            {DATA.tagline}
          </motion.p>
          <motion.ul
            className="folio-hero-tags"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            {DATA.skills.slice(0, 5).map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </motion.ul>
          <motion.div
            className="folio-hero-cta"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease, delay: 0.58 }}
          >
            <Magnetic>
              <a className="folio-btn" href="#work">
                Selected work
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a className="folio-btn folio-btn-ghost" href="#contact">
                Start a project
              </a>
            </Magnetic>
          </motion.div>
        </div>
        <motion.div
          className="folio-hero-visual"
          initial={reduce || !hydrated ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.1, ease, delay: 0.2 }}
        >
          <Image
            src={DATA.avatarUrl}
            alt={`Portrait of ${DATA.name}`}
            width={640}
            height={800}
            priority
            className="folio-hero-portrait"
            sizes="(max-width: 900px) 0px, 36vw"
          />
        </motion.div>
      </div>
      <a className="folio-scroll-ghost" href="#about">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
  y = 56,
  fade = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** When false, content stays visible while only translate animates in view. */
  fade?: boolean;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();
  if (reduce || !hydrated) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: fade ? 0 : 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.85, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  index,
  title,
  note,
}: {
  index: string;
  title: string;
  note?: string;
}) {
  return (
    <header className="folio-section-head">
      <p className="folio-section-index">{index}</p>
      <h2 className="folio-section-title">{title}</h2>
      {note ? <p className="folio-section-note">{note}</p> : null}
    </header>
  );
}

function About() {
  return (
    <section className="folio-about folio-panel" id="about">
      <SectionHead index="01" title="About" note={DATA.location} />
      <Reveal>
        <div className="folio-about-layout">
          <p className="folio-about-display">{DATA.about.lead}</p>
          <div className="folio-about-copy">
            <p>{DATA.about.body}</p>
            <ul>
              {DATA.about.approach.map((line, i) => (
                <li key={line}>
                  <span>{pad(i + 1)}</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Work() {
  return (
    <section className="folio-work folio-panel" id="work">
      <SectionHead
        index="02"
        title="Selected projects"
        note={`${DATA.projects.length} shipped products · editorial case studies`}
      />
      <ul className="folio-projects">
        {DATA.projects.map((project, i) => {
          const live = Boolean(project.href && project.href !== "#");
          const body = (
            <article
              className={cn(
                "folio-project-card",
                i % 2 === 1 && "is-alt",
                !live && "is-static"
              )}
            >
              <motion.div
                className="folio-project-visual"
                whileHover={live ? { scale: 1.015 } : undefined}
                transition={{ duration: 0.55, ease }}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  width={1400}
                  height={880}
                  className={cn(
                    "folio-project-img",
                    project.imageFit === "contain" && "is-contain",
                    "imageFrame" in project &&
                      project.imageFrame === "mark" &&
                      "is-mark"
                  )}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  priority={i < 2}
                />
              </motion.div>
              <div className="folio-project-copy">
                <p className="folio-project-num">{pad(i + 1)}</p>
                <h3>{project.title}</h3>
                <p className="folio-project-desc">{project.description}</p>
                <dl className="folio-project-meta">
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
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.technologies.join(" · ")}</dd>
                  </div>
                </dl>
                {live ? (
                  <span className="folio-project-cta">
                    View live project
                    <ArrowUpRight className="folio-btn-icon" aria-hidden />
                  </span>
                ) : (
                  <span className="folio-project-cta is-muted">Private build</span>
                )}
              </div>
            </article>
          );

          return (
            <li key={project.title} className="folio-project">
              <Reveal delay={i * 0.05} y={48} fade={false}>
                {live ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="folio-project-link"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="folio-project-link is-static">{body}</div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Expertise() {
  return (
    <section className="folio-expertise folio-panel" id="expertise">
      <SectionHead
        index="03"
        title="Technical depth"
        note="Engineering systems, not logo walls"
      />
      <div className="folio-tech-lanes">
        {DATA.techDepth.map((lane, i) => (
          <Reveal key={lane.lane} delay={i * 0.05} className="folio-tech-lane">
            <p className="folio-tech-lane-id">{lane.lane}</p>
            <h3>{lane.title}</h3>
            <ul>
              {lane.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="folio-experience folio-panel" id="experience">
      <SectionHead index="04" title="Experience" />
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
          </article>
        </Reveal>
      ))}
    </section>
  );
}

function Notes({ posts }: { posts: FolioPost[] }) {
  return (
    <section className="folio-notes folio-panel" id="notes">
      <SectionHead index="05" title="Notes" note="Writing on craft and shipping" />
      {posts.map((post, i) => (
        <Reveal key={post.slug} delay={i * 0.04}>
          <article className="folio-note">
            <time dateTime={post.date}>{post.date}</time>
            <motion.a
              href={`/blog/${post.slug}`}
              className="folio-note-link"
              whileHover={{ x: 8 }}
              transition={{ duration: 0.35, ease }}
            >
              <h3>{post.title}</h3>
              {post.summary ? <p>{post.summary}</p> : null}
            </motion.a>
          </article>
        </Reveal>
      ))}
    </section>
  );
}

function Contact() {
  const social = Object.values(DATA.contact.social).filter((s) => s.navbar);

  return (
    <section className="folio-contact folio-panel" id="contact">
      <Reveal>
        <SectionHead index="06" title="Contact" />
        <h3 className="folio-contact-mail">
          <Magnetic>
            <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a>
          </Magnetic>
        </h3>
        <p className="folio-contact-copy">
          Open to full-time roles, contract work, and ambitious product builds.
        </p>
        <div className="folio-contact-row">
          <a
            className="folio-link-quiet"
            href={RESUME_FILE.href}
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          {social.map((link) => (
            <a
              key={link.name}
              className="folio-link-quiet"
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.name}
            </a>
          ))}
        </div>
        <footer className="folio-foot">
          <small>
            © {new Date().getFullYear()} {DATA.name} · {DATA.location}
          </small>
        </footer>
      </Reveal>
    </section>
  );
}