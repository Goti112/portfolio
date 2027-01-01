import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

test("marks the current channel while scrolling", async ({ page }) => {
  await page.goto("/es");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById("projects")?.scrollIntoView({ block: "start" }));

  const projectsLink = page.locator(".experience-header__navigation a[href='#projects']");
  await expect(projectsLink).toHaveAttribute("aria-current", "location");
  await expect(projectsLink).toHaveAttribute("data-active", "true");
  await expect(page.locator(".experience-header__navigation a[aria-current]")).toHaveCount(1);

});

test("activates contact at the bottom of the page", async ({ page }) => {
  await page.goto("/es");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator(".experience-header__navigation a[href='#contact']")).toHaveAttribute("aria-current", "location");
});

test("keeps the scroll spy working without IntersectionObserver", async ({ page }) => {
  await page.addInitScript(() => {
    Reflect.deleteProperty(window, "IntersectionObserver");
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById("projects")?.scrollIntoView({ block: "start" }));

  await expect(page.locator(".experience-header__navigation a[href='#projects']")).toHaveAttribute("aria-current", "location");
});

test("clears the bottom channel when returning to the top", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es");

  await page.locator(".experience-header__navigation a[href='#projects']").click();
  await expect(page.locator(".experience-header__navigation a[href='#projects']")).toHaveAttribute("aria-current", "location");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.locator(".experience-header__navigation a[href='#contact']")).toHaveAttribute("aria-current", "location");

  await page.evaluate(() => window.scrollTo(0, 0));

  await expect(page.locator(".experience-header")).toHaveAttribute("data-mode", "docked");
  await expect(page.locator(".experience-header__navigation a[aria-current]")).toHaveCount(0);
});

test("names every section link", async ({ page }) => {
  await page.goto("/es");
  const navigation = page.locator(".experience-header__navigation");
  for (const name of ["Proyectos", "Experiencia", "Tecnologías", "Formación", "Contacto"]) {
    await expect(navigation.getByRole("link", { name, exact: true, includeHidden: true })).toHaveCount(1);
  }
  await expect(page.getByRole("link", { name: "Miquel Manzano", exact: true })).toHaveCount(1);
});

test("header no longer duplicates the contact button", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator(".experience-header__contact")).toHaveCount(0);
});

test("language switch shows the current locale", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator(".experience-header__lang-option[data-current='true']")).toHaveText("ES");
  await expect(page.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en");
});

test("keeps header groups separated at narrow desktop widths", async ({ page }) => {
  await page.setViewportSize({ width: 1001, height: 900 });
  await page.goto("/es");

  const brand = await page.locator(".experience-header__brand").boundingBox();
  const navigation = await page.locator(".experience-header nav").boundingBox();
  const language = await page.locator(".experience-header__language").boundingBox();

  if (brand === null || navigation === null || language === null) {
    throw new Error("Expected all header groups to have layout boxes.");
  }

  expect(brand.x + brand.width).toBeLessThanOrEqual(navigation.x);
  expect(navigation.x + navigation.width).toBeLessThanOrEqual(language.x);
});

test("keeps the project heading below the floating mobile header", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById("projects")?.scrollIntoView({ block: "start" }));

  const header = page.locator(".experience-header");
  await expect(header).toHaveAttribute("data-mode", "floating");
  const [headerBounds, headingBounds] = await Promise.all([
    header.boundingBox(),
    page.locator("#projects .section-heading").boundingBox(),
  ]);
  if (headerBounds === null || headingBounds === null) throw new Error("Expected the floating header and project heading to have layout boxes.");

  expect(headingBounds.y).toBeGreaterThanOrEqual(headerBounds.y + headerBounds.height);
});

test("floating header keeps a gap from the viewport top", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  await page.evaluate(() => document.getElementById("projects")?.scrollIntoView());
  const header = page.locator(".experience-header");
  await expect(header).toHaveAttribute("data-mode", "floating");
  await expect.poll(() => header.evaluate((element) => element.getBoundingClientRect().top)).toBeGreaterThanOrEqual(6);

  const position = await header.evaluate((element) => ({
    transform: getComputedStyle(element).transform,
    stickyTop: getComputedStyle(element).top,
  }));
  expect(position.transform).toBe("none");
  expect(Number.parseFloat(position.stickyTop)).toBeGreaterThanOrEqual(6);
});

test("aligns header modules vertically", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");

  const layout = await page.locator(".experience-header").evaluate((header) => {
    const readElement = (selector: string): HTMLElement => {
      const element = header.querySelector(selector);
      if (element === null) throw new Error(`Missing header module: ${selector}`);
      if (!(element instanceof HTMLElement)) throw new Error(`Header module is not an HTML element: ${selector}`);
      return element;
    };
    const navigationElement = readElement(".experience-header__navigation");
    const brandElement = readElement(".experience-header__brand");
    const languageElement = readElement(".experience-header__language");
    const navigation = navigationElement.getBoundingClientRect();
    const brand = brandElement.getBoundingClientRect();
    const language = languageElement.getBoundingClientRect();
    return {
      centers: [navigation, brand, language].map((box) => box.top + box.height / 2),
      navigationHeight: navigation.height,
      languageHeight: language.height,
      navigationBorder: getComputedStyle(navigationElement).border,
      languageBorder: getComputedStyle(languageElement).border,
      navigationBackground: getComputedStyle(navigationElement).backgroundColor,
      languageBackground: getComputedStyle(languageElement).backgroundColor,
    };
  });

  expect(Math.max(...layout.centers) - Math.min(...layout.centers)).toBeLessThanOrEqual(1);
  expect(layout.navigationHeight).toBe(layout.languageHeight);
  expect(layout.navigationBorder).toBe(layout.languageBorder);
  expect(layout.navigationBackground).toBe(layout.languageBackground);
});

test("keeps the narrow header on one line with comfortable touch targets", async ({ page }) => {
  for (const [route, width] of [["/es", 320], ["/en", 320], ["/es", 375], ["/en", 481], ["/es", 768]] as const) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto(route);
    const header = await page.locator(".experience-header").boundingBox();
    const controls = await page.locator(".experience-header__navigation a:visible, .experience-header__language").evaluateAll((links) =>
      links.map((link) => {
        const bounds = link.getBoundingClientRect();
        return { left: bounds.left, right: bounds.right, top: bounds.top, height: bounds.height };
      }),
    );
    const brand = await page.locator(".experience-header__brand").boundingBox();
    if (header === null || brand === null) throw new Error("Expected the header to have a layout box.");
    expect(header.height).toBeLessThanOrEqual(64);
    expect(controls).toHaveLength(4);
    let edge = brand.x + brand.width;
    for (const control of controls) {
      expect(control.height).toBeGreaterThanOrEqual(44);
      expect(control.left).toBeGreaterThanOrEqual(edge - 1);
      edge = control.right;
    }
    expect(edge).toBeLessThanOrEqual(header.x + header.width);
  }
});

test("captures the requested header states", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "Capture the visual artifacts once.");
  const outputDirectory = resolve("output/playwright");
  await mkdir(outputDirectory, { recursive: true });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  await expect(page.locator(".experience-header")).toHaveAttribute("data-mode", "docked");
  await page.screenshot({ path: resolve(outputDirectory, "header-docked-desktop-es.png"), animations: "disabled" });

  await page.goto("/en");
  await expect(page.locator(".experience-header")).toHaveAttribute("data-mode", "docked");
  await page.screenshot({ path: resolve(outputDirectory, "header-docked-desktop-en.png"), animations: "disabled" });

  await page.goto("/es");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById("projects")?.scrollIntoView({ block: "start" }));
  await expect(page.locator(".experience-header")).toHaveAttribute("data-mode", "floating");
  await expect.poll(() => page.locator(".experience-header").evaluate((header) => header.getBoundingClientRect().top)).toBeGreaterThanOrEqual(6);
  const [desktopHeader, desktopHeading] = await Promise.all([
    page.locator(".experience-header").boundingBox(),
    page.locator("#projects .section-heading").boundingBox(),
  ]);
  if (desktopHeader === null || desktopHeading === null) throw new Error("Expected the desktop floating header and project heading to have layout boxes.");
  expect(desktopHeading.y).toBeGreaterThanOrEqual(desktopHeader.y + desktopHeader.height);
  await page.screenshot({ path: resolve(outputDirectory, "header-floating-desktop-es.png"), animations: "disabled" });

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/es");
  await page.screenshot({ path: resolve(outputDirectory, "header-mobile-es.png"), animations: "disabled" });

  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.evaluate(() => document.getElementById("projects")?.scrollIntoView({ block: "start" }));
  await expect(page.locator(".experience-header")).toHaveAttribute("data-mode", "floating");
  await expect.poll(() => page.locator(".experience-header").evaluate((header) => header.getBoundingClientRect().top)).toBeGreaterThanOrEqual(6);
  const [mobileHeader, mobileHeading] = await Promise.all([
    page.locator(".experience-header").boundingBox(),
    page.locator("#projects .section-heading").boundingBox(),
  ]);
  if (mobileHeader === null || mobileHeading === null) throw new Error("Expected the mobile floating header and project heading to have layout boxes.");
  expect(mobileHeading.y).toBeGreaterThanOrEqual(mobileHeader.y + mobileHeader.height);
  await page.screenshot({ path: resolve(outputDirectory, "header-floating-mobile-es.png"), animations: "disabled" });

  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto("/en");
  await page.screenshot({ path: resolve(outputDirectory, "header-mobile-320-en.png"), animations: "disabled" });

  await page.goto("/es");
  await page.screenshot({ path: resolve(outputDirectory, "header-mobile-320-es.png"), animations: "disabled" });
});
