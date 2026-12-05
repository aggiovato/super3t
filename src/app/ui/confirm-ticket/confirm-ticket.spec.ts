import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ConfirmTicket } from './confirm-ticket';

@Component({
  imports: [ConfirmTicket],
  template: `
    <app-confirm-ticket
      title="¿Eliminar la sala de Super 3T?"
      body="Se cierra para los dos. No se puede deshacer."
      confirmLabel="Eliminar sala"
      cancelLabel="Cancelar"
      (confirmed)="confirmed = confirmed + 1"
    />
  `,
})
class Host {
  readonly ticket = viewChild.required(ConfirmTicket);
  confirmed = 0;
}

function render() {
  // jsdom has no modal dialogs: enough of one for the ticket to open and close.
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      this.open = true;
    },
    close(this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    },
  });
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  const element = fixture.nativeElement as HTMLElement;
  const dialog = () => element.querySelector('dialog');
  const button = (name: string) =>
    [...element.querySelectorAll('button')].find((b) => b.textContent?.trim() === name);
  return { fixture, element, dialog, button };
}

describe('the confirm ticket', () => {
  it('asks with a title and what will happen, its focus on the title', () => {
    const { fixture, dialog } = render();
    fixture.componentInstance.ticket().open();
    expect(dialog()?.open).toBe(true);
    const title = dialog()?.querySelector('h2');
    expect(title?.textContent?.trim()).toBe('¿Eliminar la sala de Super 3T?');
    expect(dialog()?.getAttribute('aria-labelledby')).toBe(title?.id);
    expect(document.activeElement).toBe(title);
    expect(dialog()?.textContent).toContain('No se puede deshacer.');
  });

  it('confirms once with its action, and cancels without a word', () => {
    const { fixture, dialog, button } = render();
    const host = fixture.componentInstance;
    host.ticket().open();
    button('Cancelar')?.click();
    expect(dialog()?.open).toBe(false);
    expect(host.confirmed).toBe(0);
    host.ticket().open();
    button('Eliminar sala')?.click();
    expect(dialog()?.open).toBe(false);
    expect(host.confirmed).toBe(1);
  });
});
