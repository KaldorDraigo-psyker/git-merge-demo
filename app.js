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
