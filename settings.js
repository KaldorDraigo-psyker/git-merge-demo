class Settings {
    constructor() {
        this.config = {
            theme: 'dark',
            language: 'ru',
            notifications: true
        };
    }
    
    updateSetting(key, value) {
        this.config[key] = value;
        console.log(`Setting ${key} updated to ${value}`);
    }
    
    getSettings() {
        return { ...this.config };
    }
}

module.exports = Settings;
