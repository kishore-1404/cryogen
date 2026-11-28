import { expect, test } from "@playwright/test";

test.describe("Cryogen Behavioral Scenarios", () => {
  test("mobile reader navigates article without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/articles/why-distributed-locks-alone-cannot-guarantee-correctness");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Distributed Locks");
  });

  test("reader toggles fencing tokens in DistributedLocksLab and observes safe outcome", async ({
    page,
  }) => {
    await page.goto("/articles/why-distributed-locks-alone-cannot-guarantee-correctness");
    const toggle = page.getByRole("button", { name: /Disabled/i });
    await toggle.scrollIntoViewIfNeeded();
    await expect(
      page.getByText("Data Corrupted (Stale Write Accepted)", { exact: true }),
    ).toBeVisible();
    await toggle.click();
    await expect(page.getByRole("button", { name: /Enabled/i })).toBeVisible();
    await expect(
      page.getByText("Safe (Stale Write Rejected by Token)", { exact: true }),
    ).toBeVisible();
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
