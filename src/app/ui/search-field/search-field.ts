import { Component, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

/**
 * A search field in the app's own look: the Raven ground, a hairline edge at the control radius, a
 * magnifier at its start, its label read by screen readers and shown as the placeholder. It says
 * what is typed as it is typed (`searched`); the list it searches filters itself.
 */
@Component({
  selector: 'app-search-field',
  imports: [Icon],
  template: `
    <label class="field">
      <app-icon class="lens" name="zoom" />
      <input
        type="search"
        enterkeyhint="search"
        autocomplete="off"
        spellcheck="false"
        [attr.aria-label]="label()"
        [placeholder]="label()"
        [value]="value()"
        (input)="searched.emit($any($event.target).value)"
      />
    </label>
  `,
  styleUrl: './search-field.css',
})
export class SearchField {
  readonly label = input.required<string>();
  readonly value = input('');
  readonly searched = output<string>();
}
