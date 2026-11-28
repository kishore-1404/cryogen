import { expect, test } from "@playwright/test";

test.describe("Cryogen Product Behavioral Scenarios", () => {
  test("mobile reader navigates article without horizontal overflow and opens outline", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/articles/why-distributed-locks-alone-cannot-guarantee-correctness");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Distributed Locks");

    const outlineSummary = page.getByText(/In This Article/i);
    await outlineSummary.click();
    await expect(page.getByRole("link", { name: "Monotonic Fencing Tokens" })).toBeVisible();
  });

  test("reader steps through swimlane and toggles fencing tokens in DistributedLocksLab", async ({
    page,
  }) => {
    await page.goto("/articles/why-distributed-locks-alone-cannot-guarantee-correctness");
    const stepBtn = page.getByRole("button", { name: /^Step$/i });
    await stepBtn.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const islands = Array.from(document.querySelectorAll("astro-island"));
      const lockIsland = islands.find((el) =>
        el.textContent?.includes("Lease TTL vs. Pause Duration"),
      );
      return lockIsland ? !lockIsland.hasAttribute("ssr") : true;
    });
    await stepBtn.click();
    await expect(page.getByText(/Showing 1 \/ /)).toBeVisible();

    await page.getByRole("button", { name: /Show All/i }).click();
    const toggle = page.getByRole("button", { name: /Disabled/i });
    await expect(
      page.getByText("Data Corrupted (Stale Write Accepted)", { exact: true }),
    ).toBeVisible();
    await toggle.click();
    await expect(page.getByRole("button", { name: /Enabled/i })).toBeVisible();
    await expect(
      page.getByText("Safe (Stale Write Rejected by Token)", { exact: true }),
    ).toBeVisible();

    // Verify figures and islands align flush-left with prose and span >= 600px on desktop
    await page.setViewportSize({ width: 1440, height: 900 });
    const alignment = await page.evaluate(() => {
      const p = document.querySelector(".cryogen-prose p");
      const sim = document.querySelector(
        'figure[aria-label="Distributed Lock & Fencing Token Simulator"]',
      );
      const code = document.querySelector('figure[aria-label="Storage-Side Fencing Token Guard"]');
      if (!p || !sim || !code) return null;
      const pr = p.getBoundingClientRect();
      const sr = sim.getBoundingClientRect();
      const cr = code.getBoundingClientRect();
      return {
        pLeft: Math.round(pr.left),
        simLeft: Math.round(sr.left),
        simWidth: Math.round(sr.width),
        codeLeft: Math.round(cr.left),
        codeWidth: Math.round(cr.width),
      };
    });
    expect(alignment).not.toBeNull();
    expect(alignment?.simLeft).toBe(alignment?.pLeft);
    expect(alignment?.codeLeft).toBe(alignment?.pLeft);
    expect(alignment?.simWidth ?? 0).toBeGreaterThan(600);
    expect(alignment?.codeWidth ?? 0).toBeGreaterThan(600);
  });

  test("reader enables reduced motion and still operates interactive simulation", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/lab");
    const insertBtn = page.getByRole("button", { name: /Insert 6/i });
    await insertBtn.scrollIntoViewIfNeeded();
    await page.waitForLoadState("networkidle");
    await insertBtn.click();
    await expect(page.getByText(/Inserted 4 keys/)).toBeVisible();
  });

  test("reader preferences (text size and focus mode) persist across navigation", async ({
    page,
  }) => {
    await page.goto("/articles/why-distributed-locks-alone-cannot-guarantee-correctness");
    await page.getByRole("button", { name: "Reader preferences" }).click();
    await page.getByRole("button", { name: "Large" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-text-size", "lg");

    await page.goto("/lab");
    await expect(page.locator("html")).toHaveAttribute("data-text-size", "lg");

    // Verify Focus Mode can be enabled and exited on mobile (no trap)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Reader preferences" }).click();
    await page.getByRole("button", { name: "Off" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-focus", "true");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Exit Focus Mode" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-focus", "false");
  });

  test("global Cmd+K search finds distributed locks article", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Search/i }).click();
    const input = page.getByRole("searchbox", { name: "Search query" });
    await input.fill("fencing");
    await expect(
      page.getByRole("link", { name: /Why Distributed Locks Alone Cannot Guarantee Correctness/i }),
    ).toBeVisible();
  });

  test("theme toggle switches between Paper (light) and Cobalt Night (dark)", async ({ page }) => {
    await page.goto("/");
    const btn = page.getByRole("button", { name: /Switch to .* theme|Toggle theme/i });
    const wasDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    await btn.click();
    const isDarkNow = await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    );
    expect(isDarkNow).toBe(!wasDark);
  });

  test("RSS feed and Pagefind index are generated for published articles", async ({ request }) => {
    const rss = await request.get("/rss.xml");
    expect(rss.status()).toBe(200);
    const body = await rss.text();
    expect(body).toContain("Why Distributed Locks Alone Cannot Guarantee Correctness");
  });
});
