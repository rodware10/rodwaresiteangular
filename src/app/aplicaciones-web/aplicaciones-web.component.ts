import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-aplicaciones-web',
  templateUrl: './aplicaciones-web.component.html',
  styleUrls: ['./aplicaciones-web.component.css']
})
export class AplicacionesWebComponent {
  constructor(public translate: TranslateService) {}
}

