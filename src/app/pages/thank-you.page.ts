import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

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
            Обычно мы отвечаем в течение <strong>15 минут</strong><br>
            в рабочее время (с 9:00 до 21:00)
          </p>
        </div>
        
        <div class="contacts">
          <p class="contacts-title">Если у вас срочный вопрос:</p>
          <a href="tel:+79999999999" class="contact-link phone">
            <span class="material-icons-outlined">phone</span>
            +7 (999) 999-99-99
          </a>
          <a href="https://t.me/yourtelegram" target="_blank" class="contact-link telegram">
            <span class="material-icons-outlined">send</span>
            Telegram
          </a>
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
      margin-bottom: 32px;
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

    .contacts {
      margin-bottom: 40px;
    }

    .contacts-title {
      color: rgba(255, 255, 255, 0.6);
      font-size: 14px;
      margin: 0 0 16px 0;
    }

    .contact-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 24px;
      margin: 0 8px 12px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 8px;
      color: #fff;
      text-decoration: none;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .contact-link:hover {
      background: rgba(0, 212, 255, 0.1);
      border-color: rgba(0, 212, 255, 0.4);
      transform: translateY(-2px);
    }

    .contact-link .material-icons-outlined {
      font-size: 20px;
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
export class ThankYouPage {}
