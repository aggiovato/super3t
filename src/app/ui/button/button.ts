import { Component, ElementRef, inject, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet';

/**
 * The one button family, applied to a native `<button>` so its semantics, focus and keyboard
 * behaviour stay native: `<button app-button="primary">`. Variants: primary (the accent action,
 * at most one per view), secondary (outlined) and quiet (text only).
 */
@Component({
  selector: 'button[app-button], a[app-button]',
  template: '<ng-content />',
  styleUrl: './button.css',
  host: {
    '[class]': "'btn-' + variant()",
    '[class.small]': "size() === 'small'",
    // A button is a plain button unless it says otherwise (`type="submit"` sends its form); a link
    // keeps no type.
    '[attr.type]': 'isButton ? type() : null',
  },
})
export class Button {
  /** A link styled as a button keeps no `type`. */
  protected readonly isButton =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === 'BUTTON';

  readonly variant = input<ButtonVariant>('secondary', { alias: 'app-button' });
  readonly size = input<'regular' | 'small'>('regular');
  /** The native button's type: `button` by default, so no button sends a form by accident. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');
}
