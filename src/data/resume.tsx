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
    // "Typescript",
    "Node.js",
    "Python",
    "Tailwind Css",
    "Mongo DB",
    "Express js",
    "Bootstrap"
    // "Go",
    // "Postgres",
    // "Docker",
    // "Kubernetes",
    // "Java",
    // "C++",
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
      company: "Prismaple",
      href: "#",
      badges: [],
      location: "8A Mohali, Punjab",
      title: "Web developer",
      logoUrl: "/1718211713366.jpg",
      start: "2024",
      end: "Persuing",
      description:
        "Building web applications using wide range of technologies",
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
      image: "/Screenshot 2024-12-17 114946.png", // Add image URL if available
      video: "", // Add video URL if available
    },
   
    {
      title: "Global tech solutions ",
      href: "https://www.globaltechmohali.com/", // Replace with your actual link
      dates: "1 Aug 2024 - 15 Aug 2024",
      active: true,
      description:"Global Tech Solutions, founded in 2012, is a leading provider of state-of-the-art printing equipment and services. GTS is associated with RICOH since 2012. Head office in Mohali. We specialize in offering a wide range of printing solutions, including multifunction devices (MFDs), production printers, post-printing products, and comprehensive after-sales services.",

      technologies: [
        "Next.js",
        "Mongodb",
        "Tailwind css",
        "Mui",
      ],
      links: [
        {
          type: "website",
          href: "https://www.globaltechmohali.com/", // Replace with your actual link
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/Screenshot 2024-10-10 161857.png", // Add image URL if available
      video: "", // Add video URL if available
    },
     {
      title: "E-Commerce Website",
      href: "https://e-commerce-smoky-eta-96.vercel.app/", // Replace with your actual link
      dates: "Jun 2024 - Jul 2024",
      active: true,
      description:
        "A full-fledged e-commerce platform built using the MERN stack, featuring product listings, payment integration via Stripe, sorting and filtering options, and an admin panel for managing products and orders.",
      technologies: [
        "Next.js",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "Stripe",
        "Git",
      ],
      links: [
        {
          type: "Website",
          href: "https://e-commerce-smoky-eta-96.vercel.app/", // Replace with your actual link
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/WhatsApp Image 2024-10-10 at 16.05.51_19a2853f.jpg", // Add image URL if available
      video: "", // Add video URL if available
    },
  ]
  
} as const;
