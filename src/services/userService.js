export const userService = {
  async savePreferences(preferences) {
    const user = JSON.parse(localStorage.getItem('current_user') || '{}');
    const updatedUser = { ...user, preferences, hasPreferences: true };
    localStorage.setItem('current_user', JSON.stringify(updatedUser));
    
    // Also update in mock_users array
    const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
    const userIndex = users.findIndex(u => u.email === user.email);
    if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('mock_users', JSON.stringify(users));
    }
    
    return { success: true };
  },

  async getProfile() {
    const token = localStorage.getItem('fitnex_token');
    if (!token) throw new Error('Unauthorized');
    const user = JSON.parse(localStorage.getItem('current_user'));
    if (!user) throw new Error('User not found');
    return user;
  }
};
