export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: "completed" | "upcoming";
  featured?: boolean;
  image?: string;
  github?: string;
  liveDemo?: string;
};

export const projects: Project[] = [
  {
    slug: "tef-canada-simulator",
    title: "TEF Canada Simulator",
    category: "Full-Stack Development & AI",
    description:
      "An interactive French language examination preparation platform featuring timed listening simulations, performance analysis and a planned AI-powered learning assistant.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
      "AI Integration (Planned)",
    ],
    status: "upcoming",
    featured: true,
  },
  {
    slug: "chatmate",
    title: "ChatMate Web Application",
    category: "Front-End Development",
    description:
      "A WhatsApp-inspired messaging web application featuring interactive group conversations, dynamic message rendering and persistent data using browser local storage.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Local Storage",
    ],
    status: "completed",
    image: "/images/projects/chatmate.png",
    github: "https://github.com/Eshan0512/ChatMate",
    liveDemo: "https://mychatmate.netlify.app/",
  },
  {
    slug: "it-helpdesk",
    title: "IT Helpdesk Simulation",
    category: "IT Support & Service Management",
    description:
      "A simulated IT service desk environment demonstrating incident management, hardware and software troubleshooting, technical documentation and ticket resolution using Freshdesk.",
    technologies: [
      "Freshdesk",
      "ITSM",
      "Windows",
      "Virtual Machines",
      "Technical Troubleshooting",
    ],
    status: "completed",
    image: "/images/projects/helpdesk.png",
    github: "https://github.com/Eshan0512/freshdesk-it-service-desk-lab",
  },
];