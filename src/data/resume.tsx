import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Rattan",
  initials: "",
  location: "Mohali",
  // locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Full Stack Developer || MERN Stack || Skilled in building responsive web apps using React, Node.js, and MongoDB || Experienced with Tailwind CSS, Firebase, and Vercel",

  avatarUrl: "/profile-pic.png",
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
      imageFit: "cover",
      video: "",
    },
    {
      title: "All Bros Clipping",
      href: "https://allbrosclipping.com",
      dates: "",
      active: true,
      description:
        "Short-form video clipping agency site — turning unused footage into hundreds of clips that scale creators across every major platform.",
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
      imageFit: "cover",
      video: "",
    },
    {
      title: "Massaed",
      href: "#",
      dates: "",
      active: true,
      description:
        "ERP platform for after-sales management — streamlining technician scheduling, client records, and membership plans in one unified dashboard.",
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
      video: "",
    },
    {
      title: "Mainland Furniture",
      href: "https://www.mainlandfurniture.com/", // Replace with your actual link
      dates: "",
      active: true,
      description:"Discover your perfect space with our wide range of stylish ✨and unique furniture. Transforming homes one piece at a time 🛋️.",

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
      imageFit: "cover",
      video: "",
    },
   
    {
      title: "Prismaple",
      href: "https://prismaple-official.vercel.app/",
      dates: "2024 - 2025",
      active: true,
      description:
        "IT services company website offering website development, software solutions, mobile app development, and UI/UX design — built to help businesses thrive in the digital era.",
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
      video: "",
    },
  ]
  
} as const;
