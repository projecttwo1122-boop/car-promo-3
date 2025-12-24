# VELOCITY - Car Promo 3

Премиальный лендинг для продажи автомобилей с уникальным неоновым дизайном.

## 🎨 Дизайн-концепт

**VELOCITY** — полная противоположность car-promo-2:

| car-promo-2 | car-promo-3 (VELOCITY) |
|-------------|------------------------|
| Тёмный фон | Светлый фон |
| Красные акценты | Неоновые градиенты (cyan, magenta, lime) |
| Геометрические brackets | Blob shapes с морфингом |
| Вертикальный скролл | Горизонтальный snap-scroll |
| Статичные линии | Animated gradient borders |
| Минималистичная типографика | Bold + Thin контраст |

## ✨ Уникальные фишки дизайна

### 1. Gradient Mesh Background
- Радиальные градиенты создают объёмный фон
- Тонкая noise-текстура для глубины

### 2. Morphing Blobs
- Анимированные blob-формы на фоне
- CSS `border-radius` анимации для морфинга

### 3. Glassmorphism Cards
- `backdrop-filter: blur()` для стеклянного эффекта
- Полупрозрачные фоны и границы

### 4. Horizontal Snap-Scroll Gallery
- Горизонтальная прокрутка галереи автомобилей
- `scroll-snap-type: x mandatory` для точного позиционирования

### 5. Animated Gradient Borders
- Анимированные градиентные рамки карточек
- `background-size: 200%` с анимацией позиции

### 6. Neon Color Palette
- Cyan: `#00D4FF`
- Magenta: `#FF00E5`
- Lime: `#39FF14`
- Orange: `#FF6B2C`

### 7. Outfit Font
- Современный геометрический шрифт
- Вес от 100 до 900

## 🏗️ Структура проекта

```
src/app/
├── components/
│   ├── intro-loader.component.*     # Морфинг-лоадер
│   ├── hero-section.component.*     # Hero с blob shapes
│   ├── what-we-do.component.*       # Фичи с градиентами
│   ├── cars-showcase.component.*    # Горизонтальная галерея
│   ├── why-us.component.*           # Манифест с hover-градиентами
│   ├── process.component.*          # Шаги с иконками
│   ├── lead-form.component.*        # Форма с glassmorphism
│   └── footer.component.*           # Футер с градиентной линией
├── pages/
│   └── home.page.*                  # Главная страница
├── services/
│   └── api.service.ts               # API для car-api
└── app.ts, app.routes.ts, app.config.ts
```

## 📱 Mobile-First

Все компоненты разработаны с приоритетом мобильной версии:

- Responsive typography с `clamp()`
- Touch-friendly элементы (min 44px)
- Safe area поддержка для notched устройств
- Адаптивные сетки `grid-template-columns`
- Оптимизированные анимации для мобильных

## 🚀 Запуск

```bash
# Установка зависимостей
npm install

# Development сервер
npm start
# Открыть http://localhost:4200

# Production build
npm run build

# Production сервер
node start.js
```

## 🌐 Деплой

### Railway
```bash
# railway.json уже настроен
railway up
```

### Docker
```bash
docker build -t car-promo-3 .
docker run -p 3000:3000 car-promo-3
```

## ⚙️ Конфигурация

### API URL
```typescript
// src/environments/environment.ts (development)
API_URL: 'http://localhost:3000'

// src/environments/environment.prod.ts (production)
API_URL: 'https://your-car-api.railway.app'
```

## 🎯 Технологии

- **Angular 20** - Standalone Components
- **TypeScript 5.8**
- **SCSS** - с CSS Variables
- **RxJS 7.8**
- **car-api** - NestJS backend

## 📐 CSS Variables

```scss
// Цвета
--neon-cyan: #00D4FF;
--neon-magenta: #FF00E5;
--neon-lime: #39FF14;
--neon-orange: #FF6B2C;

// Glassmorphism
--glass-bg: rgba(255, 255, 255, 0.6);
--glass-blur: blur(20px);

// Анимации
--transition-spring: 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
```

## 🔄 Отличия от car-promo-2

1. **Светлая тема** вместо тёмной
2. **Неоновые градиенты** вместо красных акцентов
3. **Blob shapes** вместо геометрических линий
4. **Glassmorphism** вместо flat дизайна
5. **Горизонтальный scroll** галереи вместо вертикального
6. **Outfit шрифт** вместо системного
7. **Animated borders** вместо статичных
8. **Morphing loader** вместо fade reveal

---

**VELOCITY** — Скорость. Стиль. Статус. 🚀
# car-promo-3
