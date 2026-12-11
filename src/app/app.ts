import { Component, computed, effect, signal } from '@angular/core';
import { Lang, NAMES, ROLES, SHADES, T } from './content';
import { SHEET_URL } from './config';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  lang = signal<Lang>('en');
  email = signal('');
  message = signal('');
  sending = signal(false);

  grades = Array.from({ length: 12 }, (_, i) => i + 1);
  teamColors = SHADES;
  names = computed(() => NAMES[this.lang()]);
  roles = computed(() => ROLES[this.lang()]);

  constructor() {
    effect(() => {
      document.documentElement.lang = this.lang();
      this.message.set('');
    });
  }

  t(key: string): string {
    return T[this.lang()][key] ?? key;
  }

  shade(grade: number): string {
    return SHADES[Math.floor((grade - 1) / 2)];
  }

  async submit(event: Event) {
    event.preventDefault();
    const value = this.email().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      this.message.set(this.t('bad'));
      return;
    }
    if (SHEET_URL) {
      this.sending.set(true);
      try {
        await fetch(SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          body: new URLSearchParams({ email: value }),
        });
      } catch {
        this.message.set(this.t('err'));
        this.sending.set(false);
        return;
      }
      this.sending.set(false);
    }
    this.message.set(this.t('ok'));
    this.email.set('');
  }
}
