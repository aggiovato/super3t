import { describe, expect, it } from 'vitest';
import { GAMES } from './definitions';
import { featuredGames, isNewGame, NEW_DAYS, newestGame } from './featured';

const DAY = 24 * 60 * 60 * 1000;
const at = (iso: string) => Date.parse(`${iso}T12:00:00Z`);

describe('the newest game', () => {
  it('is the one added last, and new only for its first weeks', () => {
    const newest = newestGame();
    expect(GAMES.every((game) => game.added <= newest.added)).toBe(true);
    const added = at(newest.added);
    expect(isNewGame(newest, added)).toBe(true);
    expect(isNewGame(newest, added + (NEW_DAYS - 1) * DAY)).toBe(true);
    expect(isNewGame(newest, added + (NEW_DAYS + 1) * DAY)).toBe(false);
  });

  it('is the only new one, however recent the others', () => {
    const newest = newestGame();
    const now = at(newest.added);
    expect(GAMES.filter((game) => isNewGame(game, now)).map((game) => game.id)).toEqual([
      newest.id,
    ]);
  });
});

describe('the launcher’s games', () => {
  it('holds five: the main game first, the newest while new, the rest by the day', () => {
    const now = at(newestGame().added);
    const games = featuredGames(now);
    expect(games).toHaveLength(5);
    expect(games[0]?.featured).toBe(true);
    expect(games[1]?.id).toBe(newestGame().id);
    expect(new Set(games.map((game) => game.id)).size).toBe(5);
  });

  it('keeps the same games all day, and turns to others from one day to the next', () => {
    const now = at('2027-03-01');
    expect(featuredGames(now).map((game) => game.id)).toEqual(
      featuredGames(now + 5 * 60 * 60 * 1000).map((game) => game.id),
    );
    const week = Array.from({ length: 7 }, (_, day) =>
      featuredGames(now + day * DAY)
        .map((game) => game.id)
        .join(),
    );
    expect(new Set(week).size).toBeGreaterThan(1);
    // Every game comes round within a week.
    const seen = new Set(
      Array.from({ length: 7 }, (_, day) => featuredGames(now + day * DAY)).flat(),
    );
    expect(seen.size).toBe(GAMES.length);
  });

  it('once nothing is new, fills its places from every other game', () => {
    const games = featuredGames(at('2027-06-01'));
    expect(games).toHaveLength(5);
    expect(games[0]?.featured).toBe(true);
  });
});
