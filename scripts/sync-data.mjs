// Pull the latest data/profile.json from the profile repository and slim it for
// the site. The site never invents a number: it renders whatever is here.
//
//   node scripts/sync-data.mjs            # fetch from GitHub (main)
//   node scripts/sync-data.mjs ../path    # copy from a local profile checkout
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "src", "profile.json");
const SOURCE = "https://raw.githubusercontent.com/Esmail-sarhadi/Esmail-sarhadi/main/data/profile.json";

const raw = process.argv[2]
  ? readFileSync(join(process.argv[2], "data", "profile.json"), "utf8")
  : await (await fetch(SOURCE, { headers: { "User-Agent": "esmail-site-sync" } })).text();
const src = JSON.parse(raw);

const slim = {
  generated_at: src.generated_at,
  user: src.user,
  contributions: {
    last_year_total: src.contributions.last_year_total,
    last_year_commits: src.contributions.last_year_commits,
    last_year_prs: src.contributions.last_year_prs,
    active_days_last_year: src.contributions.active_days_last_year,
    calendar: src.contributions.calendar.map((d) => ({ date: d.date, contributionCount: d.contributionCount })),
  },
  repos: src.repos.map((r) => ({
    name: r.name, url: r.url, stars: r.stars, forks: r.forks, fork: r.fork,
    language: r.language, language_color: r.language_color, commits: r.commits,
    pushed_at: r.pushed_at, created_at: r.created_at, topics: r.topics, release: r.release,
    description: r.description, languages: (r.languages || []).map((l) => l.name ?? l),
  })),
};
writeFileSync(out, JSON.stringify(slim));
console.log(`profile.json -> ${(JSON.stringify(slim).length / 1024).toFixed(1)} KB, generated ${src.generated_at}`);
