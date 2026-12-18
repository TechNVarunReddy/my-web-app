import { cacheLife } from "next/cache";
import { profile, type Project } from "@/data/profile";
import { getGitHubProjects } from "@/lib/github";

const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

async function getProjects(): Promise<Project[]> {
  const featuredByName = new Map(
    profile.featured.map((p) => [p.name.toLowerCase(), p]),
  );
  // Use the description from profile.ts when a repo has none on GitHub.
  const fromGitHub = (await getGitHubProjects(profile.githubUser)).map((p) => {
    const featured = featuredByName.get(p.name.toLowerCase());
    return !p.description && featured
      ? { ...p, description: featured.description }
      : p;
  });
  if (fromGitHub.length === 0) return profile.featured;
  if (!profile.pinFeatured) return fromGitHub;
  const pinned = new Set(profile.featured.map((p) => p.name.toLowerCase()));
  return [
    ...profile.featured,
    ...fromGitHub.filter((p) => !pinned.has(p.name.toLowerCase())),
  ];
}

export default async function Home() {
  "use cache";
  // Rebuild the page (and its GitHub project list) at most about once an hour.
  cacheLife("hours");

  const projects = await getProjects();
  const initials = profile.name
    .replace(/[^A-Za-z]/g, "")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
            {profile.name}
          </a>
          <nav className="hidden gap-6 text-sm text-muted sm:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-foreground">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-4xl flex-1 px-6">
        {/* Hero */}
        <section className="flex flex-col gap-8 py-20 sm:py-28">
          <div
            aria-hidden
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-xl font-bold text-white dark:text-zinc-950"
          >
            {initials}
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-sm text-accent">Hi, I&apos;m</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              {profile.name}
            </h1>
            <p className="text-xl text-muted sm:text-2xl">{profile.role}</p>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              {profile.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-card"
            >
              Get in touch
            </a>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="About">
          <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed text-muted">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {profile.location && <p>Based in {profile.location}.</p>}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills">
          <ul className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects">
          <ul className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold group-hover:text-accent">
                      {project.name}
                    </h3>
                    <span aria-hidden className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted">
                    {project.description || "No description yet."}
                  </p>
                  {project.tags.length > 0 && (
                    <ul className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="font-mono text-xs text-accent">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`https://github.com/${profile.githubUser}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
          >
            All repositories on GitHub →
          </a>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Have a project in mind or just want to say hi? I&apos;d love to hear
            from you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                Email me
              </a>
            )}
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-card"
              >
                {link.label}
              </a>
            ))}
          </div>
        </Section>
      </main>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-4xl px-6 py-8 text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js and
          Tailwind CSS.
        </div>
      </footer>
    </>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border/60 py-16">
      <h2 className="mb-8 font-mono text-sm font-semibold uppercase tracking-widest text-accent">
        {title}
      </h2>
      {children}
    </section>
  );
}
