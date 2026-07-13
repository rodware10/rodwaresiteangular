import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

export interface LanguageOption {
  code: 'es' | 'en';
  label: string;
  shortLabel: string;
}

type TranslationValue = string | TranslationMap;

interface TranslationMap {
  [key: string]: TranslationValue;
}

@Injectable({ providedIn: 'root' })
export class TranslateService {
  readonly defaultLang = 'es';
  readonly languages: LanguageOption[] = [
    { code: 'es', label: 'Espanol', shortLabel: 'ES' },
    { code: 'en', label: 'English', shortLabel: 'EN' }
  ];

  private readonly storageKey = 'rodware-language';
  private readonly supportedLanguages = this.languages.map(language => language.code);
  private readonly currentLanguage = signal<'es' | 'en'>(this.getInitialLanguage());
  private readonly lang = new BehaviorSubject<'es' | 'en'>(this.currentLanguage());
  readonly lang$ = this.lang.asObservable();
  private translations: { [lang: string]: TranslationMap } = {};

  constructor(private http: HttpClient) {}

  initialize(): Observable<void> {
    return this.loadLanguage(this.currentLang);
  }

  setLanguage(lang: string): Observable<void> {
    return this.loadLanguage(lang);
  }

  get currentLang(): 'es' | 'en' {
    return this.currentLanguage();
  }

  translate(key: string): string {
    return this.getByKey(this.translations[this.currentLang], key)
      || this.getByKey(this.translations[this.defaultLang], key)
      || key;
  }

  loadLanguage(lang: string): Observable<void> {
    const normalizedLanguage = this.normalizeLanguage(lang);

    if (this.translations[normalizedLanguage]) {
      this.applyLanguage(normalizedLanguage);
      return of(undefined);
    }

    return this.http.get<TranslationMap>(`assets/i18n/${normalizedLanguage}.json`).pipe(
      tap(translations => {
        this.translations[normalizedLanguage] = translations;
        this.applyLanguage(normalizedLanguage);
      }),
      map(() => undefined),
      catchError(() => normalizedLanguage === this.defaultLang ? of(undefined) : this.loadLanguage(this.defaultLang))
    );
  }

  private getByKey(obj: TranslationMap | undefined, path: string): string | null {
    if (!obj) {
      return null;
    }

    const value = path.split('.').reduce<TranslationValue | undefined>((current, part) => {
      return typeof current === 'object' && current ? current[part] : undefined;
    }, obj);

    return typeof value === 'string' ? value : null;
  }

  private applyLanguage(lang: 'es' | 'en'): void {
    this.currentLanguage.set(lang);
    this.lang.next(lang);
    localStorage.setItem(this.storageKey, lang);
    document.documentElement.lang = lang;
  }

  private getInitialLanguage(): 'es' | 'en' {
    const queryLanguage = new URLSearchParams(window.location.search).get('lang');
    const storedLanguage = localStorage.getItem(this.storageKey);
    return this.normalizeLanguage(queryLanguage || storedLanguage || this.defaultLang);
  }

  private normalizeLanguage(lang: string): 'es' | 'en' {
    return this.supportedLanguages.includes(lang as 'es' | 'en') ? lang as 'es' | 'en' : this.defaultLang;
  }
}

