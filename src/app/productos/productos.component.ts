import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent {
  constructor(public translate: TranslateService) {}
}

