import { Injectable, signal } from '@angular/core';

export type ThemePreference = 'light' | 'dark' | 'system';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'ecotrack-theme';

  readonly theme = signal<ThemePreference>(this.getSavedTheme());

  private readonly systemThemeQuery: MediaQueryList | null =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;

  constructor() {
    this.applyTheme(this.theme());

    this.systemThemeQuery?.addEventListener('change', () => {
      if (this.theme() === 'system') {
        this.applyTheme('system');
      }
    });
  }

  setTheme(theme: ThemePreference): void {
    this.theme.set(theme);
    localStorage.setItem(this.storageKey, theme);
    this.applyTheme(theme);
  }

  private getSavedTheme(): ThemePreference {
    const savedTheme = localStorage.getItem(this.storageKey);

    if (
      savedTheme === 'light' ||
      savedTheme === 'dark' ||
      savedTheme === 'system'
    ) {
      return savedTheme;
    }

    return 'system';
  }

  private applyTheme(theme: ThemePreference): void {
    const prefersDark = this.systemThemeQuery?.matches ?? false;

    const isDark =
      theme === 'dark' ||
      (theme === 'system' && prefersDark);

    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light'
    );
  }
}