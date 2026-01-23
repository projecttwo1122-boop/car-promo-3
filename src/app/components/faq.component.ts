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
      question: 'Сколько стоит подбор автомобиля?',
      answer: 'Стоимость услуги зависит от сложности подбора и ваших требований. Консультация бесплатная — оставьте заявку, и мы обсудим детали.',
      isOpen: false
    },
    {
      question: 'Как долго занимает подбор?',
      answer: 'В среднем от 3 до 14 дней в зависимости от ваших требований и наличия подходящих вариантов на рынке. Мы работаем до результата.',
      isOpen: false
    },
    {
      question: 'Какие гарантии вы предоставляете?',
      answer: 'Мы проверяем каждый автомобиль по 150+ пунктам, включая юридическую чистоту, техническое состояние и историю обслуживания. Даём письменное заключение по каждому авто.',
      isOpen: false
    },
    {
      question: 'Работаете ли вы с автомобилями из-за рубежа?',
      answer: 'Да, мы помогаем с подбором и доставкой автомобилей из Европы, Кореи, Японии и других стран. Берём на себя все вопросы с растаможкой и оформлением.',
      isOpen: false
    },
    {
      question: 'Можно ли приехать на осмотр вместе с вами?',
      answer: 'Конечно! Мы всегда рады, когда клиент участвует в осмотре. Это помогает лучше понять ваши предпочтения и принять взвешенное решение.',
      isOpen: false
    }
  ];

  toggle(index: number) {
    this.faqItems[index].isOpen = !this.faqItems[index].isOpen;
  }
}
