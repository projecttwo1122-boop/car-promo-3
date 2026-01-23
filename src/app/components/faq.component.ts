import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="faq-section">
      <div class="section-deco">
        <div class="deco-cross cross-1"></div>
        <div class="deco-ring ring-1"></div>
      </div>

      <div class="container">
        <div class="section-header">
          <span class="section-label">FAQ</span>
          <h2 class="section-title">
            Частые <span class="gradient-text">вопросы</span>
          </h2>
          <p class="section-description">Ответы на популярные вопросы о нашей работе</p>
        </div>

        <div class="faq-list">
          <div class="faq-item" 
               *ngFor="let item of faqItems; let i = index"
               [class.active]="item.isOpen"
               [attr.data-index]="i">
            <button class="faq-question" (click)="toggle(i)">
              <span class="question-text">{{ item.question }}</span>
              <span class="question-icon">
                <span class="icon-line"></span>
                <span class="icon-line vertical"></span>
              </span>
            </button>
            <div class="faq-answer">
              <p>{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .faq-section {
      position: relative;
      padding: var(--space-4xl) 0;
      overflow: hidden;
    }

    .section-deco {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .section-deco .deco-cross {
      position: absolute;
      width: 25px;
      height: 25px;
      opacity: 0.12;
      
      &::before,
      &::after {
        content: '';
        position: absolute;
        background: var(--neon-cyan);
      }
      
      &::before {
        top: 50%;
        left: 0;
        width: 100%;
        height: 2px;
        transform: translateY(-50%);
      }
      
      &::after {
        left: 50%;
        top: 0;
        width: 2px;
        height: 100%;
        transform: translateX(-50%);
      }
    }

    .cross-1 {
      top: 10%;
      right: 8%;
    }

    .section-deco .deco-ring {
      position: absolute;
      border: 2px solid var(--neon-magenta);
      border-radius: 50%;
      opacity: 0.1;
    }

    .ring-1 {
      width: 60px;
      height: 60px;
      bottom: 15%;
      left: 5%;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 var(--space-lg);
    }

    .section-header {
      text-align: center;
      margin-bottom: var(--space-3xl);
    }

    .section-label {
      display: inline-block;
      font-size: var(--font-size-xs);
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--neon-cyan);
      margin-bottom: var(--space-md);
    }

    .section-title {
      margin: 0 0 var(--space-md);
    }

    .section-description {
      font-size: var(--font-size-base);
      color: var(--text-muted);
      margin: 0;
    }

    .faq-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }

    .faq-item {
      background: var(--glass-bg);
      backdrop-filter: var(--glass-blur);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      opacity: 0;
      animation: fadeIn 0.6s ease forwards;
      transition: var(--transition-base);
      
      @for $i from 0 through 10 {
        &[data-index="#{$i}"] {
          animation-delay: #{$i * 0.1}s;
        }
      }
      
      &:hover {
        border-color: rgba(0, 212, 255, 0.2);
      }
      
      &.active {
        border-color: rgba(0, 212, 255, 0.4);
        
        .faq-answer {
          max-height: 300px;
          padding: 0 var(--space-xl) var(--space-xl);
        }
        
        .icon-line.vertical {
          transform: rotate(90deg);
          opacity: 0;
        }
      }
    }

    .faq-question {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-md);
      padding: var(--space-xl);
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      transition: var(--transition-base);
    }

    .question-text {
      font-size: var(--font-size-base);
      font-weight: 500;
      color: var(--text-primary);
    }

    .question-icon {
      position: relative;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
    }

    .icon-line {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 14px;
      height: 2px;
      background: var(--neon-cyan);
      transform: translate(-50%, -50%);
      transition: var(--transition-base);
      
      &.vertical {
        transform: translate(-50%, -50%) rotate(90deg);
      }
    }

    .faq-answer {
      max-height: 0;
      padding: 0 var(--space-xl);
      overflow: hidden;
      transition: all 0.3s ease;
      
      p {
        font-size: var(--font-size-sm);
        line-height: 1.7;
        color: var(--text-secondary);
        margin: 0;
      }
    }

    @keyframes fadeIn {
      to {
        opacity: 1;
      }
    }

    @media (max-width: 768px) {
      .faq-section {
        padding: var(--space-3xl) 0;
      }
      
      .faq-question {
        padding: var(--space-lg);
      }
      
      .question-text {
        font-size: var(--font-size-sm);
      }
    }
  `]
})
export class FaqComponent {
  faqItems: FaqItem[] = [
    {
      question: 'Сколько стоит доставка автомобиля из-за рубежа?',
      answer: 'Стоимость зависит от страны, марки и года выпуска. В среднем: Корея — от 150 000 ₽, Япония — от 180 000 ₽, Европа — от 200 000 ₽. Точный расчёт — после выбора конкретного автомобиля.',
      isOpen: false
    },
    {
      question: 'Как долго ждать автомобиль из Кореи или Японии?',
      answer: 'Срок доставки: Корея — 3-4 недели, Япония — 4-6 недель, Европа — 2-3 недели. Сюда входит покупка на аукционе, логистика, растаможка и оформление документов.',
      isOpen: false
    },
    {
      question: 'Что такое СБКТС и ЭПТС?',
      answer: 'СБКТС — Свидетельство о безопасности конструкции ТС, обязательный документ для регистрации импортного авто. ЭПТС — электронный паспорт ТС, заменивший бумажный ПТС. Мы оформляем оба документа под ключ.',
      isOpen: false
    },
    {
      question: 'Есть ли гарантия на автомобиль?',
      answer: 'Мы проверяем каждый автомобиль перед покупкой. На авто из Кореи обычно сохраняется заводская гарантия. Дополнительно предоставляем отчёт о техническом состоянии и юридической чистоте.',
      isOpen: false
    },
    {
      question: 'Можно ли заказать конкретный автомобиль?',
      answer: 'Да, мы можем найти конкретную модель с нужной комплектацией и цветом. Отслеживаем аукционы и предложения дилеров, уведомляем вас о подходящих вариантах.',
      isOpen: false
    }
  ];

  toggle(index: number) {
    this.faqItems[index].isOpen = !this.faqItems[index].isOpen;
  }
}
