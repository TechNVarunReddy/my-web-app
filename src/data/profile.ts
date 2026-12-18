// Everything personal on the site lives here. Edit these values to make the
// portfolio yours; the page layout reads from this file only.

export type Link = { label: string; href: string };

export type Project = {
  name: string;
  description: string;
  href: string;
  tags: string[];
};

export const profile = {
  // Shown in the header, the hero and the browser tab.
  name: "TechNVarunReddy",
  role: "Web Developer",
  // One or two sentences for the hero.
  tagline:
    "I build fast, accessible websites and web apps with modern JavaScript tooling.",
  // A short paragraph for the About section. Replace with your own story.
  about: [
    "I enjoy turning ideas into clean, responsive interfaces and the code behind them.",
    "Right now I'm focused on React, Next.js and TypeScript, and I'm always learning something new.",
  ],
  location: "",
  // Leave empty to hide the email button.
  email: "",
  githubUser: "TechNVarunReddy",
  links: [
    { label: "GitHub", href: "https://github.com/TechNVarunReddy" },
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/your-handle" },
  ] satisfies Link[],
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "HTML & CSS",
    "Git & GitHub",
  ],
  // Shown when GitHub repos can't be loaded, and always shown first if
  // `pinFeatured` is true. Add your best work here.
  pinFeatured: false,
  featured: [
    {
      name: "my-web-app",
      description:
        "This portfolio: a Next.js and Tailwind CSS site that lists my GitHub projects automatically.",
      href: "https://github.com/TechNVarunReddy/my-web-app",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
  ] satisfies Project[],
};
