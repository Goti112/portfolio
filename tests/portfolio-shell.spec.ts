import { expect, test } from "@playwright/test";

const cssColorChannels = (color: string): [number, number, number] => {
  const channels = color.match(/\d+(?:\.\d+)?/g);
  if (channels === null || channels.length !== 3) {
    throw new Error(`Expected an RGB color, received ${color}`);
  }
  return [Number(channels[0]), Number(channels[1]), Number(channels[2])];
};

const relativeLuminance = (color: string): number => {
  const [red, green, blue] = cssColorChannels(color);
  const linearChannel = (channel: number): number => {
    const normalized = channel / 255;
    return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linearChannel(red) + 0.7152 * linearChannel(green) + 0.0722 * linearChannel(blue);
};

const contrastRatio = (foreground: string, background: string): number => {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);
  return (lighter + 0.05) / (darker + 0.05);
};

test("compresses the exported HTML document", async ({ page }) => {
  const response = await page.goto("/");
  expect(response).not.toBeNull();
  expect(response?.headers()["content-encoding"]).toBe("br");
});

for (const route of ["/", "/es"] as const) {
  test(`keeps portfolio surfaces dark and body copy readable on ${route}`, async ({ page }) => {
    await page.goto(route);

    const backgrounds = await page.locator("body, .project-evidence, .experience-record, .technology-list, .formation-trace, .proof-verdict")
      .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).backgroundColor));
    expect(backgrounds).toHaveLength(6);
    for (const background of backgrounds.filter((color) => color !== "rgba(0, 0, 0, 0)")) {
      expect(relativeLuminance(background)).toBeLessThan(0.04);
    }

    const bodyColors = await page.locator("body").evaluate((body) => ({
      background: getComputedStyle(body).backgroundColor,
      foreground: getComputedStyle(body).color,
    }));
    expect(contrastRatio(bodyColors.foreground, bodyColors.background)).toBeGreaterThanOrEqual(7);
  });
}

for (const route of ["/", "/en", "/es"] as const) {
  test(`serves ${route} with the right locale and reciprocal links`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    const locale = route === "/en" ? "en" : "es";
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page).toHaveTitle(/Miquel Manzano/);
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", locale === "es" ? "/" : "/en");
    await expect(page.locator("link[rel='alternate'][hreflang='en']")).toHaveAttribute("href", "/en");
    await expect(page.locator("link[rel='alternate'][hreflang='es']")).toHaveAttribute("href", "/");
    await expect(page.getByRole("link", { name: locale === "es" ? "English" : "Español" })).toHaveAttribute("href", locale === "es" ? "/en" : "/");
  });
}

for (const route of ["/", "/en", "/es"] as const) {
  test(`shows recruiter information in order on ${route}`, async ({ page }) => {
    await page.goto(route);
    const isSpanish = route !== "/en";
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1, name: "Miquel Manzano" })).toBeVisible();
    await expect(main.locator("section")).toHaveCount(6);
    expect(await main.locator("section").evaluateAll((sections) => sections.map((section) => section.id))).toEqual([
      "profile",
      "projects",
      "experience",
      "capabilities",
      "education",
      "contact",
    ]);
    await expect(main.locator("[data-project-case]")).toHaveCount(4);
    await expect(page.locator(".pin-spacer, .experience-progress, [data-evidence-lens]")).toHaveCount(0);
    const projectsLabel = isSpanish ? "Ver proyectos" : "View projects";
    await expect(page.getByRole("link", { name: projectsLabel, exact: true })).toHaveAttribute("href", "#projects");
    await expect(page.locator(".experience-header__navigation a").first()).toHaveAttribute("href", "#projects");
    await expect(page.locator(".experience-header__navigation a")).toHaveCount(5);
    await expect(page.locator(".experience-header__navigation a").nth(1)).toHaveAttribute("href", "#experience");
    await expect(page.locator(".experience-header__navigation a").nth(2)).toHaveAttribute("href", "#capabilities");
    await expect(page.locator(".experience-header__navigation a").nth(3)).toHaveAttribute("href", "#education");
    await expect(page.locator(".experience-header__navigation a").nth(4)).toHaveAttribute("href", "#contact");
  });
}

test("shows the existing education and capabilities", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("[data-method-stage]")).toHaveCount(4);
  await expect(page.getByText("TypeScript", { exact: true }).first()).toBeVisible();
  await expect(page.getByText("Docker", { exact: true })).toBeVisible();
  await expect(page.getByText(/Sistemas Microinformáticos y Redes/)).toBeVisible();
  await expect(page.getByText(/Desarrollo de Aplicaciones Web/)).toBeVisible();
  await expect(page.getByText(/Desarrollo de Aplicaciones Multiplataforma/)).toBeVisible();
  await expect(page.getByText("En curso", { exact: true })).toBeVisible();
  await expect(page.getByText("Institut Bernat el Ferrer", { exact: true })).toHaveCount(2);
  await expect(page.getByText("Institut Gabriela Mistral", { exact: true })).toHaveCount(1);
});

test("capabilities section has no horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const overflow = await page.locator("#capabilities").evaluate((element) => element.scrollWidth - element.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("places all education entries in one horizontal row on wide screens", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/es");

  const studyList = page.locator(".formation-trace__list");
  const list = await studyList.boundingBox();
  const studyItems = page.locator(".formation-trace__item");
  const dam = await studyItems.nth(0).boundingBox();
  const daw = await studyItems.nth(1).boundingBox();
  const smx = await studyItems.nth(2).boundingBox();
  if (list === null || smx === null || daw === null || dam === null) {
    throw new Error("Education entries must have measurable layout boxes");
  }

  expect(Math.abs(smx.y - daw.y)).toBeLessThanOrEqual(1);
  expect(Math.abs(daw.y - dam.y)).toBeLessThanOrEqual(1);
  expect(dam.x).toBeLessThan(daw.x);
  expect(daw.x).toBeLessThan(smx.x);
  await expect(studyItems.nth(0).getByText("Institut Gabriela Mistral", { exact: true })).toBeVisible();
});

test("aligns the education study grid with its heading on wide screens", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1748, height: 612 });
  await page.goto("/");

  const heading = await page.locator(".formation-trace .section-heading").boundingBox();
  const studyList = await page.locator(".formation-trace__list").boundingBox();
  if (heading === null || studyList === null) {
    throw new Error("Education heading and study list must have measurable layout boxes");
  }

  expect(Math.abs(studyList.x - heading.x)).toBeLessThanOrEqual(2);
});

test("gives the recruiter introduction a full editorial text column", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/es");

  const introductionCopy = await page.locator(".proof-intro__copy").boundingBox();
  if (introductionCopy === null) {
    throw new Error("Recruiter introduction must have a measurable layout box");
  }

  expect(introductionCopy.width).toBeGreaterThanOrEqual(800);
});

test("uses the first viewport for the introduction on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const header = await page.locator(".experience-header").boundingBox();
  const introduction = await page.locator("#profile").boundingBox();
  if (header === null || introduction === null) {
    throw new Error("Header and introduction must have measurable layout boxes");
  }

  expect(introduction.height).toBeGreaterThanOrEqual(900 - header.height - 1);
});

test("uses a legible system display font in the introduction", async ({ page }) => {
  await page.goto("/");
  const fontFamily = await page.locator("#profile h1").evaluate((heading) => getComputedStyle(heading).fontFamily);
  expect(fontFamily.toLowerCase()).toContain("system-ui");
});

for (const viewport of [
  { label: "desktop", width: 1440 },
  { label: "mobile", width: 390 },
] as const) {
  test(`separates recruiter copy and contact actions on ${viewport.label}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: viewport.width, height: 1000 });
    await page.goto("/");

    const role = await page.locator(".proof-intro__role").boundingBox();
    const summary = await page.locator(".proof-intro__summary").boundingBox();
    const heroActions = await page.locator(".proof-intro__actions").boundingBox();
    const availability = await page.locator(".proof-intro__availability").boundingBox();
    const contactHeading = await page.locator(".proof-verdict h2").boundingBox();
    const contactActions = await page.locator(".proof-verdict__actions").boundingBox();
    if (
      role === null || summary === null || heroActions === null || availability === null
      || contactHeading === null || contactActions === null
    ) {
      throw new Error("Recruiter copy and contact actions must have measurable layout boxes");
    }

    expect(heroActions.y).toBeGreaterThan(role.y + role.height);
    expect(heroActions.y - (summary.y + summary.height)).toBeGreaterThanOrEqual(36);
    expect(availability.y + availability.height).toBeLessThan(role.y);
    expect(contactActions.y - (contactHeading.y + contactHeading.height)).toBeGreaterThanOrEqual(44);
  });
}

test("shows recruiter status and copies the contact email", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "Clipboard permissions are Chromium-only");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/es");
  const contact = page.locator("#contact");
  await expect(contact).toContainText("Prácticas · sept 2027");
  await expect(contact.locator("dt")).toHaveText(["Rol", "Jornada", "Ubicación"]);
  await expect(contact).toContainText("Barcelona · Presencial, híbrido o remoto");
  await contact.getByRole("button", { name: "Copiar correo" }).click();
  await expect(contact.getByRole("button", { name: "Copiado" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("mmanz2606@gmail.com");
});

test("lists the internship as experience, apart from education", async ({ page }) => {
  await page.goto("/es");
  const internship = page.locator("#experience [data-experience='drone-internship']");
  await expect(internship).toContainText("Desarrollador frontend en prácticas");
  await expect(internship).toContainText("Enero — julio de 2026");
  await expect(internship.locator(".tech-list li")).toHaveText(["TypeScript", "React", "MAVLink"]);
  await expect(page.locator(".formation-trace__level")).toHaveText(["DAM · Grado Superior", "DAW · Grado Superior", "SMX · Grado Medio"]);
});

test("shows the name from the first frame, without waiting for an animation", async ({ page }) => {
  await page.goto("/");
  const hidden = await page.evaluate(() => {
    const overlay = document.querySelector(".proof-intro__power");
    if (overlay === null) throw new Error("The hero glow must exist");
    const [glow] = overlay.getAnimations();
    return {
      title: getComputedStyle(document.querySelector(".proof-intro h1")!).opacity,
      overlayBackground: getComputedStyle(overlay).backgroundColor,
      glowMs: glow === undefined ? 0 : Number(glow.effect?.getComputedTiming().endTime),
    };
  });
  expect(hidden.title).toBe("1");
  expect(hidden.overlayBackground).toBe("rgba(0, 0, 0, 0)");
  expect(hidden.glowMs).toBeLessThanOrEqual(500);
});

for (const [route, locale] of [["/", "es"], ["/en", "en"]] as const) {
  test(`offers the CV and LinkedIn from the intro and the contact on ${route}`, async ({ page, request }) => {
    await page.goto(route);
    const path = `/cv/miquel-manzano-cv-${locale}.pdf`;
    for (const section of ["#profile", "#contact"]) {
      await expect(page.locator(`${section} a[href='${path}']`)).toHaveCount(1);
      await expect(page.locator(section).getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/miquel-manzano-939124421");
    }
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("application/pdf");
  });
}

test("keeps readable text at 13px or more", async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/es");
    const small = await page.evaluate(() => {
      const found: string[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
        const element = node.parentElement;
        const text = node.textContent?.trim() ?? "";
        if (element === null || text === "" || !element.checkVisibility()) continue;
        if (element.closest("script, style, noscript, .proof-intro__hud") !== null) continue;
        if (Number.parseFloat(getComputedStyle(element).fontSize) < 13) found.push(text);
      }
      return found;
    });
    expect(small).toEqual([]);
  }
});
