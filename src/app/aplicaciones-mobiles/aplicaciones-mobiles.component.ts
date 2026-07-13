import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-aplicaciones-mobiles',
  templateUrl: './aplicaciones-mobiles.component.html',
  styleUrls: ['./aplicaciones-mobiles.component.css']
})
export class AplicacionesMobilesComponent {
  constructor(public translate: TranslateService) {}
}

