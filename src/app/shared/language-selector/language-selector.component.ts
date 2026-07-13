import { Component } from '@angular/core';
import { TranslateService } from '../translate.service';

@Component({
  standalone: false,
  selector: 'app-language-selector',
  templateUrl: './language-selector.component.html',
  styleUrls: ['./language-selector.component.css']
})
export class LanguageSelectorComponent {
  constructor(public translate: TranslateService) {}

  setLanguage(lang: string): void {
    this.translate.setLanguage(lang).subscribe();
  }
}

