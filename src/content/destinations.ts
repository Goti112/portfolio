import type { ExternalDestination, PrimaryProjectId } from "@/content/types";

const publishedDestination = (url: string): ExternalDestination => Object.freeze({
  status: "published",
  url,
});

export const projectRepositories: Readonly<Record<PrimaryProjectId, ExternalDestination>> = Object.freeze({
  "github-city": publishedDestination("https://github.com/Goti112/github-city"),
  "weft": publishedDestination("https://github.com/Goti112/weft"),
  "animelist": publishedDestination("https://github.com/Goti112/animelist"),
  "lookdiff": publishedDestination("https://github.com/Goti112/lookdiff"),
});

export const projectDemos = Object.freeze({
  "weft": publishedDestination("https://goti112.github.io/weft/"),
  "animelist": publishedDestination("https://animelist-smoky.vercel.app"),
  "github-city": publishedDestination("https://city.miquelmanzano.com"),
});

export const contactDestinations: Readonly<{
  email: ExternalDestination;
  github: ExternalDestination;
  linkedin: ExternalDestination;
}> = Object.freeze({
  email: publishedDestination("mailto:mmanz2606@gmail.com"),
  github: publishedDestination("https://github.com/Goti112"),
  linkedin: publishedDestination("https://www.linkedin.com/in/miquel-manzano-939124421"),
});
