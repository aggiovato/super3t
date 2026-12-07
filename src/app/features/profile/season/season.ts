import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { AccountAvatar } from '@account';
import { Translator } from '@i18n';
import type { AccountStats, GameStats, PlayedGame } from '@protocol';
import {
  FaceCard,
  flapDigits,
  HoverCard,
  matchesSearch,
  PlayerFace,
  type PlayerFaceId,
  SearchField,
  SplitFlap,
} from '@ui';
import { COMPUTER_LEVELS, GAME_ID_LIST } from '@catalog';

const NONE: GameStats = { played: 0, won: 0, lost: 0, drawn: 0, verified: 0 };
/** From this many games played, a search finds them above their row. */
const SEARCH_FROM = 5;

/**
 * The season by game: a pill per game the account played (the most played first chosen; a search
 * over them once there are many, the row scrolling sideways when they do not fit), its four
 * figures in split-flap digits, and its latest games, each with its rival and how it ended.
 */
@Component({
  selector: 'app-season',
  imports: [AccountAvatar, FaceCard, HoverCard, PlayerFace, SearchField, SplitFlap],
  templateUrl: './season.html',
  styleUrl: './season.css',
})
export class Season {
  private readonly translator = inject(Translator);
  protected readonly t = this.translator.t;
  readonly stats = input.required<AccountStats>();

  /** The games played, in the catalog's order. */
  protected readonly games = computed(() =>
    GAME_ID_LIST.filter((id) => (this.stats().games[id]?.played ?? 0) > 0),
  );
  /** What is searched for among them (a search shows from `SEARCH_FROM` games). */
  protected readonly query = signal('');
  protected readonly searchable = computed(() => this.games().length >= SEARCH_FROM);
  /** The games' pills the search leaves. */
  protected readonly shown = computed(() =>
    this.games().filter((id) =>
      matchesSearch(this.query(), this.nameOf(id), this.t().library.blurbs[id]),
    ),
  );
  protected readonly chosen = linkedSignal(() => {
    const games = this.stats().games;
    return (
      [...this.games()].sort((a, b) => (games[b]?.played ?? 0) - (games[a]?.played ?? 0))[0] ?? null
    );
  });

  /** The game shown: the one chosen, or the first the search leaves when it hides that one. */
  protected readonly current = computed(() => {
    const chosen = this.chosen();
    const shown = this.shown();
    return chosen && shown.includes(chosen) ? chosen : (shown[0] ?? chosen);
  });

  protected readonly figures = computed(() => {
    const id = this.current();
    const stats = (id && this.stats().games[id]) || NONE;
    const words = this.t().account.stats;
    return [
      { label: words.played, digits: flapDigits(stats.played, 2, Infinity) },
      { label: words.won, digits: flapDigits(stats.won, 2, Infinity) },
      { label: words.lost, digits: flapDigits(stats.lost, 2, Infinity) },
      { label: words.drawn, digits: flapDigits(stats.drawn, 2, Infinity) },
    ];
  });

  protected readonly latest = computed(() => {
    const id = this.current();
    return this.stats()
      .latest.filter((game) => game.gameId === id)
      .map((game) => ({
        ...game,
        rivalName: this.rivalName(game),
        date: this.dateOf(game),
        face: game.rival.kind === 'computer' ? this.faceOf(game.rival.level) : 'player-2',
        note: game.rival.kind === 'computer' ? this.noteOf(game.rival.level) : '',
      }));
  });

  protected nameOf(id: string): string {
    return (this.t().games as Record<string, string>)[id] ?? id;
  }

  private noteOf(level: string): string {
    const known = COMPUTER_LEVELS.find((candidate) => candidate === level) ?? 'beginner';
    return this.t().opponentNotes[known];
  }

  /** The computer's face at a level; an unknown level shows the beginner's. */
  private faceOf(level: string): PlayerFaceId {
    const known = COMPUTER_LEVELS.find((candidate) => candidate === level) ?? 'beginner';
    return `computer-${known}`;
  }

  private rivalName(game: PlayedGame): string {
    const words = this.t().account.stats;
    const rival = game.rival;
    switch (rival.kind) {
      case 'account':
        return rival.alias;
      case 'computer': {
        const level = (this.t().opponents as Record<string, string>)[rival.level] ?? rival.level;
        return words.computer(level);
      }
      case 'local':
        return words.local;
      default:
        return words.guest;
    }
  }

  private dateOf(game: PlayedGame): string {
    return new Intl.DateTimeFormat(this.translator.lang(), {
      day: 'numeric',
      month: 'short',
    }).format(game.finishedAt);
  }
}
