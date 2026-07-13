import { Component, HostListener } from '@angular/core';

import { SeoService } from './shared/seo.service';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(private seo: SeoService) {
    this.seo.init();
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  @HostListener('click', ['$event'])
  handleLegacyFormClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const anchor = target.closest('a') as HTMLAnchorElement | null;
    const form = anchor?.closest('form') as HTMLFormElement | null;

    if (!anchor || !form) {
      return;
    }

    if (anchor.classList.contains('more_btn2')) {
      event.preventDefault();
      form.reset();
      form.classList.remove('form-submitted');
    }

    if (anchor.classList.contains('more_btn')) {
      event.preventDefault();
      form.classList.add('form-submitted');
    }
  }

  @HostListener('submit', ['$event'])
  handleLegacyFormSubmit(event: SubmitEvent): void {
    const form = event.target as HTMLFormElement | null;
    if (!form) {
      return;
    }

    event.preventDefault();
    form.classList.add('form-submitted');
  }
}
