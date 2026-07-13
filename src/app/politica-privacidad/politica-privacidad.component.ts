import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-politica-privacidad',
  templateUrl: './politica-privacidad.component.html',
  styleUrls: ['./politica-privacidad.component.css']
})
export class PoliticaPrivacidadComponent {
  constructor(public translate: TranslateService) {}
}

