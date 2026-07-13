import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '../shared/translate.service';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

@Component({
  standalone: false,
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {
  form: ContactForm = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  submitted = false;
  sending = false;
  sendSuccess = false;
  sendError = false;

  constructor(
    public translate: TranslateService,
    private http: HttpClient
  ) {}

  get isEnglish(): boolean {
    return this.translate.currentLang === 'en';
  }

  submitContact(): void {
    this.submitted = true;
    this.sendSuccess = false;
    this.sendError = false;

    if (!this.isValidForm()) {
      return;
    }

    this.sending = true;
    this.http.post<{ status: string }>('/api/contact', {
      name: this.form.name.trim(),
      email: this.form.email.trim(),
      phone: this.form.phone.trim(),
      message: this.form.message.trim()
    }).subscribe({
      next: response => {
        this.sending = false;
        this.sendSuccess = response.status === 'success';
        this.sendError = !this.sendSuccess;

        if (this.sendSuccess) {
          this.resetForm(false);
        }
      },
      error: () => {
        this.sending = false;
        this.sendError = true;
      }
    });
  }

  resetForm(clearMessages = true): void {
    this.form = {
      name: '',
      email: '',
      phone: '',
      message: ''
    };
    this.submitted = false;
    this.sending = false;

    if (clearMessages) {
      this.sendSuccess = false;
      this.sendError = false;
    }
  }

  isInvalid(field: keyof ContactForm): boolean {
    if (!this.submitted) {
      return false;
    }

    switch (field) {
      case 'name':
        return this.form.name.trim().length < 2;
      case 'email':
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email.trim());
      case 'phone':
        return this.form.phone.trim() !== '' && !/^[0-9+\-\s()]+$/.test(this.form.phone.trim());
      case 'message':
        return this.form.message.trim().length < 20;
      default:
        return false;
    }
  }

  private isValidForm(): boolean {
    return !this.isInvalid('name')
      && !this.isInvalid('email')
      && !this.isInvalid('phone')
      && !this.isInvalid('message');
  }
}
