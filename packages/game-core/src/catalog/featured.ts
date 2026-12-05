import { GAMES } from './definitions';
import type { GameDefinition } from './game-definition.model';

/** How many games the launcher's counter holds; the catalogue has them all. */
export const FEATURED_COUNT = 5;
/** How long the newest game is shown as new, in days from when it joined. */
export const NEW_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

type Game = (typeof GAMES)[number];

/** The game that joined the family last (the latest `added`; the later in the catalog on a tie). */
export function newestGame(): Game {
  return GAMES.reduce((newest, game) => (game.added >= newest.added ? game : newest));
}

/** Whether `game` is the newest, and still within its first `NEW_DAYS`: shown as new. */
export function isNewGame(game: Pick<GameDefinition, 'id' | 'added'>, now: number): boolean {
  const newest = newestGame();
  return game.id === newest.id && now - Date.parse(`${newest.added}T00:00:00Z`) < NEW_DAYS * DAY_MS;
}

/**
 * The games on the launcher's counter: the main game first, then the newest while it is new, and
 * the places left taken in turn by every other game, one step a day (the same all day, every
 * game round within a week): the counter changes, the catalogue keeps them all.
 */
export function featuredGames(now: number, count = FEATURED_COUNT): Game[] {
  const main = GAMES.filter((game) => game.featured);
  const fresh = GAMES.filter((game) => !game.featured && isNewGame(game, now));
  const rest = GAMES.filter((game) => !game.featured && !fresh.includes(game));
  const places = Math.max(0, count - main.length - fresh.length);
  const day = Math.floor(now / DAY_MS);
  const turn = Array.from(
    { length: Math.min(places, rest.length) },
    (_, step) => rest[(day + step) % rest.length],
  );
  return [...main, ...fresh, ...turn].slice(0, count);
}
