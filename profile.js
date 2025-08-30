class UserProfile {
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.createdAt = new Date();
    }
    
    updateEmail(newEmail) {
        this.email = newEmail;
        console.log(`Email updated to: ${newEmail}`);
    }
    
    getProfileInfo() {
        return {
            name: this.name,
            email: this.email,
            memberSince: this.createdAt
        };
    }
}

module.exports = UserProfile;
