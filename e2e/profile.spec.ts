// The profile of an account, on a phone. The e2e API has no database: the account's answers are
// played by the page's routes, as the API's own tests prove them.
import { expect, type Page, test } from '@playwright/test';
import { PREFERENCES } from './support/game';

const ALL_GAMES = ['super3t', 'fleet', 'crack', 'dots', 'classic', 'drop', 'spell'];

/** Signs the page in as Ana, with a season over every game; returns the changes it was sent. */
async function signedIn(page: Page) {
  let me = {
    id: '00000000-0000-4000-8000-000000000001',
    alias: 'Ana',
    email: 'ana@example.com',
    emailVerified: true,
    avatar: 'neutral',
    createdAt: Date.parse('2026-11-20'),
  };
  const sent: unknown[] = [];
  const game = { played: 2, won: 1, lost: 1, drawn: 0, verified: 0 };
  await page.route('**/api/me/stats', (route) =>
    route.fulfill({
      json: { games: Object.fromEntries(ALL_GAMES.map((id) => [id, game])), latest: [] },
    }),
  );
  await page.route('**/api/me/results/import', (route) => route.fulfill({ json: { imported: 0 } }));
  await page.route('**/api/me', async (route) => {
    if (route.request().method() === 'PATCH') {
      const changes = route.request().postDataJSON() as Partial<typeof me>;
      sent.push(changes);
      me = { ...me, ...changes };
    }
    await route.fulfill({ json: { me } });
  });
  await page.addInitScript((key) => {
    localStorage.setItem('super3t.account-known', '1');
    localStorage.setItem(key, JSON.stringify({ seenTutorials: ['super3t'] }));
  }, PREFERENCES);
  return sent;
}

test.use({ viewport: { width: 360, height: 780 } });

test('the profile fits a phone’s width, its games scroll in their own row', async ({ page }) => {
  await signedIn(page);
  await page.goto('/account');
  await expect(page.getByRole('heading', { name: 'By game' })).toBeVisible();
  const page_ = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    width: window.innerWidth,
  }));
  expect(page_.scroll).toBeLessThanOrEqual(page_.width);
  const pills = page.getByRole('group', { name: 'By game' });
  const row = await pills.evaluate((element) => ({
    scroll: element.scrollWidth,
    width: element.clientWidth,
  }));
  expect(row.scroll).toBeGreaterThan(row.width);
  // The last game, past the row's edge, scrolls into reach and is chosen.
  await pills.getByRole('button', { name: 'Stop Spell' }).click();
  await expect(pills.getByRole('button', { name: 'Stop Spell' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('the games are found by a search over their row', async ({ page }) => {
  await signedIn(page);
  await page.goto('/account');
  const pills = page.getByRole('group', { name: 'By game' }).getByRole('button');
  await expect(pills).toHaveCount(7);
  await page.getByRole('searchbox', { name: 'Find a game' }).fill('spell');
  await expect(pills).toHaveCount(1);
  // The one left is the game shown.
  await expect(pills.first()).toHaveAttribute('aria-pressed', 'true');
});

test('a new alias is saved', async ({ page }) => {
  const sent = await signedIn(page);
  await page.goto('/account');
  await page.getByLabel('New alias').fill('Anabel');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Saved.')).toBeVisible();
  expect(sent).toEqual([{ alias: 'Anabel' }]);
  await expect(page.getByLabel('New alias')).toHaveValue('');
});
