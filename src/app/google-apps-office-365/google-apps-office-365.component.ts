import { Component } from '@angular/core';
import { TranslateService } from '../shared/translate.service';

@Component({
  standalone: false,
  selector: 'app-google-apps-office-365',
  templateUrl: './google-apps-office-365.component.html',
  styleUrls: ['./google-apps-office-365.component.css']
})
export class GoogleAppsOffice365Component {
  constructor(public translate: TranslateService) {}
}

