export const authService = {
  async login(email, password) {
    const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    localStorage.setItem('fitnex_token', 'mock-jwt-token-12345');
    localStorage.setItem('current_user', JSON.stringify(user));
    return user;
  },

  async signup(username, email, password) {
    const users = JSON.parse(localStorage.getItem('mock_users') || '[]');
    let user = users.find(u => u.email === email);
    
    if (!user) {
      user = { username, email, password, token: 'mock-jwt-token-12345', nutritionPlan: null };
      users.push(user);
      localStorage.setItem('mock_users', JSON.stringify(users));
    }
    
    localStorage.setItem('fitnex_token', user.token);
    localStorage.setItem('current_user', JSON.stringify(user));
    return user;
  },

  async logout() {
    localStorage.removeItem('fitnex_token');
    localStorage.removeItem('current_user');
  },

  async verifyOTP(email, otp_code) {
    return { success: true, message: 'OTP verified' };
  }
};
