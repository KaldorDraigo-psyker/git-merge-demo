class NotificationService {
    constructor() {
        this.notifications = [];
        this.settings = {
            enableInfo: true,
            enableWarning: true,
            enableError: true,
            maxHistorySize: 100
        };
    }

    /**
     * Отправить уведомление
     * @param {string} type - тип уведомления (info, warning, error)
     * @param {string} message - текст уведомления
     * @param {object} metadata - дополнительные данные
     */
    send(type, message, metadata = {}) {
        if (!this.isTypeEnabled(type)) {
            return false;
        }

        const notification = {
            id: this.generateId(),
            type: type,
            message: message,
            timestamp: new Date(),
            metadata: metadata,
            read: false
        };

        this.notifications.unshift(notification);
        this.trimHistory();
        console.log(`[${type.toUpperCase()}] ${message}`);
        return notification.id;
    }

    /**
     * Отправить информационное уведомление
     */
    info(message, metadata) {
        return this.send('info', message, metadata);
    }

    /**
     * Отправить предупреждение
     */
    warning(message, metadata) {
        return this.send('warning', message, metadata);
    }

    /**
     * Отправить уведомление об ошибке
     */
    error(message, metadata) {
        return this.send('error', message, metadata);
    }

    /**
     * Получить историю уведомлений
     */
    getHistory(limit = 10) {
        return this.notifications.slice(0, limit);
    }

    /**
     * Получить непрочитанные уведомления
     */
    getUnread() {
        return this.notifications.filter(n => !n.read);
    }

    /**
     * Отметить уведомление как прочитанное
     */
    markAsRead(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification) {
            notification.read = true;
            return true;
        }
        return false;
    }

    /**
     * Очистить историю
     */
    clearHistory() {
        this.notifications = [];
    }

    /**
     * Обновить настройки
     */
    updateSettings(newSettings) {
        this.settings = { ...this.settings, ...newSettings };
    }

    // Приватные методы
    isTypeEnabled(type) {
        switch (type) {
            case 'info': return this.settings.enableInfo;
            case 'warning': return this.settings.enableWarning;
            case 'error': return this.settings.enableError;
            default: return false;
        }
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    trimHistory() {
        if (this.notifications.length > this.settings.maxHistorySize) {
            this.notifications = this.notifications.slice(0, this.settings.maxHistorySize);
        }
    }
}

module.exports = NotificationService;
