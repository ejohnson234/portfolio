import { test, expect } from "@playwright/test";
import { projects, visible, profile } from "../content/data";
import { pages } from "../content/pages";
test("keyboard, theme persistence and client navigation", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.getByLabel("Switch light or dark theme").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.evaluate(() => Reflect.set(window, "testNav", true));
  await page.getByRole("navigation").getByText("Projects").click();
  await expect(
    page.getByRole("heading", { name: "Projects", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => Reflect.get(window, "testNav"))).toBe(true);
  for (const p of visible(projects)) {
    await expect(
      page.locator('main a[href="' + profile.github + "/" + p.slug + '"]'),
    ).toBeVisible();
    await page.getByRole("heading", { name: p.name }).click();
    await expect(page.locator("h1")).toHaveText(p.name);
    await page.getByText("All projects").click();
  }
});
test("mobile menu, resume and professional links", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const menu = page.getByLabel("Menu");
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("navigation").getByText("Résumé").click();
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator("main")).toContainText("In progress");
  await expect(
    page.locator('main a[href="' + profile.linkedin + '"]'),
  ).toBeVisible();
  await expect(page.locator("main [download]")).toHaveCount(
    profile.pdf ? 1 : 0,
  );
});
test("drafts excluded and invalid routes rejected", async ({ request }) => {
  expect(visible([{ published: false }])).toEqual([]);
  for (const path of ["/projects/missing", "/insights/unpublished"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  expect(
    (await request.get("/opengraph-image")).headers()["content-type"],
  ).toContain("image/png");
});
for (const width of [375, 390, 768, 1024, 1440, 1920])
  test("responsive routes " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
    for (const path of ["", ...Object.keys(pages)]) {
      const res = await page.goto("/" + path);
      expect(res?.status()).toBe(200);
      if (path) await expect(page.locator("h1")).toHaveText(pages[path][0]);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path,
      ).toBeLessThanOrEqual(width);
      expect(
        await page.evaluate(
          () =>
            document.fonts.check('16px "Instrument Serif"') &&
            document.fonts.check('16px "Manrope Variable"'),
        ),
      ).toBe(true);
      if (
        process.env.CAPTURE &&
        ((width === 1440 &&
          ([
            "",
            "projects",
            "about",
            "experience",
            "community",
            "community/first-file",
          ].includes(path) ||
            path.startsWith("projects/"))) ||
          (width === 390 && !path))
      ) {
        const file = width === 390 ? "mobile" : path.split("/").pop() || "home";
        await page.screenshot({
          path: "docs/" + file + ".png",
          fullPage: !!path,
        });
        if (file === "home") {
          await page.getByLabel("Switch light or dark theme").click();
          await page.screenshot({ path: "docs/dark.png" });
          await page.getByLabel("Switch light or dark theme").click();
        }
      }
    }
    expect(errors).toEqual([]);
  });

for (const width of [390, 1440])
  test("study navigation and enlargement " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/projects/ledgerlab");
    await page.getByLabel("Switch light or dark theme").click();
    for (const p of visible(projects)) {
      await expect(page.locator("h1")).toHaveText(p.name);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      const open = page.getByRole("button", { name: /Enlarge/ });
      if (p.image) {
        await open.focus();
        await page.keyboard.press("Enter");
        const dialog = page.getByRole("dialog");
        await expect(dialog).toBeVisible();
        await expect(dialog.getByRole("link")).toHaveAttribute("href", p.image);
        await page.keyboard.press("Escape");
        await expect(open).toBeFocused();
        await open.click();
        await dialog.getByRole("button").click();
        await expect(dialog).toBeHidden();
      } else await expect(open).toHaveCount(0);
      if (process.env.CAPTURE && width === 390 && p.slug === "auditlens") {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: "docs/study-mobile.png",
          fullPage: true,
        });
      }
      await page.getByRole("link", { name: /^Next →/ }).click();
    }
    await expect(page.locator("h1")).toHaveText("LedgerLab");
    await page.getByRole("link", { name: /Previous/ }).click();
    await expect(page.locator("h1")).toHaveText("ComplaintIQ");
  });
test("public profile and synthetic tax evidence", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [path, heading, file] of [
    ["about", "Education", "academic"],
    ["experience", "Credentials", "credentials"],
  ]) {
    await page.goto("/" + path);
    await expect(page.locator("main")).not.toContainText(
      /GPA|Dean’s List|Professional affiliations/,
    );
    const section = page
      .getByRole("heading", { name: heading, exact: true })
      .locator("..");
    if (path === "about") {
      await expect(page.locator(".profile img")).toHaveCount(0);
      await expect(page.locator(".profile p").first()).toContainText(
        "balanced ledger",
      );
      await expect(section).toContainText("December 2027");
    } else {
      await expect(
        section.locator(".row").filter({ hasText: "QuickBooks" }),
      ).toContainText("In progress");
      await expect(
        section.locator(".row").filter({ hasText: "IRS" }),
      ).toContainText("Completed");
    }
    if (process.env.CAPTURE)
      await section.screenshot({ path: "docs/" + file + ".png" });
  }
  await page.goto("/projects/taxbridge");
  for (const amount of ["$365,000", "+$95,000", "−$211,600", "$248,400"])
    await expect(page.locator(".bridge")).toContainText(amount);
  for (const phrase of [
    "Synthetic demonstration",
    "$52,164",
    "$91,140",
    "21 worksheets",
    "85 backend tests",
    "$6,985,000",
    "Variance is $0",
  ])
    await expect(page.locator(".study")).toContainText(phrase);
});
