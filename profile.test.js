const UserProfile = require('./profile');

// Простые тесты
function testUserProfile() {
    console.log('Running UserProfile tests...');
    
    // Тест создания профиля
    const user = new UserProfile('Test User', 'test@example.com');
    console.assert(user.name === 'Test User', 'Name should be set correctly');
    console.assert(user.email === 'test@example.com', 'Email should be set correctly');
    
    // Тест обновления email
    user.updateEmail('new@example.com');
    console.assert(user.email === 'new@example.com', 'Email should be updated');
    
    console.log('All tests passed!');
}

testUserProfile();
