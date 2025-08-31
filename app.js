console.log('Main application');

const UserProfile = require('./profile');
const Authentication = require('./auth');

// Создаем тестовый профиль
const user = new UserProfile('Иван Иванов', 'ivan@example.com');
console.log('User profile created:', user.getProfileInfo());

// Создаем систему аутентификации
const auth = new Authentication();
console.log('Authentication system initialized');

// Инициализация приложения
console.log('Application started successfully');

const NotificationService = require('./notification');

// Создаем сервис уведомлений
const notifications = new NotificationService();

// Демонстрация работы уведомлений
console.log('\n--- Демонстрация системы уведомлений ---');

// Отправляем различные типы уведомлений
notifications.info('Пользователь успешно авторизован', { userId: user.email });
notifications.warning('Низкий уровень дискового пространства', { available: '15%' });
notifications.error('Ошибка соединения с базой данных', {
    code: 'DB_CONNECTION_ERROR',
    attempt: 3
});

// Показываем историю уведомлений
console.log('\nИстория уведомлений:');
const history = notifications.getHistory(5);
history.forEach((notification, index) => {
    const time = notification.timestamp.toLocaleTimeString();
    console.log(`${index + 1}. [${time}] ${notification.type}: ${notification.message}`);
});

console.log(`\nВсего непрочитанных уведомлений: ${notifications.getUnread().length}`);
