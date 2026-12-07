import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <form (submit)="$event.preventDefault(); submitted = submitted + 1">
      <input name="alias" />
      <button app-button="secondary" type="submit">Guardar</button>
      <button app-button="quiet" class="plain">Otra cosa</button>
    </form>
    <a app-button="primary" href="/games">Juegos</a>
  `,
})
class Host {
  submitted = 0;
}

describe('the app’s button', () => {
  it('keeps the type it is given: a submit button sends its form', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const save = element.querySelector<HTMLButtonElement>('button[type="submit"]');
    expect(save).not.toBeNull();
    save?.click();
    expect(fixture.componentInstance.submitted).toBe(1);
  });

  it('is a plain button by default, never sending a form by accident, and a link keeps no type', () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const plain = element.querySelector<HTMLButtonElement>('button.plain');
    expect(plain?.getAttribute('type')).toBe('button');
    plain?.click();
    expect(fixture.componentInstance.submitted).toBe(0);
    expect(element.querySelector('a')?.hasAttribute('type')).toBe(false);
  });
});
