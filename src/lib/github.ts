import { cacheLife } from "next/cache";
import type { Project } from "@/data/profile";

type GitHubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
};

/**
 * Loads the user's public, non-fork repositories, most recently updated first.
 * Returns an empty list if GitHub can't be reached or rate-limits the request,
 * so the page still builds and falls back to the featured projects.
 */
export async function getGitHubProjects(
  user: string,
  limit = 6,
): Promise<Project[]> {
  "use cache";
  // Refresh the list at most about once an hour.
  cacheLife("hours");

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=100&sort=pushed`,
      {
        headers: { Accept: "application/vnd.github+json" },
      },
    );
    if (!res.ok) return [];
    const repos = (await res.json()) as GitHubRepo[];
    if (!Array.isArray(repos)) return [];

    return repos
      .filter(
        (r) =>
          !r.fork &&
          !r.archived &&
          r.name.toLowerCase() !== user.toLowerCase(), // skip the profile README repo
      )
      .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
      .slice(0, limit)
      .map((r) => ({
        name: r.name,
        description: r.description ?? "",
        href: r.homepage || r.html_url,
        tags: [r.language, ...(r.topics ?? [])]
          .filter((t): t is string => Boolean(t))
          .slice(0, 4),
      }));
  } catch {
    return [];
  }
}
