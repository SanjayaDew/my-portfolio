import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "liya-collective",
    title: "Liya Collective",
    category: "Web Development",
    type: "Personal Project",
    year: "2026",
    shortDescription: "A modern full-stack e-commerce platform built for a clothing brand.",
    description:
      "Designed and developed a full-stack e-commerce platform featuring a responsive storefront, shopping cart, checkout, PayHere payment integration and an administrative dashboard. The platform includes REST APIs, JWT authentication, MongoDB integration and Cloudinary image uploads.",
    thumbnail: "/images/projects/Project_01/Project_01_Image_01.png",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "PayHere",
    ],
    features: [
      "Responsive customer storefront",
      "Product browsing and product details",
      "Shopping cart and checkout",
      "PayHere payment integration",
      "Customer review system",
      "Administrative dashboard",
      "Product and order management",
      "JWT authentication and authorization",
      "Cloudinary image uploads",
    ],
    gallery: [
      // Customer Storefront – Project 01
      {
        type: "image",
        src: "/images/projects/Project_01/Project_01_Image_01.png",
        alt: "Liya Collective customer storefront",
      },
      {
        type: "video",
        src: "/images/projects/Project_01/Project_01_Video_01.mp4",
        alt: "Customer storefront demonstration",
      },

      // Admin Dashboard – Project 02
      {
        type: "image",
        src: "/images/projects/Project_02/Project_02_Image_01.png",
        alt: "Liya Collective admin dashboard",
      },

      {
        type: "image",
        src: "/images/projects/Project_02/Project_02_Image_03.png",
        alt: "Liya Collective admin management interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_02/Project_02_Image_04.png",
        alt: "Liya Collective admin dashboard interface",
      },
      {
        type: "video",
        src: "/images/projects/Project_02/Project_02_Video_01.mp4",
        alt: "Admin dashboard demonstration",
      },
    ],
    links: [
      {
        label: "Live Website",
        url: "https://liya-collective.xyz/",
      },
      {
        label: "GitHub",
        url: "https://github.com/SanjayaDew/liya-collective-ecommerce",
      },
    ],
    featured: true,
  },

  {
    id: "traveltrack",
    title: "TravelTrack",
    category: "Mobile Application Development",
    type: "Academic Group Project",
    year: "2026",
    shortDescription:
      "An outdoor travel safety application designed for group hiking, camping and travel activities.",
    description:
      "TravelTrack is a mobile application developed to improve safety and coordination during outdoor activities, particularly when travellers become separated or face communication challenges. The application incorporates GPS tracking, safe-radius monitoring, offline SOS alerts and group communication features.",
    thumbnail: "/images/projects/Project_03/Project_03_Image_03.jpg",
    technologies: [
      "React Native",
      "JavaScript",
      "Firebase Authentication",
      "Cloud Firestore",
      "Figma",
      "Git",
      "GitHub",
    ],
    features: [
      "Offline GPS location tracking",
      "50-metre safe-radius monitoring",
      "Offline SOS emergency alerts",
      "Offline group messaging",
      "Group creation and joining",
      "User authentication",
      "Peer-to-peer outdoor communication",
    ],
    contributions: [
      "Contributed to mobile application development.",
      "Managed GitHub repository activities.",
      "Coordinated code integration.",
      "Participated in testing on physical Android devices.",
    ],
    gallery: [
      {
        type: "image",
        src: "/images/projects/Project_03/Project_03_Image_01.jpg",
        alt: "TravelTrack mobile application",
      },
      {
        type: "video",
        src: "/images/projects/Project_03/Project_03_Video_01.mp4",
        alt: "TravelTrack application demonstration",
      },
      {
        type: "image",
        src: "/images/projects/Project_03/Project_03_Image_02.jpg",
        alt: "TravelTrack application interface",
      },
    ],
    links: [],
    featured: true,
  },

  {
    id: "busgo",
    title: "BUSGO",
    category: "UI/UX Design",
    type: "Personal Project",
    year: "2026",
    shortDescription:
      "A mobile bus seat reservation experience designed for intercity travel in Sri Lanka.",
    description:
      "Designed an interactive mobile application concept to simplify intercity bus reservations. The project explores the complete passenger journey, including route discovery, bus service comparison, seat selection, booking management and digital tickets.",
    thumbnail: "/images/projects/Project_04/Project_04_Image_01.png",
    technologies: ["Figma", "FigJam"],
    features: [
      "User research and UX design",
      "User journey and user flows",
      "Wireframing",
      "Visual identity and interface design",
      "Interactive prototyping",
      "Mobile application interface design",
      "Interactive seat selection",
    ],
    gallery: [
      {
        type: "image",
        src: "/images/projects/Project_04/Project_04_Image_01.png",
        alt: "BUSGO mobile application design",
      },
      {
        type: "image",
        src: "/images/projects/Project_04/Project_04_Image_02.png",
        alt: "BUSGO interface design",
      },
      {
        type: "image",
        src: "/images/projects/Project_04/Project_04_Image_03.png",
        alt: "BUSGO interface design",
      },
      {
        type: "image",
        src: "/images/projects/Project_04/Project_04_Image_04.png",
        alt: "BUSGO interface design",
      },
    ],
    links: [
      {
        label: "Behance Case Study",
        url: "https://www.behance.net/gallery/255630993/BUSGO-Smart-Bus-Seat-Reservation-App",
      },
      {
        label: "Figma Prototype",
        url: "https://www.figma.com/proto/p6EoxyzevkqVajhDq8jM8l/BusGo?node-id=1-4&t=CsovdnzAWWjm4rtC-1",
      },
    ],
    featured: true,
  },

  {
    id: "sadaliya-construction",
    title: "SadaLiya Construction",
    category: "Web Development",
    type: "Personal Project",
    year: "2026",
    shortDescription:
      "A responsive construction company website with a project gallery and integrated contact system.",
    description:
      "Designed and developed a responsive construction company website, transforming the initial UI/UX designs into a functional web application. Implemented five main pages, reusable React components, dynamic project galleries and a backend API. Integrated a contact form with validation, file attachments and email notifications.",
    thumbnail: "/images/projects/Project_05/Project_05_Image_01.jpeg",
    technologies: [
      "React.js",
      "Vite",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Node.js",
      "Express.js",
      "Multer",
      "Resend API",
      "Git",
      "GitHub",
    ],
    features: [
      "Home, About, Services, Projects and Contact pages",
      "Responsive layouts",
      "Reusable React components",
      "Dynamic project galleries",
      "Backend API integration",
      "Contact form validation",
      "File attachments",
      "Email notifications",
    ],
    gallery: [
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_01.jpeg",
        alt: "SadaLiya Construction website",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_02.jpeg",
        alt: "SadaLiya Construction website interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_03.jpeg",
        alt: "SadaLiya Construction website interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_04.png",
        alt: "SadaLiya Construction website interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_05.png",
        alt: "SadaLiya Construction website interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_06.png",
        alt: "SadaLiya Construction website interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_07.png",
        alt: "SadaLiya Construction website interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_08.png",
        alt: "SadaLiya Construction website interface",
      },
      {
        type: "image",
        src: "/images/projects/Project_05/Project_05_Image_09.png",
        alt: "SadaLiya Construction website interface",
      },
    ],
    links: [
      {
        label: "Live Website",
        url: "https://sadaliya-construction-frontend.vercel.app",
      },
    ],
    featured: true,
  },
];
