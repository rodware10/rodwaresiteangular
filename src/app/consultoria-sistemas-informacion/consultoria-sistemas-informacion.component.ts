import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-consultoria-sistemas-informacion',
  templateUrl: './consultoria-sistemas-informacion.component.html',
  styleUrls: ['./consultoria-sistemas-informacion.component.css']
})
export class ConsultoriaSistemasInformacionComponent {
  constructor(public translate: TranslateService) {}
}

