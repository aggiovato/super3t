import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { newestGame } from '@catalog';
import { ACTIVE_GAME } from '@match';
import { GameLibrary } from './game-library';
import { GAME_PREVIEWS } from './game-previews';

@Component({ selector: 'app-fake-preview', template: '' })
class FakePreview {
  readonly square = input(false);
}

function render(current: 'super3t' | 'classic' | 'dots' | null) {
  TestBed.configureTestingModule({
    imports: [GameLibrary],
    providers: [
      provideRouter([]),
      {
        provide: GAME_PREVIEWS,
        useValue: { super3t: FakePreview, classic: FakePreview, dots: FakePreview },
      },
      ...(current ? [{ provide: ACTIVE_GAME, useValue: { id: current, match: {} } }] : []),
    ],
  });
  const fixture = TestBed.createComponent(GameLibrary);
  fixture.detectChanges();
  const links = [...(fixture.nativeElement as HTMLElement).querySelectorAll('a')];
  return { fixture, links };
}

describe('GameLibrary', () => {
  it('leads with Super 3T as the banner and links every game', () => {
    const { links } = render('dots');
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/super3t',
      '/fleet',
      '/crack',
      '/dots',
      '/classic',
      '/drop',
      '/spell',
    ]);
    expect(links[0].classList).toContain('banner');
  });

  it('marks only the game on screen as playing', () => {
    const { links } = render('classic');
    expect(links.map((link) => link.getAttribute('aria-current'))).toEqual([
      null,
      null,
      null,
      null,
      'page',
      null,
      null,
    ]);
    expect(links[4].querySelector('.badge')).not.toBeNull();
    expect(links[0].querySelector('.badge')).toBeNull();
  });

  it('marks nothing outside a game', () => {
    const { links } = render(null);
    expect(links.every((link) => !link.hasAttribute('aria-current'))).toBe(true);
  });

  it('says a game was chosen when its card is followed', () => {
    const { fixture, links } = render('super3t');
    const chosen: string[] = [];
    fixture.componentInstance.chosen.subscribe((id) => chosen.push(id));
    // A modified click: the router leaves it to the browser, so no navigation outlives the test.
    links[3].dispatchEvent(
      new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true }),
    );
    expect(chosen).toEqual(['dots']);
  });

  it('finds games as they are searched, by name or by their line, and says when none is', () => {
    const { fixture } = render(null);
    const element = fixture.nativeElement as HTMLElement;
    const search = element.querySelector<HTMLInputElement>('input[type="search"]');
    expect(search?.getAttribute('aria-label')).toBe('Find a game');
    const typed = (text: string) => {
      search!.value = text;
      search!.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      return [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));
    };
    expect(typed('train')).toEqual(['/crack', '/drop', '/spell']);
    expect(typed('BOXES')).toEqual(['/dots']);
    expect(typed('nothing like it')).toEqual([]);
    expect(element.textContent).toContain('No game matches “nothing like it”.');
    expect(typed('')).toHaveLength(7);
  });

  it('labels the newest game as new', () => {
    // On the day the newest game joined: the spec never ages out of its weeks as new.
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(Date.parse(`${newestGame().added}T12:00:00Z`));
    onTestFinished(() => {
      vi.useRealTimers();
    });
    const { fixture } = render(null);
    const element = fixture.nativeElement as HTMLElement;
    const spell = element.querySelector('a[href="/spell"]');
    expect(spell?.querySelector('.badge.new')?.textContent?.trim()).toBe('New');
    expect(element.querySelectorAll('.badge.new')).toHaveLength(1);
  });
});
