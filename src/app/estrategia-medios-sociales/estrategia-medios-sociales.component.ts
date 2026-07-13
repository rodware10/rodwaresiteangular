import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-estrategia-medios-sociales',
  templateUrl: './estrategia-medios-sociales.component.html',
  styleUrls: ['./estrategia-medios-sociales.component.css']
})
export class EstrategiaMediosSocialesComponent {
  constructor(public translate: TranslateService) {}
}

