"use client";

import { Icons } from "@/components/icons";
import { ContactForm } from "@/components/spatial/contact-form";
import { HomeView } from "@/components/spatial/home-view";
import { openSpatialMenu } from "@/components/spatial/micro";
import { SpatialNav, type SpatialView } from "@/components/spatial/navbar";
import { useSpatial } from "@/components/spatial/spatial-context";
import { SpatialWindow } from "@/components/spatial/spatial-window";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type TimelineEvent = {
  icon: "work" | "code" | "edu";
  text: string;
  time: string;
  group?: string;
};

type Item = {
  id: string;
  kind: "profile" | "job" | "project";
  name: string;
  subtitle: string;
  avatar: string;
  avatarFit?: "cover" | "contain";
  badges: { label: string; tone: "red" | "yellow" | "blue" }[];
  about: string;
  timeline: TimelineEvent[];
  links?: { label: string; href: string }[];
  skills?: readonly string[];
  contact?: boolean;
};

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function buildItems(): Item[] {
  const profile: Item = {
    id: "rattan",
    kind: "profile",
    name: DATA.name,
    subtitle: `Full Stack Developer · ${DATA.location}`,
    avatar: DATA.avatarUrl,
    badges: [
      { label: "FULL STACK", tone: "blue" },
      { label: "MERN", tone: "yellow" },
    ],
    about: `Based in ${DATA.location}. I build responsive web apps with React, Next.js, Node.js, and MongoDB — plus Tailwind, Firebase, and Vercel. Currently a web developer at ${DATA.work[0].company}.`,
    skills: DATA.skills,
    contact: true,
    timeline: [
      {
        icon: "work",
        text: `${DATA.work[0].title} at ${DATA.work[0].company}`,
        time: `${DATA.work[0].start} – ${DATA.work[0].end}`,
      },
      {
        icon: "work",
        text: `${DATA.work[1].title} at ${DATA.work[1].company}`,
        time: `${DATA.work[1].start} – ${DATA.work[1].end}`,
      },
      {
        icon: "work",
        text: `${DATA.work[2].title} at ${DATA.work[2].company}`,
        time: "Jan 2024 – Jul 2024",
      },
      {
        icon: "edu",
        text: DATA.education[0].degree,
        time: `${DATA.education[0].start} – ${DATA.education[0].end}`,
        group: "EDUCATION",
      },
      {
        icon: "edu",
        text: DATA.education[0].school,
        time: "BBSBEC",
      },
    ],
    links: [
      { label: "GitHub", href: DATA.contact.social.GitHub.url },
      { label: "LinkedIn", href: DATA.contact.social.LinkedIn.url },
    ],
  };

  const jobs: Item[] = DATA.work.map((job) => ({
    id: slug(job.company),
    kind: "job" as const,
    name: job.company,
    subtitle: `${job.title} · ${job.location.split(",")[0]}`,
    avatar: job.logoUrl,
    avatarFit: "contain" as const,
    badges: [
      {
        label: job.end === "Present" ? "NOW" : job.end.toUpperCase(),
        tone: job.end === "Present" ? ("yellow" as const) : ("blue" as const),
      },
    ],
    about: job.description,
    timeline: [
      {
        icon: "work",
        text: job.title,
        time: `${job.start} – ${job.end}`,
      },
      {
        icon: "work",
        text: job.location,
        time: job.end === "Present" ? "Current" : job.end,
      },
    ],
    links:
      job.href && job.href !== "#"
        ? [{ label: "Website", href: job.href }]
        : undefined,
  }));

  const projects: Item[] = DATA.projects.map((project) => {
    const live = Boolean(project.href && project.href !== "#");
    return {
      id: slug(project.title),
      kind: "project" as const,
      name: project.title,
      subtitle: project.technologies.slice(0, 3).join(" · "),
      avatar: project.image,
      avatarFit: project.imageFit,
      badges: live
        ? [{ label: "LIVE", tone: "yellow" as const }]
        : [{ label: "PRODUCT", tone: "blue" as const }],
      about: project.description,
      skills: project.technologies,
      links: live
        ? [
            { label: "Live Demo", href: project.href },
            { label: "GitHub", href: DATA.contact.social.GitHub.url },
          ]
        : [{ label: "GitHub", href: DATA.contact.social.GitHub.url }],
      timeline: [
        {
          icon: "code",
          text: live ? "Shipped a live production site" : "Internal product build",
          time: project.dates || (live ? "Live" : "Build"),
        },
        {
          icon: "code",
          text: project.technologies.join(", "),
          time: "Stack",
        },
      ],
    };
  });

  return [profile, ...jobs, ...projects];
}

const ITEMS = buildItems();

const ICON_STYLES: Record<TimelineEvent["icon"], string> = {
  work: "bg-[#d4a017]",
  code: "bg-[#7c5cbf]",
  edu: "bg-[#3b6fd4]",
};

function TimelineIcon({ type }: { type: TimelineEvent["icon"] }) {
  const cls = "size-3.5 text-white";
  const icon: Record<TimelineEvent["icon"], ReactNode> = {
    work: <Briefcase className={cls} />,
    code: <Layers className={cls} />,
    edu: <GraduationCap className={cls} />,
  };
  return (
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-[10px]",
        ICON_STYLES[type]
      )}
    >
      {icon[type]}
    </span>
  );
}

function Avatar({
  src,
  alt,
  size,
  fit = "cover",
}: {
  src: string;
  alt: string;
  size: number;
  fit?: "cover" | "contain";
}) {
  return (
    <span
      className="relative shrink-0 overflow-hidden rounded-full bg-black/30 ring-1 ring-white/15"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={cn(
          "h-full w-full",
          fit === "contain" ? "object-contain p-1.5" : "object-cover object-top"
        )}
      />
    </span>
  );
}

export function SpatialHome() {
  const { openWindow, focusItemId, consumeFocusItem } = useSpatial();
  const focusParam = useSearchParams().get("focus");
  const [view, setView] = useState<SpatialView>("work");
  const [selectedId, setSelectedId] = useState(ITEMS[0].id);
  const [tab, setTab] = useState<"timeline" | "about">("timeline");
  const [mobileDetail, setMobileDetail] = useState(false);
  const [sort, setSort] = useState<"default" | "name">("default");
  const [peek, setPeek] = useState<string | null>(null);

  useEffect(() => {
    if (!focusParam) return;
    setSelectedId(focusParam);
    setView("work");
    setTab("timeline");
    setMobileDetail(true);
  }, [focusParam]);

  useEffect(() => {
    if (!focusItemId) return;
    setSelectedId(focusItemId);
    setView("work");
    setTab("timeline");
    setMobileDetail(true);
    consumeFocusItem();
  }, [focusItemId, consumeFocusItem]);

  const selected =
    ITEMS.find((item) => item.id === selectedId) ?? ITEMS[0];

  const list = useMemo(() => {
    if (sort === "name") {
      return [...ITEMS].sort((a, b) => a.name.localeCompare(b.name));
    }
    return ITEMS;
  }, [sort]);

  const peekItem = ITEMS.find((item) => item.id === peek);

  const onNav = (id: SpatialView) => {
    if (id === "blog" || id === "search") return;
    setView(id);
    if (id === "work") setMobileDetail(false);
  };

  const pick = (id: string) => {
    setSelectedId(id);
    setTab("timeline");
    setMobileDetail(true);
  };

  if (view === "home") {
    return (
      <>
        <div className="fixed bottom-4 left-1/2 z-20 -translate-x-1/2 md:bottom-auto md:left-5 md:top-1/2 md:translate-x-0 md:-translate-y-1/2">
          <SpatialNav active="home" onSelect={onNav} />
        </div>
        <HomeView onOpenWork={() => setView("work")} />
      </>
    );
  }

  return (
    <SpatialWindow sidebar={<SpatialNav active={view} onSelect={onNav} />}>
      <div className="grid min-h-0 w-full flex-1 md:grid-cols-[minmax(240px,32%)_1fr]">
        <aside
          className={cn(
            "relative min-h-0 flex-col border-white/10 md:flex md:border-r",
            mobileDetail ? "hidden md:flex" : "flex"
          )}
        >
          <div className="flex items-center justify-between px-5 pb-3 pt-5">
            <h1 className="text-[22px] font-semibold tracking-tight text-white">
              Work
            </h1>
            <button
              type="button"
              className="rounded-full p-1.5 text-white/55 transition hover:bg-white/10 hover:text-white"
              aria-label="Sort"
              onClick={() => setSort((s) => (s === "default" ? "name" : "default"))}
            >
              <SlidersHorizontal className="size-4" />
            </button>
          </div>

          <ul className="list-fade min-h-0 flex-1 overflow-y-auto px-2 pb-4">
            {list.map((item, index) => {
              const prev = list[index - 1];
              const showGroup =
                item.kind !== "profile" && item.kind !== prev?.kind;
              const active = item.id === selected.id;
              return (
                <li key={item.id}>
                  {showGroup ? (
                    <p className="mb-1 mt-3 px-3 text-[11px] font-medium tracking-[0.16em] text-white/35">
                      {item.kind === "job" ? "EXPERIENCE" : "PROJECTS"}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => pick(item.id)}
                    onMouseEnter={(event) => {
                      const id = window.setTimeout(() => setPeek(item.id), 520);
                      event.currentTarget.dataset.peek = String(id);
                    }}
                    onMouseLeave={(event) => {
                      window.clearTimeout(Number(event.currentTarget.dataset.peek));
                      setPeek(null);
                    }}
                    onContextMenu={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      openSpatialMenu(event.clientX, event.clientY, [
                        { label: "Open", action: () => pick(item.id) },
                        ...(item.kind === "project" || item.kind === "profile"
                          ? [
                              {
                                label: "Open as window",
                                action: () =>
                                  openWindow({
                                    id:
                                      item.kind === "profile"
                                        ? "contact"
                                        : `project-${item.id}`,
                                    kind:
                                      item.kind === "profile"
                                        ? "contact"
                                        : "project",
                                    title:
                                      item.kind === "profile"
                                        ? "Mail"
                                        : item.name,
                                    image: item.avatar,
                                    imageFit: item.avatarFit,
                                    href: item.links?.find(
                                      (l) => l.label === "Live Demo"
                                    )?.href,
                                    body: item.about,
                                  }),
                              },
                            ]
                          : []),
                      ]);
                    }}
                    className={cn(
                      "spatial-look flex w-full items-center gap-3 rounded-[20px] px-3 py-2.5 text-left transition",
                      active ? "glass-recessed" : "hover:bg-white/[0.06]"
                    )}
                  >
                    <Avatar
                      src={item.avatar}
                      alt={item.name}
                      size={42}
                      fit={item.avatarFit}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-medium text-white">
                        {item.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[11px] text-white/45">
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {peekItem ? (
            <div className="pointer-events-none absolute bottom-4 left-[34%] z-20 hidden w-56 md:block">
              <div className="glass-window rounded-[20px] p-3">
                <p className="text-sm text-white">{peekItem.name}</p>
                <p className="mt-1 text-[11px] text-white/50">{peekItem.subtitle}</p>
                <p className="mt-2 line-clamp-3 text-[12px] text-white/60">
                  {peekItem.about}
                </p>
              </div>
            </div>
          ) : null}
        </aside>

        <section
          className={cn(
            "min-h-0 flex-col overflow-y-auto",
            mobileDetail ? "flex" : "hidden md:flex"
          )}
        >
          <div className="flex items-center gap-2 px-4 pb-2 pt-4 md:px-6">
            <button
              type="button"
              onClick={() => {
                if (mobileDetail) setMobileDetail(false);
                else setView("home");
              }}
              className="rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white"
              aria-label="Back"
            >
              <ArrowLeft className="size-5" />
            </button>
            <p className="text-[15px] font-medium text-white/80">Work</p>
          </div>

          <div className="flex flex-col items-center px-6 pb-5 pt-2">
            <Avatar
              src={selected.avatar}
              alt={selected.name}
              size={118}
              fit={selected.avatarFit}
            />
            <h2 className="mt-4 text-[28px] font-semibold tracking-tight text-white">
              {selected.name}
            </h2>
            <p className="mt-1 text-center text-[12px] tracking-wide text-white/45">
              {selected.subtitle}
            </p>
            <div className="mt-3 flex items-center gap-2">
              {selected.badges.map((badge) => (
                <span
                  key={badge.label}
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wider",
                    badge.tone === "yellow" && "bg-[#e6b325] text-black",
                    badge.tone === "red" && "bg-[#d4543a] text-white",
                    badge.tone === "blue" && "bg-[#4d7cc8] text-white"
                  )}
                >
                  {badge.label}
                </span>
              ))}
            </div>

            <div className="mt-5 flex rounded-full bg-black/25 p-1">
              {(["timeline", "about"] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={cn(
                    "rounded-full px-5 py-1.5 text-sm capitalize transition",
                    tab === id
                      ? "glass-recessed text-white"
                      : "text-white/50 hover:text-white/80"
                  )}
                >
                  {id === "timeline" ? "Timeline" : "About"}
                </button>
              ))}
            </div>
          </div>

          <div className="px-5 pb-8 md:px-8">
            {tab === "timeline" ? (
              <ol className="space-y-1">
                {selected.timeline.map((event, i) => (
                  <li key={`${event.text}-${i}`}>
                    {event.group ? (
                      <p className="mb-2 mt-4 text-[11px] font-medium tracking-[0.16em] text-white/35">
                        {event.group}
                      </p>
                    ) : null}
                    <div className="flex items-center gap-3 rounded-[16px] px-1 py-2">
                      <TimelineIcon type={event.icon} />
                      <p className="min-w-0 flex-1 text-[14px] text-white/90">
                        {event.text}
                      </p>
                      <span className="max-w-[42%] shrink-0 text-right text-[12px] text-white/40">
                        {event.time}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="mx-auto max-w-md">
                <p className="text-[15px] leading-relaxed text-white/70">
                  {selected.about}
                </p>
                {selected.skills ? (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {selected.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/70 ring-1 ring-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.links?.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-medium text-neutral-950"
                    >
                      {link.label}
                      <ArrowUpRight className="size-3" />
                    </Link>
                  ))}
                  {selected.kind === "project" ? (
                    <button
                      type="button"
                      onClick={() =>
                        openWindow({
                          id: `project-${selected.id}`,
                          kind: "project",
                          title: selected.name,
                          image: selected.avatar,
                          imageFit: selected.avatarFit,
                          href: selected.links?.find((l) => l.label === "Live Demo")
                            ?.href,
                          body: selected.about,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-white/80"
                    >
                      Open as window
                    </button>
                  ) : null}
                  {selected.kind === "profile" ? (
                    <button
                      type="button"
                      onClick={() =>
                        openWindow({
                          id: "contact",
                          kind: "contact",
                          title: "Mail",
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-white/80"
                    >
                      Open as window
                    </button>
                  ) : null}
                </div>
                {selected.contact ? (
                  <div className="mt-8">
                    <p className="text-sm text-white/50">
                      Email {DATA.contact.email}
                    </p>
                    <ContactForm />
                    <div className="mt-4 flex items-center gap-4 text-white/50">
                      <Link
                        href={DATA.contact.social.GitHub.url}
                        aria-label="GitHub"
                        className="hover:text-white"
                      >
                        <Icons.github className="size-4" />
                      </Link>
                      <Link
                        href={DATA.contact.social.LinkedIn.url}
                        aria-label="LinkedIn"
                        className="hover:text-white"
                      >
                        <Icons.linkedin className="size-4" />
                      </Link>
                      <a
                        href={`mailto:${DATA.contact.email}`}
                        aria-label="Email"
                        className="hover:text-white"
                      >
                        <Icons.email className="size-4" />
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </section>
      </div>
    </SpatialWindow>
  );
}
