import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { TranslateService } from './translate.service';

@Component({
  standalone: true,
  template: '<span>{{ translate.currentLang }}</span>'
})
class LanguageContentHostComponent {
  constructor(public translate: TranslateService) {}
}

describe('TranslateService language reactivity', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [LanguageContentHostComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
  });

  it('updates component content when the selected language changes', async () => {
    const fixture = TestBed.createComponent(LanguageContentHostComponent);
    const http = TestBed.inject(HttpTestingController);

    fixture.componentInstance.translate.initialize().subscribe();
    http.expectOne('assets/i18n/es.json').flush({});
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent.trim()).toBe('es');

    fixture.componentInstance.translate.setLanguage('en').subscribe();
    http.expectOne('assets/i18n/en.json').flush({});
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent.trim()).toBe('en');
    http.verify();
  });
});
