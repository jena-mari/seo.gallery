import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.__runtimeErrors = errors;
  await page.goto("/");
  await expect(page.locator("canvas").first()).toBeVisible();
});

test.afterEach(async ({ page }) => {
  expect(page.__runtimeErrors).toEqual([]);
});

async function openStudio(page, name) {
  await page.getByRole("button", { name: "View works", exact: true }).click();
  await page.getByRole("button", { name: /^The Studio/ }).click();
  await page.getByRole("button", { name, exact: false }).click();
}

test("museum renders, artwork can be inspected, and appearance changes", async ({
  page,
}, testInfo) => {
  await expect(page).toHaveTitle("Seo — A Museum of the Everyday");
  await expect(
    page.getByRole("heading", { name: "Make room for today." }),
  ).toBeVisible();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      document
        .getAnimations()
        .filter((animation) =>
          Number.isFinite(animation.effect.getTiming().iterations),
        )
        .map((animation) => animation.finished.catch(() => {})),
    );
  });
  await page.screenshot({ path: testInfo.outputPath("museum.png") });
  await page.getByRole("button", { name: "View works", exact: true }).click();
  await page.getByRole("button", { name: /A Pause in the Blue/ }).click();
  await expect(
    page.getByRole("heading", { name: "A Pause in the Blue" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Back to the room" }).click();
  await page.getByRole("button", { name: "My space", exact: true }).click();
  await page.getByRole("button", { name: "warm", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "warm", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "My space", exact: true }).click();
  await page.getByRole("button", { name: "Sound", exact: true }).click();
  await page.getByRole("radio", { name: "Night", exact: true }).click();
  await expect(
    page.getByRole("radio", { name: "Night", exact: true }),
  ).toHaveAttribute("aria-checked", "true");
});

test("diary pottery can be made, archived, reopened and exported", async ({
  page,
}, testInfo) => {
  await page.getByRole("button", { name: "Begin a diary entry" }).click();
  await expect(
    page.getByRole("heading", { name: "How are you feeling today?" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Hopeful", exact: true }).click();
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page
    .getByLabel("Your day, in your own words · optional")
    .fill("A quiet afternoon walking beside the river.");
  await page.getByRole("button", { name: /^Find an activity/ }).click();
  await page.getByRole("button", { name: /Repair pottery/ }).click();
  for (let i = 0; i < 4; i++)
    await page.getByRole("button", { name: "Fit next fragment" }).click();
  await expect(page.getByText("4 of 4 pieces joined")).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("pottery.png") });
  await page.getByRole("button", { name: /Personalise your bowl/ }).click();
  await page.getByLabel("Title", { exact: true }).fill("River afternoon");
  await page
    .getByLabel("A note for the plaque · optional")
    .fill("I want to remember the light on the water.");
  await page.getByRole("button", { name: /Place in my museum/ }).click();
  await page.getByRole("button", { name: /^See your museum/ }).click();
  await page.getByRole("button", { name: "Keep in my archive" }).click();
  await expect(page.getByRole("button", { name: "Archive (1)" })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Archive (1)" }).click();
  await page.getByRole("button", { name: /River afternoon/ }).click();
  await expect(
    page.getByRole("heading", { name: "River afternoon" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Open exhibit" }).click();
  await expect(
    page.getByRole("dialog", { name: "Inspect River afternoon" }),
  ).toBeVisible();
  await expect(page.getByText("4 of 4 pieces joined")).toBeVisible();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export diary" }).click();
  const exported = await download;
  expect(exported.suggestedFilename()).toMatch(/^seo-diary-.*\.json$/);
  const stream = await exported.createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk);
  const data = JSON.parse(Buffer.concat(chunks).toString());
  expect(data.artefacts[0].title).toBe("River afternoon");
  expect(JSON.parse(data.artefacts[0].extra).fragments).toHaveLength(4);
});

test("sculpture shapes can be built and saved", async ({ page }, testInfo) => {
  await openStudio(page, /^Sculpture/);
  await expect(
    page.getByRole("dialog", { name: "Sculpture studio" }),
  ).toBeVisible();
  await page.getByLabel("Title", { exact: true }).fill("A soft blue shape");
  await page.getByRole("button", { name: "Sphere", exact: true }).click();
  await page.screenshot({ path: testInfo.outputPath("sculpture.png") });
  await page.getByRole("button", { name: /Place it in the museum/ }).click();
  await page.getByRole("button", { name: "Keep in my archive" }).click();
  await expect(page.getByRole("button", { name: "Archive (1)" })).toBeVisible();
});

test("collage photos and notes survive archiving", async ({
  page,
}, testInfo) => {
  await openStudio(page, /^Collage/);
  const dialog = page.getByRole("dialog", { name: "Collage studio" });
  await expect(dialog).toBeVisible();
  await dialog
    .getByLabel("Title", { exact: true })
    .fill("Little pieces of today");
  await dialog.getByLabel("A handwritten note").fill("Remember this afternoon");
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await dialog.locator("input[type=file]").setInputFiles({
    name: "memory.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6ioAAAAASUVORK5CYII=",
      "base64",
    ),
  });
  await expect(dialog.getByText("Reading…")).toHaveCount(0);
  await page.screenshot({ path: testInfo.outputPath("collage.png") });
  await dialog.getByRole("button", { name: /Place it in the museum/ }).click();
  await page.getByRole("button", { name: "Keep in my archive" }).click();
  await expect(page.getByRole("button", { name: "Archive (1)" })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Archive (1)" }).click();
  await page.getByRole("button", { name: /Little pieces of today/ }).click();
  await expect(
    page.getByRole("heading", { name: "Little pieces of today" }),
  ).toBeVisible();
});

test("music disc burns, saves and plays", async ({ page }) => {
  await openStudio(page, /^Music disc/);
  const dialog = page.getByRole("dialog", { name: "Burn a CD" });
  await dialog.getByRole("button", { name: /Insert a blank disc/ }).click();
  await dialog.getByLabel("Add a song").fill("The walk home");
  await dialog.getByRole("button", { name: "Add", exact: true }).click();
  await dialog.getByLabel("Title", { exact: true }).fill("River soundtrack");
  await dialog.getByRole("button", { name: /Burn 1 song/ }).click();
  await expect(
    dialog.getByRole("heading", { name: "It’s ready." }),
  ).toBeVisible({ timeout: 15000 });
  await dialog.getByRole("button", { name: /Place it in the museum/ }).click();
  await page.getByRole("button", { name: "Keep in my archive" }).click();
  await page.getByRole("button", { name: /Insert in the player/ }).click();
  await expect(
    page.getByRole("button", { name: /The walk home/ }),
  ).toHaveAttribute("aria-current", "true");
  await page.getByRole("button", { name: "Eject", exact: true }).click();
  await expect(
    page.getByRole("button", { name: /Insert in the player/ }),
  ).toBeVisible();
});

test("Deleter retires a work, persists it and restores it from the archive", async ({
  page,
}) => {
  await page.getByRole("button", { name: "View works", exact: true }).click();
  await page.getByRole("button", { name: /A Pause in the Blue/ }).click();
  await page.getByRole("button", { name: "Take to The Deleter" }).click();
  const dialog = page.getByRole("dialog", { name: "The Deleter", exact: true });
  await expect(
    dialog.getByRole("heading", { name: "A Pause in the Blue" }),
  ).toBeVisible();
  await dialog
    .getByRole("button", { name: "Take off display", exact: true })
    .click();
  await expect(
    dialog.getByRole("heading", { name: "A little more room." }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Return to the room" }).click();
  await page.reload();
  await page.getByRole("button", { name: "View works", exact: true }).click();
  await expect(
    page.getByRole("button", { name: /A Pause in the Blue/ }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "View works", exact: true }).click();
  await page.getByRole("button", { name: "Archive (1)" }).click();
  await expect(page.getByText("Retired, off the wall")).toBeVisible();
  await page.getByRole("button", { name: "Put back on display" }).click();
  await page.getByRole("button", { name: /A Pause in the Blue/ }).click();
  await expect(
    page.getByRole("heading", { name: "A Pause in the Blue" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Take to The Deleter" }).click();
  await dialog
    .getByRole("button", { name: "Take off display", exact: true })
    .click();
  await expect(
    dialog.getByRole("heading", { name: "A little more room." }),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "Return to the room" }).click();
  await expect(page.getByRole("button", { name: "Archive (1)" })).toBeVisible();
});

test("Deleter picker opens from the directory and closing a diary keeps the introduction dismissed", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Begin a diary entry" }).click();
  await page
    .getByRole("button", { name: "Back to the museum", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Make room for today." }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "New diary entry" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "View works", exact: true }).click();
  await page.getByRole("button", { name: /^The Deleter/ }).click();
  const dialog = page.getByRole("dialog", { name: "The Deleter", exact: true });
  await dialog.getByRole("button", { name: /Grandmother's Kitchen/ }).click();
  await expect(
    dialog.getByRole("heading", { name: "Grandmother's Kitchen" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("meal diary path preserves ingredients and stirring", async ({ page }) => {
  await page.getByRole("button", { name: "Begin a diary entry" }).click();
  await page.getByRole("button", { name: "Hungry", exact: true }).click();
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page.getByRole("button", { name: /^Skip for now/ }).click();
  await page.getByRole("button", { name: /Make a little meal/ }).click();
  await page.getByRole("button", { name: "Carrot", exact: true }).click();
  await page.getByRole("button", { name: "Noodles", exact: true }).click();
  await page.getByRole("button", { name: "Stir the pot", exact: true }).click();
  await page.getByRole("button", { name: /Personalise your meal/ }).click();
  await page.getByLabel("Title", { exact: true }).fill("Something warm");
  await page.getByRole("button", { name: /Place in my museum/ }).click();
  await page.getByRole("button", { name: /^See your museum/ }).click();
  await page.getByRole("button", { name: "Keep in my archive" }).click();
  await expect(page.getByRole("button", { name: "Archive (1)" })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Archive (1)" }).click();
  await page.getByRole("button", { name: /Something warm/ }).click();
  await page.getByRole("button", { name: "Open exhibit" }).click();
  await expect(
    page.getByRole("button", { name: "Carrot", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("button", { name: "Noodles", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("Made with care")).toBeVisible();
});

test("back-wall Deleter door responds to a real canvas click with reduced motion", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page
    .getByRole("button", { name: "Just look around", exact: true })
    .click();
  const canvas = page.locator("canvas").first();
  const bounds = await canvas.boundingBox();
  const fov = bounds.width / bounds.height < 1 ? 75 : 60;
  // Project the top of the actual door; the centre aisle's pedestals are below it.
  const y =
    bounds.height / 2 -
    (((3.45 - 1.65) / 15.44) * bounds.height) /
      (2 * Math.tan((fov * Math.PI) / 360));
  await canvas.click({ position: { x: bounds.width / 2, y } });
  await expect(
    page.getByRole("dialog", { name: "The Deleter", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".scene-dissolve")).toHaveCSS("display", "none");
  await page.screenshot({ path: testInfo.outputPath("deleter-door.png") });
});

test("multi-emotion check-in supports overriding suggestions and saving a scrapbook", async ({
  page,
}, testInfo) => {
  await page.getByRole("button", { name: "Begin a diary entry" }).click();
  const feelings = page.getByRole("group", { name: "Feelings", exact: true });
  await expect(feelings.getByRole("button")).toHaveCount(17);
  const sad = feelings.getByRole("button", { name: "Sad", exact: true });
  const hungry = feelings.getByRole("button", { name: "Hungry", exact: true });
  const calm = feelings.getByRole("button", { name: "Calm", exact: true });
  await sad.focus();
  await page.keyboard.press("Space");
  await hungry.click();
  await calm.click();
  await expect(sad).toHaveAttribute("aria-pressed", "true");
  await expect(hungry).toHaveAttribute("aria-pressed", "true");
  await sad.click();
  await expect(sad).toHaveAttribute("aria-pressed", "false");
  await expect(hungry).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /^Continue/ }).click();
  await page
    .getByLabel("Your day, in your own words · optional")
    .fill("An ordinary afternoon");
  await page.getByRole("button", { name: /^Find an activity/ }).click();
  await expect(
    page.getByRole("button", { name: /Make a little meal/ }),
  ).toContainText("Suggested for you");
  const scrapbook = page.getByRole("button", { name: /Make a scrapbook/ });
  await expect(scrapbook).not.toContainText("Suggested for you");
  await scrapbook.click();
  await page
    .getByLabel("A handwritten note")
    .fill("A little detail worth keeping");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await page.getByRole("button", { name: /Place it in the museum/ }).click();
  await page.getByLabel("Title", { exact: true }).fill("A page for today");
  await page.getByRole("button", { name: /Place in my museum/ }).click();
  await page.getByRole("button", { name: /^See your museum/ }).click();
  await page.getByRole("button", { name: "Keep in my archive" }).click();
  await expect(page.getByRole("button", { name: "Archive (1)" })).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Archive (1)" }).click();
  await page.getByRole("button", { name: /A page for today/ }).click();
  await page.getByRole("button", { name: "Open exhibit" }).click();
  await expect(page.getByText("Hungry · Calm")).toBeVisible();
  await page.getByRole("button", { name: /Open the cover/ }).click();
  await expect(
    page.getByRole("img", { name: "A page from A page for today" }),
  ).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("scrapbook.png") });
});

test("reduced motion keeps check-in selections and headings static", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.getByRole("button", { name: "Begin a diary entry" }).click();
  const choice = page.getByRole("button", { name: "Hopeful", exact: true });
  await choice.click();
  await expect(choice).toHaveAttribute("aria-pressed", "true");
  await expect(choice).toHaveCSS("transform", "none");
  await expect(page.locator(".question .ch").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".scene-dissolve")).toHaveCSS("display", "none");
});
