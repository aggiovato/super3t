import { Component, input, output, viewChild } from '@angular/core';
import { Button } from '../button/button';
import { Ticket } from '../ticket/ticket';

let next = 0;

/**
 * Asking before something that cannot be undone, in the app's own departure ticket (centred, a
 * tap outside or Escape cancels): a title that asks the question, a sentence on what will happen,
 * and two actions under the tear line, "Cancelar" quiet and the action itself primary. Its focus
 * goes to the title, so nothing is chosen by a stray Enter. Emits `confirmed` once, on the action.
 */
@Component({
  selector: 'app-confirm-ticket',
  imports: [Button, Ticket],
  template: `
    <app-ticket [labelledBy]="titleId" [centered]="true" [dismissable]="true">
      <h2 class="title" [id]="titleId" tabindex="-1">{{ title() }}</h2>
      <p class="body">{{ body() }}</p>
      <div actions class="actions">
        <button app-button="quiet" type="button" (click)="cancel()">{{ cancelLabel() }}</button>
        <button app-button="primary" type="button" (click)="confirm()">
          {{ confirmLabel() }}
        </button>
      </div>
    </app-ticket>
  `,
  styleUrl: './confirm-ticket.css',
})
export class ConfirmTicket {
  readonly title = input.required<string>();
  readonly body = input.required<string>();
  readonly confirmLabel = input.required<string>();
  readonly cancelLabel = input.required<string>();
  readonly confirmed = output();

  protected readonly titleId = `confirm-ticket-${++next}`;
  private readonly ticket = viewChild.required(Ticket);

  open(): void {
    this.ticket().open();
  }

  protected cancel(): void {
    this.ticket().close();
  }

  protected confirm(): void {
    this.ticket().close();
    this.confirmed.emit();
  }
}
