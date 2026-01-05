/**
 * Mock Storage Service using LocalStorage
 */

const STORAGE_KEYS = {
    USERS: 'dietai_users',
    CURRENT_USER: 'dietai_current_user',
    PROFILES: 'dietai_profiles',
    DIET_PLANS: 'dietai_plans'
};

export const storage = {
    get: (key) => JSON.parse(localStorage.getItem(key)) || [],
    save: (key, data) => localStorage.setItem(key, JSON.stringify(data)),

    // Auth
    register: (userData) => {
        const users = storage.get(STORAGE_KEYS.USERS);
        if (users.find(u => u.email === userData.email)) return { error: 'User already exists' };

        const newUser = {
            ...userData,
            id: Date.now().toString(),
            trial_start_date: new Date().toISOString(),
            subscription_tier: 'free_trial'
        };
        users.push(newUser);
        storage.save(STORAGE_KEYS.USERS, users);
        return { success: true, user: newUser };
    },

    login: (email, password) => {
        const users = storage.get(STORAGE_KEYS.USERS);
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) return { error: 'Invalid credentials' };
        storage.save(STORAGE_KEYS.CURRENT_USER, user);
        return { success: true, user };
    },

    logout: () => {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    },

    getCurrentUser: () => {
        const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
        if (!user) return null;

        // Check trial status
        const startDate = new Date(user.trial_start_date);
        const today = new Date();
        const diffDays = Math.ceil((today - startDate) / (1000 * 60 * 60 * 24));

        if (diffDays > 30) {
            user.subscription_tier = 'expired';
        }

        return user;
    },

    updateProfile: (userId, profileData) => {
        const profiles = storage.get(STORAGE_KEYS.PROFILES);
        const existingIndex = profiles.findIndex(p => p.userId === userId);
        const newProfile = { ...profileData, userId, updatedAt: new Date().toISOString() };

        if (existingIndex > -1) {
            profiles[existingIndex] = newProfile;
        } else {
            profiles.push(newProfile);
        }

        storage.save(STORAGE_KEYS.PROFILES, profiles);
        return newProfile;
    },

    getProfile: (userId) => {
        const profiles = storage.get(STORAGE_KEYS.PROFILES);
        return profiles.find(p => p.userId === userId);
    },

    saveDietPlan: (userId, plan) => {
        const plans = storage.get(STORAGE_KEYS.DIET_PLANS);
        const existingIndex = plans.findIndex(p => p.userId === userId);
        const newPlan = { ...plan, userId };

        if (existingIndex > -1) {
            plans[existingIndex] = newPlan;
        } else {
            plans.push(newPlan);
        }

        storage.save(STORAGE_KEYS.DIET_PLANS, plans);
        return newPlan;
    },

    getDietPlan: (userId) => {
        const plans = storage.get(STORAGE_KEYS.DIET_PLANS);
        return plans.find(p => p.userId === userId);
    }
};
