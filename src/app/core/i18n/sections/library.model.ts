import type { GameId } from '@catalog';

/** The family of games: the menu on phones, the aside on wide screens, one line per game. */
export interface LibraryMessages {
  readonly open: string;
  readonly title: string;
  readonly close: string;
  /** Folds the aside to a rail and unfolds it again (wide screens). */
  readonly hide: string;
  readonly show: string;
  /** The badge on the game on screen. */
  readonly playing: string;
  /** The newest game's label, while it is new. */
  readonly new: string;
  /** Finding a game among them all: the field's name, and what it says when none matches. */
  readonly search: string;
  readonly noMatch: (query: string) => string;
  /** One line per game; a game added to the catalog needs one in every language. */
  readonly blurbs: Readonly<Record<GameId, string>>;
}
