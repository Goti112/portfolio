import { expect, test } from "@playwright/test";

test("shows four projects in the confirmed order with a real screenshot each", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("[data-project-case] h3")).toHaveText(["GitHub City", "Weft", "Animelist", "lookdiff"]);
  await expect(page.locator("[data-project-case] [data-project-shot] img")).toHaveCount(4);
  await expect(page.locator("[data-project-case='github-city'] .project-shot img")).toHaveAttribute("src", "/projects/github-city.webp");
  await expect(page.locator("[data-project-case='weft'] .project-shot img")).toHaveAttribute("src", "/projects/weft.webp");
  await expect(page.locator("[data-project-case='animelist'] .project-shot img")).toHaveAttribute("src", "/projects/animelist.webp");
  await expect(page.locator("[data-project-case='lookdiff'] .project-shot img")).toHaveAttribute("src", "/projects/lookdiff.webp");
  await expect(page.locator("[data-project-case='ticket-ocr']")).toHaveCount(0);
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

test("keeps published project and contact destinations", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("[data-project-case]").getByRole("link", { name: "GitHub City", exact: true })).toHaveAttribute("href", "https://github.com/Goti112/github-city");
  await expect(page.locator("[data-project-case]").getByRole("link", { name: "Weft", exact: true })).toHaveAttribute("href", "https://github.com/Goti112/weft");
  await expect(page.locator("[data-project-case]").getByRole("link", { name: "Animelist", exact: true })).toHaveAttribute("href", "https://github.com/Goti112/animelist");
  await expect(page.locator("[data-project-case]").getByRole("link", { name: "lookdiff", exact: true })).toHaveAttribute("href", "https://github.com/Goti112/lookdiff");
  await expect(page.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:mmanz2606@gmail.com");
  await expect(page.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", "https://github.com/Goti112");
  await expect(page.locator("a[href=''], a:not([href])")).toHaveCount(0);
});

for (const route of ["/", "/en"] as const) {
  test(`shows verified technologies on ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("[data-project-case='github-city'] .project-evidence__techs li"))
      .toHaveText(["TypeScript", "React", "Three.js", "Vite", "Vercel", "Vitest"]);
    await expect(page.locator("[data-project-case='weft'] .project-evidence__techs li"))
      .toHaveText(["TypeScript", "React", "Java", "Spring Boot", "PostgreSQL", "Vitest"]);
    await expect(page.locator("[data-project-case='animelist'] .project-evidence__techs li"))
      .toHaveText(["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Vercel", "Vitest"]);
    await expect(page.locator("[data-project-case='lookdiff'] .project-evidence__techs li"))
      .toHaveText(["TypeScript", "Node.js", "Playwright", "Vitest"]);
  });
}

test("keeps project actions inside the mobile viewport", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium", "Mobile-only assertion");
  await page.goto("/");
  const animelist = page.locator("[data-project-case]").getByRole("link", { name: "Animelist", exact: true });
  const layout = await animelist.evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    return { left: bounds.left, right: bounds.right, viewport: document.documentElement.clientWidth };
  });
  expect(layout.left).toBeGreaterThanOrEqual(0);
  expect(layout.right).toBeLessThanOrEqual(layout.viewport);
});

test("gives each project a scannable channel card", async ({ page }) => {
  await page.goto("/en");
  const index = page.getByRole("navigation", { name: "Project channels" });
  await expect(index.getByRole("link")).toHaveCount(4);
  await expect(index.getByRole("link", { name: /lookdiff/ })).toHaveAttribute("href", "#project-lookdiff");
  for (const card of await page.locator("[data-project-case]").all()) {
    await expect(card.locator("dt")).toHaveText(["What it does", "What I built", "Stack"]);
    await expect(card.locator(".project-evidence__highlights li")).toHaveCount(3);
  }
  await expect(page.locator("#project-lookdiff .project-evidence__bar")).toContainText("CH.04");
});

test("uses Spanish project labels", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-project-case='animelist'] dt")).toHaveText(["Qué hace", "Qué construí", "Stack"]);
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
