console.log('Main application');

const UserProfile = require('./profile');
// Создаем тестовый профиль
const user = new UserProfile('Иван Иванов', 'ivan@example.com');
console.log('User profile created:', user.getProfileInfo());

// Инициализация приложения
console.log('Application started successfully');
