import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Translator } from '@i18n';
import { Button } from '@ui';
import { OnlinePanel } from '../online-panel/online-panel';
import { OnlineRoom } from '../online-room';
import { roomNote } from '../room-note';

let next = 0;

/**
 * The room, in the masthead of an online game: a quiet button with one presence dot (signal green
 * with a halo while both players are connected, a ring otherwise) that opens a card about the room
 * in place (a native popover): both players' presence, what needs saying, the link to share (always
 * at hand: a rival away may have lost it) and the way to every room this device holds a seat in.
 * Its name carries the room's note for screen readers. Renders nothing on a local game.
 */
@Component({
  selector: 'app-online-room-button',
  imports: [Button, OnlinePanel, RouterLink],
  templateUrl: './online-room-button.html',
  styleUrl: './online-room-button.css',
})
export class OnlineRoomButton {
  protected readonly room = inject(OnlineRoom, { optional: true });
  protected readonly t = inject(Translator).t;
  protected readonly cardId = `room-card-${++next}`;

  /** What the room says, for the button's name: null while all is well. */
  protected readonly note = computed(() =>
    this.room ? roomNote(this.room, this.t().online) : null,
  );
  protected readonly allWell = computed(() => !!this.room && this.note() === null);

  /** Leaving for the list closes the card (it would linger over the next page otherwise). */
  protected close(card: HTMLElement): void {
    card.hidePopover?.();
  }
}
