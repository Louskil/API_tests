// Налаштування для тестів
const { BASE_URL, HEADERS } = require('../config/config');

// Глобальні змінні
global.TEST_CONFIG = {
  BASE_URL,
  HEADERS,
  TEST_TIMEOUT: 10000
};

// Глобальні функції для створення тестових даних
global.generateTestUser = () => ({
  name: `Test User ${Date.now()}`,
  email: `test${Date.now()}@example.com`,
  gender: 'male',
  status: 'active'
});

global.generateTestPost = (userId) => ({
  user_id: userId,
  title: `Test Post ${Date.now()}`,
  body: `This is test post content created at ${new Date().toISOString()}`
});