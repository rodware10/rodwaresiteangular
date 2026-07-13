import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-aplicaciones-escritorio',
  templateUrl: './aplicaciones-escritorio.component.html',
  styleUrls: ['./aplicaciones-escritorio.component.css']
})
export class AplicacionesEscritorioComponent {
  constructor(public translate: TranslateService) {}
}

