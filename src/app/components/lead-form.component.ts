import { Component, inject, AfterViewInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService, LeadData } from '../services/api.service';
import { DittofeedService } from '../services/dittofeed.service';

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
  private readonly dittofeedService = inject(DittofeedService);
  private isBrowser: boolean;
  private formStarted = false;
  private formViewed = false;

  // Яндекс SmartCaptcha ключ
  private readonly CAPTCHA_SITEKEY = 'ysc1_qzPoYS4I12dX992wijhlkL3BnslhrvGS1LAGrRjk4e285445';
  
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

    if (this.isBrowser) {
      this.trackFormView();
    }
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  private trackFormView() {
    const formElement = document.querySelector('.lead-form-section');
    if (!formElement) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.formViewed) {
          this.formViewed = true;
          this.dittofeedService.track('form_viewed', {
            source: 'car-promo-3',
            location: 'lead_form_section'
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    observer.observe(formElement);
  }

  onFieldFocus(fieldName: string) {
    if (!this.formStarted) {
      this.formStarted = true;
      this.dittofeedService.track('form_started', {
        source: 'car-promo-3',
        firstField: fieldName
      });
    }
  }

  onFieldChange(fieldName: string, value?: string) {
    const normalizedValue = value ?? '';
    if (!this.formStarted && normalizedValue.length > 0) {
      this.formStarted = true;
      this.dittofeedService.track('form_started', {
        source: 'car-promo-3',
        firstField: fieldName
      });
    }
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
        const userId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this.dittofeedService.identifyAndTrack(
          userId,
          'lead_submitted',
          {
            name: this.formData.name,
            phone: this.formData.phone,
            preferredContact: this.formData.messenger || undefined,
          },
          {
            source: 'car-promo-3',
            budget: this.formData.budget || undefined,
            messenger: this.formData.messenger || undefined,
            hasComment: !!this.formData.comment,
          }
        );
        // Редирект на страницу "Спасибо"
        this.router.navigate(['/thank-you']);
      },
      error: (error) => {
        this.loading = false;
        this.error = 'Произошла ошибка. Попробуйте ещё раз.';
        this.dittofeedService.track('lead_submission_failed', {
          source: 'car-promo-3',
          error: error?.message || 'Unknown error'
        });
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
