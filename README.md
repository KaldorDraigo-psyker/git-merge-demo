# Git Branches Demo

Демонстрационный проект для изучения работы с ветками в Git.

## Функциональность
- Профили пользователей (UserProfile)
- Система аутентификации (Authentication)
- Система уведомлений (NotificationService)
- Настройки приложения (Settings)

## Архитектура
```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   UserProfile   │    │  Authentication  │    │NotificationService│
├─────────────────┤    ├──────────────────┤    ├─────────────────┤
│ - name          │    │ - users Map      │    │ - notifications │
│ - email         │    │ - register()     │    │ - settings      │
│ - createdAt     │    │ - login()        │    │ - send()        │
│ + updateEmail() │    │ - hashPassword() │    │ - info()        │
│ + getProfile()  │    └──────────────────┘    │ - warning()     │
└─────────────────┘                            │ - error()       │
                                               │ - getHistory()  │
                                               │ - markAsRead()  │
                                               └─────────────────┘
```

## Файлы проекта

### Основные модули
- `app.js` - основное приложение и демонстрация функциональности
- `profile.js` - класс профиля пользователя
- `auth.js` - система аутентификации
- `notification.js` - сервис уведомлений
- `settings.js` - управление настройками приложения

### Тесты
- `profile.test.js` - тесты для профиля пользователя
- `notification.test.js` - тесты для системы уведомлений

### Документация
- `README.md` - описание проекта
- `.gitignore` - файлы для исключения из Git

## Система уведомлений

### Типы уведомлений
- **INFO** - информационные сообщения
- **WARNING** - предупреждения
- **ERROR** - сообщения об ошибках

### Возможности
- История уведомлений с ограничением размера
- Отслеживание прочитанных/непрочитанных уведомлений
- Фильтрация по типам уведомлений
- Поддержка метаданных
- Настраиваемые параметры

### Пример использования
```javascript
const NotificationService = require('./notification');
const notifications = new NotificationService();

// Отправка уведомлений
notifications.info('Операция выполнена успешно');
notifications.warning('Внимание: истекает срок лицензии');
notifications.error('Ошибка подключения', { code: 'CONN_ERROR' });

// Работа с историей
const history = notifications.getHistory(10);
const unread = notifications.getUnread();
```

## Запуск проекта

### Запуск основного приложения
```bash
node app.js
```

### Запуск тестов
```bash
# Тесты профиля пользователя
node profile.test.js

# Тесты системы уведомлений
node notification.test.js
```
