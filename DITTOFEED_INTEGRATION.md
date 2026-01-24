## Dittofeed Integration (car-promo-3)

### Конфигурация

Переменные окружения в `src/environments/environment.ts` и `src/environments/environment.prod.ts`:

```
DITTOFEED_API_URL=https://dittofeed-production-13d1.up.railway.app
DITTOFEED_API_KEY=<your-key>
```

### События

- `page_viewed`
- `form_viewed`
- `form_started`
- `lead_submitted`
- `lead_submission_failed`
- `cta_button_clicked`
- `footer_link_clicked`
- `thank_you_page_viewed`

### Где настроено

- Инициализация SDK: `src/app/app.ts`
- Сервис: `src/app/services/dittofeed.service.ts`
- Формы и CTA: `src/app/components/*`
- Страница спасибо: `src/app/pages/thank-you.page.ts`
