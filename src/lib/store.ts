import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Experience = {
  id: string;
  role: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  bullets: string[];
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  field?: string;
  start: string;
  end: string;
  details?: string;
};

export type Project = {
  id: string;
  name: string;
  link?: string;
  description: string;
  tech?: string;
};

export type CV = {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  targetRole: string;
  photo?: string; // data URL
};

export const emptyCV: CV = {
  fullName: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  linkedin: "",
  summary: "",
  skills: [],
  experience: [],
  education: [],
  projects: [],
  targetRole: "",
  photo: "",
};

type Store = {
  cv: CV;
  user: { name: string; email: string } | null;
  setCV: (patch: Partial<CV>) => void;
  reset: () => void;
  setUser: (u: Store["user"]) => void;
  loadSample: () => void;
};

const sample: CV = {
  fullName: "Mustafa Mohamed",
  title: "Frontend Engineer",
  email: "mustafa.mohamed@example.com",
  phone: "01100280773",
  location: "Cairo, Egypt",
  website: "Mustafamohamed.dev",
  linkedin: "linkedin.com/in/mustafa-mohamed",
  summary:
    "Frontend engineer with 4+ years building accessible, performant web apps in React and TypeScript. Shipped products used by 200k+ users and led a design system migration that cut UI bug reports by 38%.",
  skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL", "Jest", "Figma"],
  experience: [
    {
      id: "e1",
      role: "Senior Frontend Engineer",
      company: "Northwind Labs",
      location: "Remote",
      start: "2023",
      end: "Present",
      bullets: [
        "Led migration of legacy app to React 18 + TypeScript, cutting bundle size by 42%.",
        "Built reusable component library used by 6 product teams.",
        "Mentored 3 junior engineers; ran weekly code review sessions.",
      ],
    },
    {
      id: "e2",
      role: "Frontend Engineer",
      company: "Pixelforge",
      location: "Berlin",
      start: "2021",
      end: "2023",
      bullets: [
        "Implemented checkout flow that lifted conversion by 11%.",
        "Owned accessibility initiative reaching WCAG 2.1 AA compliance.",
      ],
    },
  ],
  education: [
    {
      id: "ed1",
      school: "TU Berlin",
      degree: "BSc",
      field: "Computer Science",
      start: "2017",
      end: "2021",
      details: "GPA 3.8 / 4.0 — Thesis on real-time collaborative editing.",
    },
  ],
  projects: [
    {
      id: "p1",
      name: "OpenResume",
      link: "github.com/mustafa/openresume",
      description: "Open-source ATS-friendly resume builder with 1.2k GitHub stars.",
      tech: "React, Vite, Tailwind",
    },
  ],
  targetRole: "Senior Frontend Engineer",
};

export const useCVStore = create<Store>()(
  persist(
    (set) => ({
      cv: emptyCV,
      user: null,
      setCV: (patch) => set((s) => ({ cv: { ...s.cv, ...patch } })),
      reset: () => set({ cv: emptyCV }),
      setUser: (user) => set({ user }),
      loadSample: () => set({ cv: sample }),
    }),
    { name: "cv-builder-store" }
  )
);
