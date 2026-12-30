import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { getCommunityBlueprints } from "@/lib/community";

export const metadata: Metadata = {
  title: "Community blueprints",
  description: "Third party atarashi blueprints published to npm.",
  alternates: { canonical: "/registry" },
};

export default async function RegistryPage() {
  const blueprints = await getCommunityBlueprints();

  return (
    <Container className="py-[var(--plate-y)]">
      <h1 className="display-l">Community blueprints</h1>
      <p className="lede mt-8 max-w-[56ch] text-text-2">
        Packages named atarashi-blueprint-* on npm. Verified means that exact version
        passed the static integrity checks. It is not a security audit.
      </p>

      {blueprints === null ? (
        <p className="mt-14 text-text-2">npm could not be reached. Try again shortly.</p>
      ) : blueprints.length === 0 ? (
        <p className="mt-14 text-text-2">
          Nothing published yet.{" "}
          <Link href="/docs/authoring-blueprints" className="underline">
            Write the first one
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-14 divide-y divide-text/15">
          {blueprints.map((blueprint) => (
            <li key={blueprint.name} className="py-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://www.npmjs.com/package/${blueprint.name}`}
                  className="mono-sm underline"
                >
                  {blueprint.name}
                </a>
                {blueprint.isVerified ? (
                  <span className="label bg-accent px-2 py-1 text-on-accent">Verified</span>
                ) : null}
              </div>
              <p className="mt-2 max-w-[64ch] text-text-2">{blueprint.description}</p>
              <p className="mono-sm mt-2 text-text-3">
                v{blueprint.version} / {blueprint.weeklyDownloads.toLocaleString("en-US")} weekly
                downloads / published {blueprint.publishedAt}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
