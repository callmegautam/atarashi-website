import verified from "@/content/verified.json";

const SEARCH_URL =
  "https://registry.npmjs.org/-/v1/search?text=keywords:atarashi-blueprint&size=250";
const PACKAGE_NAME = /^(@[a-z0-9-~][a-z0-9-._~]*\/)?atarashi-blueprint-[a-z0-9-]+$/;
const ONE_HOUR = 3600;

interface SearchResult {
  package: { name: string; version: string; description?: string; date: string };
  downloads?: { weekly?: number };
}

export interface CommunityBlueprint {
  name: string;
  version: string;
  description: string;
  publishedAt: string;
  weeklyDownloads: number;
  isVerified: boolean;
}

export async function getCommunityBlueprints(): Promise<CommunityBlueprint[] | null> {
  const verifiedVersions = verified as Record<string, string>;
  try {
    const response = await fetch(SEARCH_URL, { next: { revalidate: ONE_HOUR } });
    if (!response.ok) return null;
    const { objects } = (await response.json()) as { objects: SearchResult[] };

    return objects
      .filter((result) => PACKAGE_NAME.test(result.package.name))
      .map(({ package: found, downloads }) => ({
        name: found.name,
        version: found.version,
        description: found.description ?? "",
        publishedAt: found.date.slice(0, 10),
        weeklyDownloads: downloads?.weekly ?? 0,
        isVerified: verifiedVersions[found.name] === found.version,
      }))
      .sort((a, b) => b.weeklyDownloads - a.weeklyDownloads || a.name.localeCompare(b.name));
  } catch {
    return null;
  }
}
