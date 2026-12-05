import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Translator } from '@i18n';
import { OnlineRoom } from '../online-room';
import { OnlineDock } from './online-dock';

/** The dock on a fake room: the rival as given, the socket open. */
function render(rival: { joined: boolean; online: boolean }) {
  const room = {
    problem: signal(null),
    connection: signal('open'),
    rival: signal(rival),
    invitation: () => 'https://super3t.test/classic/online/r1',
  };
  TestBed.configureTestingModule({
    providers: [{ provide: OnlineRoom, useValue: room as unknown as OnlineRoom }],
  });
  const fixture = TestBed.createComponent(OnlineDock);
  fixture.detectChanges();
  const t = TestBed.inject(Translator).t().online;
  const element = fixture.nativeElement as HTMLElement;
  return { fixture, t, element };
}

describe('the room’s dock on phones', () => {
  it('offers the link at once while the rival has not come', () => {
    const { element, t } = render({ joined: false, online: false });
    expect(element.textContent).toContain(t.dock.waiting);
    expect(element.querySelector('button')?.textContent?.trim()).toBe(t.share);
  });

  it('offers the link again, quietly, once the rival is away a while', async () => {
    vi.useFakeTimers();
    try {
      const { fixture, element, t } = render({ joined: true, online: false });
      await vi.advanceTimersByTimeAsync(2000);
      fixture.detectChanges();
      expect(element.textContent).toContain(t.dock.away);
      const share = element.querySelector('button');
      expect(share?.textContent?.trim()).toBe(t.share);
      // Not the primary action: the game is the player's, the link a help.
      expect(share?.getAttribute('app-button')).toBe('secondary');
    } finally {
      vi.useRealTimers();
    }
  });
});
