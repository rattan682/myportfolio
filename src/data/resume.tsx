import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Rattan",
  initials: "",
  location: "Mohali",
  role: "Software engineer",
  headline: "I craft production web products",
  headlineAccent: "for real businesses.",
  tagline:
    "Full-stack engineer shipping commerce, education, and operations software with clarity, performance, and long-term maintainability.",
  about: {
    lead:
      "I work where design meets systems — turning ambiguous product needs into interfaces people trust and backends that stay reliable under load.",
    body:
      "From furniture storefronts in Canada to exam-prep platforms in India, I have shipped across domains while keeping the same engineering bar: measured performance, accessible UI, and code a team can extend without guessing.",
    approach: [
      "Start from the user journey, then model the data and APIs.",
      "Prefer boring, proven infrastructure until scale demands otherwise.",
      "Instrument early — logs, metrics, and deploy pipelines you can debug at 2 a.m.",
    ],
  },
  expertise: [
    {
      title: "Frontend",
      summary:
        "Interface architecture, motion, and design systems that stay fast on real devices.",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
    {
      title: "Backend",
      summary:
        "REST and server logic with validation, auth boundaries, and predictable error handling.",
      items: ["Node.js", "Express", "Python", "Firebase"],
    },
    {
      title: "Data",
      summary:
        "Schema design and queries that match how the product actually reads and writes data.",
      items: ["PostgreSQL", "MongoDB", "Redis patterns"],
    },
    {
      title: "Cloud & Ops",
      summary:
        "Deploy pipelines, containers, and observability so releases feel routine.",
      items: ["AWS", "Docker", "Vercel", "Prometheus", "Grafana"],
    },
  ],
  description:
    "Full Stack Developer || MERN Stack || Skilled in building responsive web apps using React, Node.js, and MongoDB || Experienced with Tailwind CSS, Firebase, and Vercel",

  avatarUrl: "/profile-pic.png",
  techDepth: [
    {
      lane: "01",
      title: "Languages",
      items: ["JavaScript", "TypeScript"],
    },
    {
      lane: "02",
      title: "Application layer",
      items: ["React", "Node.js", "Express"],
    },
    {
      lane: "03",
      title: "Data & realtime",
      items: ["MongoDB", "PostgreSQL", "Redis", "Socket.IO"],
    },
    {
      lane: "04",
      title: "Cloud",
      items: ["AWS", "EC2", "S3", "CloudFront"],
    },
    {
      lane: "05",
      title: "Systems",
      items: ["Docker", "CI/CD", "System architecture", "Backend engineering"],
    },
  ],
  skillGroups: [
    { label: "UI", items: ["React", "Next.js", "Tailwind Css", "TypeScript"] },
    { label: "Runtime", items: ["Node.js", "Python", "Express js"] },
    { label: "Data", items: ["Mongo DB", "PostgreSQL", "Firebase"] },
    { label: "Platform", items: ["AWS", "Docker", "Vercel", "DevOps"] },
    { label: "Insight", items: ["Prometheus", "Grafana", "Bootstrap"] },
  ],
  skills: [
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Tailwind Css",
    "Mongo DB",
    "Express js",
    "Bootstrap",
    "AWS",
    "Docker",
    "Prometheus",
    "Grafana",
    "DevOps",
    "PostgreSQL",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
   
  ],
  contact: {
    email: "rattandehar@gmail.com",
    tel: "9914370682",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/rattan682",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rattandeep-singh-527aa2195/",
        icon: Icons.linkedin,

        navbar: true,
      },

      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Psquare",
      href: "#",
      badges: [],
      location: "Mohali, Punjab",
      title: "Web Developer",
      logoUrl: "/psquare-logo.png",
      start: "Jan 2025",
      end: "Present",
      description:
        "Building responsive web applications and software solutions using modern technologies.",
    },
    {
      company: "Prismaple",
      href: "https://prismaple-official.vercel.app/",
      badges: [],
      location: "8A Mohali, Punjab",
      title: "Web Developer",
      logoUrl: "/1718211713366.jpg",
      start: "2024",
      end: "Jan 2025",
      description:
        "Built web applications using a wide range of technologies including Next.js, MongoDB, and Tailwind CSS.",
    },
    {
      company: "Omninos solutions",
      href: "https://www.omninos.in/",
      badges: [],
      location: "Omninos Technologies, TDI South x2, SCO 460, Sector 117, Sahibzada Ajit Singh Nagar, Punjab 160055",
      title: "MERN intern",
      logoUrl: "/image.png",
      start: "11 jan 2024",
      end: "july 2024",
      description:
        "Learned MERN Stack, Worked on live projects ",
    }
  ],
  education: [
    {
      school: "Baba Banda Singh Bhadur Engineering College",
      href: "https://bbsbec.edu.in/",
      degree: "Btech.(Computer Science and Engineering)",
      logoUrl: "#",
      start: "2020",
      end: "2024",
    },
    {
      school: "Shaheedgarh Khalsa Public Sen. Sec. School",
      href: "#",
      degree: "12th",
      logoUrl: "#",
      start: "2019",
      end: "2020",
    },
    {
      school: "Shaheedgarh Khalsa Public Sen. Sec. School",
      href: "#",
      degree: "10th",
      logoUrl: "#",
      start: "2017",
      end: "2018",
    },
  ],
  projects: [
    {
      title: "HighPoint Furniture",
      href: "https://highpointfurniture.ca",
      dates: "",
      active: true,
      description:
        "Modern furniture and mattresses e-commerce site for a Mississauga showroom — curated collections with a clean, minimalist shopping experience.",
      problem:
        "A brick-and-mortar showroom needed a digital catalog that felt premium without sacrificing load speed on mobile.",
      built:
        "A Next.js storefront with editorial product layouts, optimized imagery, and a browsing flow tuned for discovery.",
      architecture:
        "Static-first pages with selective client interactivity; asset pipeline tuned for large lifestyle photography.",
      impact:
        "Gives customers a showroom-quality browse experience before they visit or buy online.",
      technologies: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "TypeScript",
      ],
      links: [
        {
          type: "Website",
          href: "https://highpointfurniture.ca",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/highpointfurniture-banner.jpg",
      imageFit: "contain",
      video: "",
    },
    {
      title: "All Bros Clipping",
      href: "https://allbrosclipping.com",
      dates: "",
      active: true,
      description:
        "Short-form video clipping agency site — turning unused footage into hundreds of clips that scale creators across every major platform.",
      problem:
        "The agency needed a site that communicated speed and scale to creators evaluating clipping services.",
      built:
        "Marketing site with bold typographic hierarchy, service breakdowns, and clear conversion paths.",
      architecture:
        "Component-driven Next.js layout with performance budget for media-heavy sections.",
      impact:
        "Positions the offer clearly for creators comparing clipping partners.",
      technologies: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "TypeScript",
      ],
      links: [
        {
          type: "Website",
          href: "https://allbrosclipping.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/allbrosclipping-banner.png",
      imageFit: "contain",
      video: "",
    },
    {
      title: "Massaed",
      href: "#",
      dates: "",
      active: true,
      description:
        "ERP platform for after-sales management — streamlining technician scheduling, client records, and membership plans in one unified dashboard.",
      problem:
        "Field teams managed clients, memberships, and schedules across disconnected tools.",
      built:
        "Unified ERP dashboard for technicians, clients, and subscription plans with role-aware views.",
      architecture:
        "Next.js client with Node/PostgreSQL backend; normalized entities for clients, jobs, and plans.",
      impact:
        "Replaces fragmented spreadsheets with one operational source of truth.",
      technologies: [
        "Next.js",
        "React",
        "Node.js",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      links: [],
      image: "/massaed-logo.png",
      imageFit: "contain",
      video: "",
    },
    {
      title: "Bindass Learning",
      href: "https://bindasslearning.in/download",
      dates: "",
      active: true,
      description:
        "Government exam preparation app for SSC, Banking, Railway, UPSC, and more — practice daily with curated content and crack competitive exams.",
      problem:
        "Students needed reliable daily practice across many exam categories on mobile.",
      built:
        "React Native app with content delivery, progress tracking, and download funnel.",
      architecture:
        "Mobile client on Firebase/Node with MongoDB for content and user state.",
      impact:
        "Serves a broad exam-prep audience with a single install and daily habit loop.",
      technologies: [
        "React Native",
        "Node.js",
        "MongoDB",
        "Firebase",
      ],
      links: [
        {
          type: "Download",
          href: "https://bindasslearning.in/download",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/bindass-learning-logo.png",
      imageFit: "contain",
      imageFrame: "mark",
      video: "",
    },
    {
      title: "Mainland Furniture",
      href: "https://www.mainlandfurniture.com/", // Replace with your actual link
      dates: "",
      active: true,
      description:"Discover your perfect space with our wide range of stylish ✨and unique furniture. Transforming homes one piece at a time 🛋️.",
      problem:
        "Retail inventory needed a browsable catalog with strong visual merchandising.",
      built:
        "E-commerce experience with collection pages and MUI-enhanced product detail.",
      architecture:
        "Next.js with MongoDB-backed catalog and Tailwind + MUI hybrid styling.",
      impact:
        "Supports online discovery for a regional furniture retailer.",
      technologies: [
        "Next.js",
        "Mongodb",
        "Tailwind css",
        "Mui",
      ],
      links: [
        {
          type: "website",
          href: "https://www.mainlandfurniture.com/", // Replace with your actual link
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/Screenshot 2024-12-17 114946.png",
      imageFit: "contain",
      video: "",
    },
   
    {
      title: "Prismaple",
      href: "https://prismaple-official.vercel.app/",
      dates: "2024 - 2025",
      active: true,
      description:
        "IT services company website offering website development, software solutions, mobile app development, and UI/UX design — built to help businesses thrive in the digital era.",
      problem:
        "A services studio needed a credible site that sells capability, not just aesthetics.",
      built:
        "Marketing site with service pillars, case-style sections, and clear contact paths.",
      architecture:
        "Next.js marketing stack deployed on Vercel with content-friendly section primitives.",
      impact:
        "Anchors inbound interest for development and design engagements.",
      technologies: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "TypeScript",
      ],
      links: [
        {
          type: "Website",
          href: "https://prismaple-official.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/1718211713366.jpg",
      imageFit: "contain",
      imageFrame: "mark",
      video: "",
    },
  ]
  
} as const;
