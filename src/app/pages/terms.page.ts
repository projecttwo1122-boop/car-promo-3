import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="legal-page">
      <div class="container">
        <a routerLink="/" class="back-link">
          <svg class="back-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          На главную
        </a>
        
        <h1 class="page-title">
          Пользовательское <span class="gradient-text">соглашение</span>
        </h1>
        <p class="last-updated">Дата последнего обновления: 23 января 2026 г.</p>

        <div class="content">
          <section>
            <h2>1. Общие положения</h2>
            <p>Настоящее Пользовательское соглашение (далее — «Соглашение») регулирует отношения между владельцем сайта VELOCITY (далее — «Администрация») и пользователем сайта (далее — «Пользователь»).</p>
            <p>Использование Сайта означает полное и безоговорочное принятие условий настоящего Соглашения.</p>
          </section>

          <section>
            <h2>2. Предмет соглашения</h2>
            <p>Администрация предоставляет Пользователю доступ к информационным материалам Сайта и возможность оставлять заявки на услуги по подбору автомобилей.</p>
          </section>

          <section>
            <h2>3. Права и обязанности сторон</h2>
            <h3>3.1. Пользователь обязуется:</h3>
            <ul>
              <li>Предоставлять достоверную информацию при заполнении форм</li>
              <li>Не использовать Сайт в противоправных целях</li>
              <li>Не нарушать работоспособность Сайта</li>
              <li>Соблюдать авторские права на материалы Сайта</li>
            </ul>
            
            <h3>3.2. Администрация обязуется:</h3>
            <ul>
              <li>Обеспечивать работоспособность Сайта</li>
              <li>Обрабатывать заявки в разумные сроки</li>
              <li>Защищать персональные данные Пользователей</li>
            </ul>
          </section>

          <section>
            <h2>4. Услуги</h2>
            <p>Сайт предоставляет информацию об услугах по подбору автомобилей. Конкретные условия оказания услуг, стоимость и сроки согласовываются индивидуально после обработки заявки.</p>
            <p>Администрация не гарантирует наличие конкретных автомобилей и оставляет за собой право отказать в оказании услуг без объяснения причин.</p>
          </section>

          <section>
            <h2>5. Интеллектуальная собственность</h2>
            <p>Все материалы Сайта (тексты, изображения, дизайн, логотипы) являются интеллектуальной собственностью Администрации или её партнёров.</p>
            <p>Копирование, распространение или иное использование материалов без письменного согласия Администрации запрещено.</p>
          </section>

          <section>
            <h2>6. Ограничение ответственности</h2>
            <p>Администрация не несёт ответственности за:</p>
            <ul>
              <li>Временную недоступность Сайта</li>
              <li>Действия третьих лиц</li>
              <li>Убытки, возникшие в результате использования или невозможности использования Сайта</li>
              <li>Содержание внешних сайтов, на которые ведут ссылки</li>
            </ul>
          </section>

          <section>
            <h2>7. Разрешение споров</h2>
            <p>Все споры, возникающие в связи с настоящим Соглашением, разрешаются путём переговоров. При невозможности достичь согласия спор передаётся на рассмотрение в суд по месту нахождения Администрации в соответствии с законодательством Российской Федерации.</p>
          </section>

          <section>
            <h2>8. Изменение условий</h2>
            <p>Администрация вправе изменять условия Соглашения в одностороннем порядке. Изменения вступают в силу с момента публикации на Сайте. Продолжение использования Сайта после внесения изменений означает согласие с новыми условиями.</p>
          </section>

          <section>
            <h2>9. Контактная информация</h2>
            <p>По всем вопросам, связанным с настоящим Соглашением:</p>
            <ul>
              <li>Email: info&#64;velocity.ru</li>
              <li>Телефон: 8 (800) 123-45-67</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .legal-page {
      min-height: 100vh;
      padding: var(--space-xl) 0 var(--space-4xl);
      background: var(--bg-primary);
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 0 var(--space-lg);
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: var(--space-sm);
      color: var(--text-muted);
      text-decoration: none;
      font-size: var(--font-size-sm);
      margin-bottom: var(--space-xl);
      transition: var(--transition-base);

      &:hover {
        color: var(--neon-cyan);
      }
    }

    .back-icon {
      width: 20px;
      height: 20px;
    }

    .page-title {
      font-size: clamp(1.75rem, 5vw, 2.5rem);
      font-weight: 700;
      color: var(--text-primary);
      margin: 0 0 var(--space-sm);
    }

    .last-updated {
      color: var(--text-muted);
      font-size: var(--font-size-sm);
      margin: 0 0 var(--space-3xl);
    }

    .content {
      section {
        margin-bottom: var(--space-2xl);

        &:last-child {
          margin-bottom: 0;
        }
      }

      h2 {
        font-size: var(--font-size-lg);
        font-weight: 600;
        color: var(--text-primary);
        margin: 0 0 var(--space-md);
      }

      h3 {
        font-size: var(--font-size-base);
        font-weight: 500;
        color: var(--text-primary);
        margin: var(--space-lg) 0 var(--space-sm);

        &:first-child {
          margin-top: 0;
        }
      }

      p {
        font-size: var(--font-size-base);
        line-height: 1.7;
        color: var(--text-secondary);
        margin: 0 0 var(--space-md);

        &:last-child {
          margin-bottom: 0;
        }
      }

      ul {
        margin: 0 0 var(--space-md);
        padding-left: var(--space-lg);

        li {
          font-size: var(--font-size-base);
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: var(--space-xs);

          &::marker {
            color: var(--neon-cyan);
          }

          &:last-child {
            margin-bottom: 0;
          }
        }
      }
    }

    @media (max-width: 768px) {
      .legal-page {
        padding: var(--space-lg) 0 var(--space-3xl);
      }
    }
  `]
})
export class TermsPage {}
