import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DittofeedService } from '../services/dittofeed.service';

@Component({
  selector: 'app-thank-you',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="thank-you-page">
      <div class="thank-you-container">
        <div class="success-icon">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="40" r="38" stroke="currentColor" stroke-width="4"/>
            <path d="M24 40L35 51L56 30" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        
        <h1 class="thank-you-title">СПАСИБО ЗА ЗАЯВКУ!</h1>
        
        <p class="thank-you-text">
          Мы получили вашу заявку и свяжемся с вами<br>
          в ближайшее время для уточнения деталей.
        </p>
        
        <div class="info-block">
          <p class="info-text">
            Обычно мы отвечаем в течение <strong>1 часа</strong><br>
            в рабочее время (с 9:00 до 21:00)
          </p>
        </div>
        
        <a routerLink="/" class="back-button">
          ВЕРНУТЬСЯ НА ГЛАВНУЮ
        </a>
      </div>
    </div>
  `,
  styles: [`
    .thank-you-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0a0a0a 0%, #111 100%);
      padding: 40px 20px;
    }

    .thank-you-container {
      text-align: center;
      max-width: 500px;
      width: 100%;
    }

    .success-icon {
      color: #00D4FF;
      margin-bottom: 32px;
      animation: scaleIn 0.5s ease-out;
    }

    @keyframes scaleIn {
      0% {
        transform: scale(0);
        opacity: 0;
      }
      50% {
        transform: scale(1.1);
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }
    }

    .thank-you-title {
      font-size: 32px;
      font-weight: 700;
      color: #fff;
      margin: 0 0 24px 0;
      letter-spacing: 2px;
    }

    .thank-you-text {
      font-size: 18px;
      color: rgba(255, 255, 255, 0.8);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }

    .info-block {
      background: rgba(0, 212, 255, 0.05);
      border: 1px solid rgba(0, 212, 255, 0.2);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 40px;
    }

    .info-text {
      color: rgba(255, 255, 255, 0.7);
      font-size: 14px;
      line-height: 1.6;
      margin: 0;
    }

    .info-text strong {
      color: #00D4FF;
    }

    .back-button {
      display: inline-block;
      padding: 16px 48px;
      background: linear-gradient(135deg, #00D4FF 0%, #FF00E5 100%);
      color: #fff;
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      letter-spacing: 1px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .back-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
    }

    @media (max-width: 480px) {
      .thank-you-title {
        font-size: 24px;
      }
      
      .thank-you-text {
        font-size: 16px;
      }
      
      .contact-link {
        display: flex;
        margin: 0 0 12px;
        justify-content: center;
      }
    }
  `]
})
export class ThankYouPage implements OnInit {
  private dittofeedService = inject(DittofeedService);

  ngOnInit(): void {
    this.dittofeedService.track('thank_you_page_viewed', {
      source: 'car-promo-3',
      page: 'thank-you'
    });
  }
}
