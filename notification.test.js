const NotificationService = require('./notification');

function runNotificationTests() {
    console.log('�� Running NotificationService tests...\n');
    
    const service = new NotificationService();
    let testsRun = 0;
    let testsPassed = 0;

    // Тест 1: Создание уведомлений
    console.log('Test 1: Creating notifications');
    const infoId = service.info('Test info message');
    const warningId = service.warning('Test warning message');
    const errorId = service.error('Test error message');
    testsRun += 3;
    
    if (infoId && warningId && errorId) {
        console.log('✅ All notification types created successfully');
        testsPassed += 3;
    } else {
        console.log('❌ Failed to create notifications');
    }

    // Тест 2: История уведомлений
    console.log('\nTest 2: Notification history');
    const history = service.getHistory();
    testsRun++;
    
    if (history.length === 3) {
        console.log('✅ History contains correct number of notifications');
        testsPassed++;
    } else {
        console.log(`❌ Expected 3 notifications, got ${history.length}`);
    }

    // Тест 3: Непрочитанные уведомления
    console.log('\nTest 3: Unread notifications');
    const unread = service.getUnread();
    testsRun++;
    
    if (unread.length === 3) {
        console.log('✅ All notifications are unread initially');
        testsPassed++;
    } else {
        console.log(`❌ Expected 3 unread notifications, got ${unread.length}`);
    }

    // Тест 4: Отметка как прочитанное
    console.log('\nTest 4: Mark as read functionality');
    const marked = service.markAsRead(infoId);
    const newUnread = service.getUnread();
    testsRun += 2;
    
    if (marked) {
        console.log('✅ Notification marked as read');
        testsPassed++;
    } else {
        console.log('❌ Failed to mark notification as read');
    }
    
    if (newUnread.length === 2) {
        console.log('✅ Unread count decreased correctly');
        testsPassed++;
    } else {
        console.log(`❌ Expected 2 unread notifications, got ${newUnread.length}`);
    }

    // Тест 5: Настройки фильтрации
    console.log('\nTest 5: Filtering settings');
    service.updateSettings({ enableInfo: false });
    const filteredId = service.info('This should be filtered');
    testsRun++;
    
    if (!filteredId) {
        console.log('✅ Info notifications filtered correctly');
        testsPassed++;
    } else {
        console.log('❌ Info notifications not filtered');
    }

    // Тест 6: Метаданные
    console.log('\nTest 6: Metadata support');
    const metaId = service.error('Error with metadata', {
        code: 'ERR_001',
        component: 'auth'
    });
    const errorNotification = service.getHistory().find(n => n.id === metaId);
    testsRun++;
    
    if (errorNotification && errorNotification.metadata.code === 'ERR_001') {
        console.log('✅ Metadata stored correctly');
        testsPassed++;
    } else {
        console.log('❌ Metadata not stored correctly');
    }

    // Результаты тестов
    console.log(`\n📊 Test Results: ${testsPassed}/${testsRun} tests passed`);
    
    if (testsPassed === testsRun) {
        console.log('🎉 All tests passed!');
        return true;
    } else {
        console.log('😞 Some tests failed');
        return false;
    }
}

// Запуск тестов, если файл выполняется напрямую
if (require.main === module) {
    runNotificationTests();
}

module.exports = { runNotificationTests };
