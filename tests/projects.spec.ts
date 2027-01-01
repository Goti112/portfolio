import { expect, test } from "@playwright/test";

const projects = [
  { id: "weft", name: "Weft", repository: "https://github.com/Goti112/weft", demo: "https://goti112.github.io/weft/", technologies: ["TypeScript", "React", "Java", "Spring Boot", "PostgreSQL", "Vitest"] },
  { id: "animelist", name: "Animelist", repository: "https://github.com/Goti112/animelist", demo: "https://animelist-smoky.vercel.app", technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Vercel", "Vitest"] },
  { id: "github-city", name: "GitHub City", repository: "https://github.com/Goti112/github-city", demo: "https://city.miquelmanzano.com", technologies: ["TypeScript", "React", "Three.js", "Vite", "Vercel", "Vitest"] },
  { id: "lookdiff", name: "lookdiff", repository: "https://github.com/Goti112/lookdiff", demo: null, technologies: ["TypeScript", "Node.js", "Playwright", "Vitest"] },
] as const;

for (const [route, demoLabel, codeLabel] of [["/", "Ver demo", "Código"], ["/en", "Live demo", "Code"]] as const) {
  test(`shows each project with its screenshot, links and technologies on ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("[data-project-case] h3")).toHaveText(projects.map((project) => project.name));
    for (const project of projects) {
      const card = page.locator(`[data-project-case='${project.id}']`);
      await expect(card.locator(".project-shot img")).toHaveAttribute("src", `/projects/${project.id}.webp`);
      await expect(card.getByRole("link", { name: `${codeLabel}: ${project.name}`, exact: true })).toHaveAttribute("href", project.repository);
      const demo = card.getByRole("link", { name: `${demoLabel}: ${project.name}`, exact: true });
      if (project.demo === null) await expect(demo).toHaveCount(0);
      else await expect(demo).toHaveAttribute("href", project.demo);
      await expect(card.locator(".highlight-list li")).toHaveCount(3);
      await expect(card.locator(".tech-list li")).toHaveText([...project.technologies]);
    }
  });
}

test("lists only technologies that a project uses", async ({ page }) => {
  await page.goto("/es");
  const listed = await page.locator("#capabilities .tech-list li").allTextContents();
  expect(listed).toHaveLength(16);
  expect(new Set(listed).size).toBe(16);
});

for (const viewport of [
  { label: "desktop", width: 1440 },
  { label: "mobile", width: 390 },
] as const) {
  test(`loads project screenshots inside the viewport on ${viewport.label}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: 1000 });
    await page.goto("/en");
    for (const shot of await page.locator("[data-project-shot] img").all()) {
      await shot.scrollIntoViewIfNeeded();
      await expect(shot).toHaveJSProperty("complete", true);
      expect(await shot.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
      const box = await shot.boundingBox();
      expect(box).not.toBeNull();
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(viewport.width);
      expect(await shot.getAttribute("alt")).toMatch(/screenshot/);
    }
  });
}

test("keeps published contact destinations", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:mmanz2606@gmail.com");
  await expect(page.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", "https://github.com/Goti112");
  await expect(page.locator("a[href=''], a:not([href])")).toHaveCount(0);
});

test("keeps project actions inside the mobile viewport and easy to tap", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "Mobile-only assertion");
  await page.goto("/");
  for (const link of await page.locator(".project-evidence__actions a").all()) {
    const box = await link.boundingBox();
    if (box === null) throw new Error("Project actions must have layout boxes");
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(await page.evaluate(() => document.documentElement.clientWidth));
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
});

test("enlarges a project screenshot and closes it again", async ({ page }) => {
  await page.goto("/es");
  const trigger = page.locator("[data-project-case='animelist'] .project-shot__screen");
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await expect(page.locator("dialog.project-lightbox[open]")).toHaveCount(1);
  await expect(page.locator("dialog.project-lightbox[open] img")).toHaveAttribute("src", "/projects/animelist.webp");
  await page.getByRole("button", { name: /Cerrar/ }).click();
  await expect(page.locator("dialog.project-lightbox[open]")).toHaveCount(0);
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog.project-lightbox[open]")).toHaveCount(0);
});

test("fetches the full-size screenshot only when it is enlarged", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium", "High-density screens already show the full-size file in the card");
  const requested: string[] = [];
  page.on("request", (request) => requested.push(new URL(request.url()).pathname));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es", { waitUntil: "networkidle" });
  const card = page.locator("[data-project-case='weft']");
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator(".project-shot img")).toHaveJSProperty("complete", true);
  const dialogImage = card.locator("dialog img");
  expect(requested).not.toContain("/projects/weft.webp");
  await card.locator(".project-shot__screen").click();
  await expect.poll(() => dialogImage.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1440);
  expect(requested).toContain("/projects/weft.webp");
});
