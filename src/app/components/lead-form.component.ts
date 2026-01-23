import { Component, inject, AfterViewInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService, LeadData } from '../services/api.service';

declare global {
  interface Window {
    smartCaptcha: {
      render: (container: string | HTMLElement, options: {
        sitekey: string;
        callback?: (token: string) => void;
        hl?: string;
      }) => number;
      reset: (widgetId: number) => void;
      getResponse: (widgetId: number) => string;
    };
  }
}

@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './lead-form.component.html',
  styleUrls: ['./lead-form.component.scss']
})
export class LeadFormComponent implements AfterViewInit, OnDestroy {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);
  private isBrowser: boolean;

  // Яндекс SmartCaptcha ключ
  private readonly CAPTCHA_SITEKEY = 'ysc1_kDLNC83JySJPBuBQcY1vGnC8Fi0tWpLtfLPXq8IW111e9f8f';
  
  private captchaWidgetId: number | null = null;
  captchaToken: string = '';
  captchaError = false;
  captchaEnabled = false;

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

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.captchaEnabled = this.CAPTCHA_SITEKEY.length > 0 && !this.CAPTCHA_SITEKEY.includes('Замените');
  }

  ngAfterViewInit() {
    if (this.isBrowser && this.captchaEnabled) {
      this.initCaptcha();
    }
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  private initCaptcha() {
    const checkCaptcha = setInterval(() => {
      if (window.smartCaptcha) {
        clearInterval(checkCaptcha);
        this.renderCaptcha();
      }
    }, 100);

    setTimeout(() => clearInterval(checkCaptcha), 10000);
  }

  private renderCaptcha() {
    const container = document.getElementById('captcha-container');
    if (container && window.smartCaptcha) {
      this.captchaWidgetId = window.smartCaptcha.render(container, {
        sitekey: this.CAPTCHA_SITEKEY,
        callback: (token: string) => {
          this.captchaToken = token;
          this.captchaError = false;
        },
        hl: 'ru'
      });
    }
  }

  onSubmit() {
    if (!this.formData.name || !this.formData.phone) {
      this.error = 'Пожалуйста, заполните имя и телефон';
      return;
    }

    // Проверяем капчу только если она включена
    if (this.captchaEnabled && !this.captchaToken) {
      this.captchaError = true;
      this.error = 'Пожалуйста, подтвердите, что вы не робот';
      return;
    }

    this.loading = true;
    this.error = '';
    this.captchaError = false;

    const dataToSend: LeadData = {
      ...this.formData,
    };
    
    if (this.captchaToken) {
      dataToSend.captchaToken = this.captchaToken;
    }

    this.api.submitLead(dataToSend).subscribe({
      next: () => {
        this.loading = false;
        // Редирект на страницу "Спасибо"
        this.router.navigate(['/thank-you']);
      },
      error: () => {
        this.loading = false;
        this.error = 'Произошла ошибка. Попробуйте ещё раз.';
        if (this.captchaEnabled) {
          this.resetCaptcha();
        }
      }
    });
  }

  private resetCaptcha() {
    if (this.captchaWidgetId !== null && window.smartCaptcha) {
      window.smartCaptcha.reset(this.captchaWidgetId);
      this.captchaToken = '';
    }
  }

  closeSuccess() {
    this.submitted = false;
  }
}
