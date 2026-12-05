import { NgComponentOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { featuredGames, GAMES, isNewGame } from '@catalog';
import { Translator } from '@i18n';
import { GAME_PREVIEWS } from '@library';
import { SplitFlap } from '@ui';

/**
 * The day's games as tickets on the hall's counter (the newest stamped new while it is): tilted and laid over one another (three, then two),
 * each with its scene, its platform number as a flap tile, its name and, where there is room, its
 * blurb. Behind them two tapes cross the hall, running the announcements (decorative: the tickets
 * carry every word). A ticket straightens and lifts under the pointer or focus.
 */
@Component({
  selector: 'app-launcher-games',
  imports: [NgComponentOutlet, RouterLink, SplitFlap],
  templateUrl: './launcher-games.html',
  styleUrl: './launcher-games.css',
})
export class LauncherGames {
  protected readonly t = inject(Translator).t;
  private readonly previews = inject(GAME_PREVIEWS);
  /** Every scene framed tight on its board. */
  protected readonly square = { square: true };

  /** The counter's games today (`featuredGames`: the main one, the newest while new, the rest in turn). */
  protected readonly games = computed(() => {
    const now = Date.now();
    return featuredGames(now).map((game) => ({
      id: game.id,
      fresh: isNewGame(game, now),
      // Each game keeps its platform: its place in the whole catalog.
      platform: String(GAMES.findIndex((other) => other.id === game.id) + 1),
      name: this.t().games[game.id],
      blurb: this.t().library.blurbs[game.id],
      preview: this.previews[game.id],
    }));
  });

  /** The tapes' words: each game and its line on one, the hall's call and the names on the other. */
  protected readonly tapes = computed(() => {
    const games = this.games();
    return {
      lines: games.map(({ name, blurb }) => `${name} → ${blurb}`),
      names: [this.t().launcher.departures, ...games.map(({ name }) => name)],
    };
  });
}
