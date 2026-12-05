import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Translator } from '@i18n';
import { ONLINE_GAME, OnlineRoom } from '../online-room';
import { OnlineRoomButton } from './online-room-button';

/** The masthead's room button on a fake room with its rival as given. */
function render(rival: { joined: boolean; online: boolean; alias: string | null }) {
  const room = {
    problem: signal(null),
    connection: signal('open'),
    rival: signal(rival),
    invitation: () => 'https://super3t.test/super3t/online/r1',
    retry: () => undefined,
  };
  TestBed.configureTestingModule({
    providers: [
      provideRouter([]),
      { provide: OnlineRoom, useValue: room as unknown as OnlineRoom },
      { provide: ONLINE_GAME, useValue: 'super3t' },
    ],
  });
  const fixture = TestBed.createComponent(OnlineRoomButton);
  fixture.detectChanges();
  const t = TestBed.inject(Translator).t();
  const element = fixture.nativeElement as HTMLElement;
  return { fixture, t, element };
}

describe('the room button in the masthead', () => {
  it('opens a card about the room in place, instead of leaving for the list', () => {
    const { element, t } = render({ joined: true, online: true, alias: 'Leo' });
    const button = element.querySelector('button.room');
    expect(button).not.toBeNull();
    expect(element.querySelector('a.room')).toBeNull();
    const card = element.querySelector<HTMLElement>('[popover]');
    expect(card).not.toBeNull();
    expect(button?.getAttribute('popovertarget')).toBe(card?.id);
    expect(button?.getAttribute('aria-label')).toBe(t.online.roomState(null));
    // The rival by name and presence, the way to every room.
    expect(card?.textContent).toContain('Leo');
    const rooms = card?.querySelector('a[href="/rooms"]');
    expect(rooms?.textContent?.trim()).toBe(t.rooms.title);
  });

  it('keeps the link to share at hand, even once the rival came (they may have lost it)', () => {
    const { element, t } = render({ joined: true, online: false, alias: null });
    const card = element.querySelector<HTMLElement>('[popover]');
    const link = card?.querySelector<HTMLInputElement>('input.link');
    expect(link?.value).toBe('https://super3t.test/super3t/online/r1');
    expect(card?.textContent).toContain(t.online.rivalAway);
  });
});
