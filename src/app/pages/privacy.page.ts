import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacy',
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
          Политика <span class="gradient-text">конфиденциальности</span>
        </h1>
        <p class="last-updated">Дата последнего обновления: 23 января 2026 г.</p>

        <div class="content">
          <section>
            <h2>1. Общие положения</h2>
            <p>Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта VELOCITY (далее — «Сайт»).</p>
            <p>Используя Сайт и предоставляя свои персональные данные, Пользователь выражает согласие с условиями настоящей Политики.</p>
          </section>

          <section>
            <h2>2. Собираемые данные</h2>
            <p>Мы можем собирать следующие персональные данные:</p>
            <ul>
              <li>Имя и фамилия</li>
              <li>Контактный телефон</li>
              <li>Адрес электронной почты</li>
              <li>Предпочтения по автомобилям и бюджет</li>
              <li>Данные об использовании сайта (cookies, IP-адрес)</li>
            </ul>
          </section>

          <section>
            <h2>3. Цели обработки данных</h2>
            <p>Персональные данные обрабатываются в следующих целях:</p>
            <ul>
              <li>Обработка заявок на подбор автомобиля</li>
              <li>Связь с пользователем для консультации</li>
              <li>Улучшение качества обслуживания</li>
              <li>Отправка информационных сообщений (с согласия пользователя)</li>
              <li>Выполнение требований законодательства</li>
            </ul>
          </section>

          <section>
            <h2>4. Защита данных</h2>
            <p>Мы принимаем необходимые организационные и технические меры для защиты персональных данных от несанкционированного доступа, изменения, раскрытия или уничтожения.</p>
            <p>Доступ к персональным данным имеют только уполномоченные сотрудники, которые обязаны соблюдать конфиденциальность.</p>
          </section>

          <section>
            <h2>5. Передача данных третьим лицам</h2>
            <p>Мы не передаём персональные данные третьим лицам, за исключением случаев:</p>
            <ul>
              <li>Наличия согласия пользователя</li>
              <li>Требований законодательства РФ</li>
              <li>Необходимости для оказания услуг (партнёры, подрядчики)</li>
            </ul>
          </section>

          <section>
            <h2>6. Cookies</h2>
            <p>Сайт использует файлы cookies для улучшения пользовательского опыта, анализа трафика и персонализации контента. Вы можете отключить cookies в настройках браузера.</p>
          </section>

          <section>
            <h2>7. Права пользователя</h2>
            <p>Пользователь имеет право:</p>
            <ul>
              <li>Получить информацию об обработке своих данных</li>
              <li>Требовать исправления неточных данных</li>
              <li>Требовать удаления своих данных</li>
              <li>Отозвать согласие на обработку данных</li>
            </ul>
          </section>

          <section>
            <h2>8. Контакты</h2>
            <p>По вопросам, связанным с обработкой персональных данных, вы можете связаться с нами:</p>
            <ul>
              <li>Email: privacy&#64;velocity.ru</li>
              <li>Телефон: 8 (800) 123-45-67</li>
            </ul>
          </section>

          <section>
            <h2>9. Изменения политики</h2>
            <p>Мы оставляем за собой право вносить изменения в настоящую Политику. Актуальная версия всегда доступна на данной странице.</p>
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
export class PrivacyPage {}
