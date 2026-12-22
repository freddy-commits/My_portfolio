export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectScreenshot {
  caption: string;
  /** Set to a path in /public/images/... once available */
  imageSrc?: string;
}

export interface ProjectLink {
  label: string;
  url?: string;
  placeholder: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  clientType?: string;
  summary: string;
  highlights: string[];
  problem: string;
  myRole: string;
  solution: string;
  features: string[];
  stack: string[];
  challenges: string[];
  outcome?: string;
  screenshots: ProjectScreenshot[];
  liveLink?: ProjectLink;
  repoLink?: ProjectLink;
}

export interface ContactItem {
  label: string;
  value: string;
  href?: string;
  isPlaceholder: boolean;
}

export interface PortfolioData {
  brand: {
    name: string;
    monogram: string;
    location: string;
  };
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    pitch: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  about: {
    heading: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  skills: {
    heading: string;
    description: string;
    groups: SkillGroup[];
  };
  projects: {
    heading: string;
    description: string;
    items: ProjectCaseStudy[];
  };
  contact: {
    heading: string;
    description: string;
    items: ContactItem[];
    cv: {
      label: string;
      /** Set to "/Fred-CV.pdf" after placing the file in /public */
      href?: string;
      placeholder: string;
    };
  };
}

export const portfolioData: PortfolioData = {
  brand: {
    name: "Fred",
    monogram: "F.",
    location: "Eldoret, Kenya",
  },
  seo: {
    title: "Fred — Full-Stack Developer & Software Engineering Student",
    description:
      "Personal portfolio of Fred, a full-stack developer and senior-year software engineering student in Eldoret, Kenya.",
  },
  hero: {
    eyebrow: "Eldoret, Kenya",
    name: "Fred",
    role: "Full-Stack Developer & Software Engineering Student",
    pitch:
      "Building practical web and mobile applications—from senior capstone platforms to real-world business software.",
    primaryCta: { label: "View projects", href: "#projects" },
    secondaryCta: { label: "Contact me", href: "#contact" },
  },
  about: {
    heading: "About",
    paragraphs: [
      "I am a senior-year Software Engineering student at the University of Eastern Africa, Baraton, based in Eldoret, Kenya.",
      "I build full-stack web and mobile applications both independently and for clients, focusing on clear architecture, secure access control, and maintainable code.",
    ],
    facts: [
      {
        label: "University",
        value: "University of Eastern Africa, Baraton (Senior Year)",
      },
      {
        label: "Location",
        value: "Eldoret, Kenya",
      },
      {
        label: "Focus",
        value: "Independent & Client Full-Stack Development",
      },
    ],
  },
  skills: {
    heading: "Skills",
    description:
      "Core technologies I use to design, build, and ship applications.",
    groups: [
      {
        category: "Frontend & Mobile",
        items: ["Next.js", "React Native", "TypeScript", "Tailwind CSS"],
      },
      {
        category: "Backend & Data",
        items: ["Supabase", "Node.js"],
      },
      {
        category: "Web3 & Smart Contracts",
        items: ["Solidity / Hardhat"],
      },
    ],
  },
  projects: {
    heading: "Projects",
    description:
      "Selected work with dedicated case studies covering the problem, architecture, and technical challenges.",
    items: [
      {
        slug: "project-station",
        title: "Project Station",
        subtitle: "Online Senior Project Management System",
        category: "Senior Capstone",
        summary:
          "An online senior project management system featuring a two-tier approval hierarchy, automated email notifications, and hardened role-based access control.",
        highlights: [
          "Two-tier approval hierarchy (Admin → Instructor → Supervisor / Partner / Examiner)",
          "Automated email notifications via Resend",
          "Fixed a role self-escalation vulnerability with server-side role assignment and an admin approval workflow",
        ],
        problem:
          "[PLACEHOLDER: Describe the specific workflow bottlenecks or manual coordination issues in senior project management that Project Station was built to solve.]",
        myRole:
          "[PLACEHOLDER: Specify your exact responsibilities in this capstone project—e.g. architecture, database/RLS design, auth & approval workflows, UI.]",
        solution:
          "Built an online senior project management system on Next.js and Supabase with a structured two-tier approval hierarchy: Admin, then Instructor, then Supervisor/Partner/Examiner. Integrated Resend for email notifications and Supabase Storage and Realtime for project artifacts and live status updates.",
        features: [
          "Two-tier approval hierarchy (Admin → Instructor → Supervisor / Partner / Examiner)",
          "Email notifications powered by Resend",
          "Role-based access control enforced with Supabase Auth and PostgreSQL Row Level Security (RLS)",
          "Document storage and real-time updates using Supabase Storage and Realtime",
        ],
        stack: [
          "Next.js",
          "TypeScript",
          "Supabase (PostgreSQL, Auth, RLS, Storage, Realtime)",
          "Tailwind CSS",
          "Resend",
          "Vercel",
        ],
        challenges: [
          "Role Self-Escalation Vulnerability: Discovered and fixed a role self-escalation issue by moving role assignment strictly server-side and gating privileged role changes behind an explicit admin approval workflow.",
          "[PLACEHOLDER: Add any other key technical challenges and how you resolved them.]",
        ],
        outcome:
          "[PLACEHOLDER: Add verified capstone outcome, evaluation status, or deployment notes once finalized.]",
        screenshots: [
          {
            caption: "[PLACEHOLDER: Project Station — Dashboard & Approval Queue]",
          },
          {
            caption:
              "[PLACEHOLDER: Project Station — Role & Project Review Workflow]",
          },
        ],
        liveLink: {
          label: "Live Demo",
          placeholder: "[PLACEHOLDER: Live URL]",
        },
        repoLink: {
          label: "Source Code",
          placeholder: "[PLACEHOLDER: GitHub Repository URL]",
        },
      },
      {
        slug: "pos-inventory-system",
        title: "POS and Inventory Management System",
        subtitle: "Point of Sale & Stock Control Application",
        category: "Client Project",
        clientType:
          "[PLACEHOLDER: Client type, e.g. retail shop — no client name without permission]",
        summary:
          "[PLACEHOLDER: One-line summary of the POS and Inventory Management System built for the client.]",
        highlights: [
          "[PLACEHOLDER: Highlight 1 — e.g. Point-of-sale checkout & receipts]",
          "[PLACEHOLDER: Highlight 2 — e.g. Inventory & stock tracking]",
          "[PLACEHOLDER: Highlight 3 — e.g. Sales & stock reporting]",
        ],
        problem:
          "[PLACEHOLDER: What the client struggled with before this system—e.g. manual stock counts, untracked sales, or slow checkout.]",
        myRole:
          "[PLACEHOLDER: What you did—e.g. requirements gathering, UI/UX, backend, deployment, training.]",
        solution:
          "[PLACEHOLDER: How your POS and inventory system addressed the client's operational needs.]",
        features: [
          "[PLACEHOLDER: e.g. Sales checkout & receipt generation]",
          "[PLACEHOLDER: e.g. Stock level tracking & low-stock alerts]",
          "[PLACEHOLDER: e.g. Daily/monthly sales and inventory reports]",
        ],
        stack: [
          "[PLACEHOLDER: Technologies used, e.g. Next.js, TypeScript, Supabase, Tailwind CSS]",
        ],
        challenges: [
          "[PLACEHOLDER: Technical or business workflow challenge encountered and how you solved it.]",
        ],
        outcome:
          "[PLACEHOLDER: Only real, verified results from the client deployment.]",
        screenshots: [
          {
            caption: "[PLACEHOLDER: POS Checkout & Receipt View]",
          },
          {
            caption: "[PLACEHOLDER: Inventory & Stock Reports View]",
          },
        ],
      },
    ],
  },
  contact: {
    heading: "Contact",
    description:
      "Open to software engineering opportunities, freelance projects, and technical collaborations.",
    items: [
      {
        label: "Email",
        value: "[PLACEHOLDER: email@example.com]",
        isPlaceholder: true,
      },
      {
        label: "Phone / WhatsApp",
        value: "[PLACEHOLDER: +254 7XX XXX XXX]",
        isPlaceholder: true,
      },
      {
        label: "GitHub",
        value: "[PLACEHOLDER: github.com/username]",
        isPlaceholder: true,
      },
      {
        label: "LinkedIn",
        value: "[PLACEHOLDER: linkedin.com/in/username]",
        isPlaceholder: true,
      },
    ],
    cv: {
      label: "Download CV",
      placeholder: "[PLACEHOLDER: Add CV PDF to /public and set href]",
    },
  },
};
