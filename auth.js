class Authentication {
    constructor() {
        this.users = new Map();
    }
    
    register(username, password) {
        if (this.users.has(username)) {
            throw new Error('User already exists');
        }
        this.users.set(username, {
            password: this.hashPassword(password),
            createdAt: new Date()
        });
        return true;
    }
    
    login(username, password) {
        const user = this.users.get(username);
        if (!user) {
            return false;
        }
        return this.hashPassword(password) === user.password;
    }
    
    hashPassword(password) {
        // Простейший "хеш" для демонстрации
        return btoa(password);
    }
}

module.exports = Authentication;
