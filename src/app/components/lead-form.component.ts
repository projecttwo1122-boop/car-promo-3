import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, LeadData } from '../services/api.service';

@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lead-form.component.html',
  styleUrls: ['./lead-form.component.scss']
})
export class LeadFormComponent {
  private readonly api = inject(ApiService);

  formData: LeadData = {
    name: '',
    phone: '',
    messenger: '',
    budget: '',
    comment: ''
  };

  loading = false;
  submitted = false;
  error = '';

  messengers = [
    { value: 'telegram', label: 'Telegram', iconType: 'telegram' },
    { value: 'whatsapp', label: 'WhatsApp', iconType: 'whatsapp' },
    { value: 'phone', label: 'Звонок', iconType: 'phone' }
  ];

  budgets = [
    { value: 'до 2 млн', label: 'До 2 млн ₽' },
    { value: '2-5 млн', label: '2 — 5 млн ₽' },
    { value: '5-10 млн', label: '5 — 10 млн ₽' },
    { value: 'от 10 млн', label: 'От 10 млн ₽' }
  ];

  onSubmit() {
    if (!this.formData.name || !this.formData.phone) {
      this.error = 'Пожалуйста, заполните имя и телефон';
      return;
    }

    this.loading = true;
    this.error = '';

    this.api.submitLead(this.formData).subscribe({
      next: () => {
        this.loading = false;
        this.submitted = true;
        this.resetForm();
      },
      error: () => {
        this.loading = false;
        this.error = 'Произошла ошибка. Попробуйте ещё раз.';
      }
    });
  }

  private resetForm() {
    this.formData = {
      name: '',
      phone: '',
      messenger: '',
      budget: '',
      comment: ''
    };
  }

  closeSuccess() {
    this.submitted = false;
  }
}
