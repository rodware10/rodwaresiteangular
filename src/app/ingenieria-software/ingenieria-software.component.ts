import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-ingenieria-software',
  templateUrl: './ingenieria-software.component.html',
  styleUrls: ['./ingenieria-software.component.css']
})
export class IngenieriaSoftwareComponent {
  constructor(public translate: TranslateService) {}
}

