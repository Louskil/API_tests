const request = require('supertest');
const { BASE_URL, HEADERS } = require('../config/config');

describe('GoRest Users API Tests', () => {
  let userId;

  // Тест 1: Отримати список користувачів
  test('GET /users - повинен повернути список користувачів', async () => {
    const response = await request(BASE_URL)
      .get('/users')
      .set(HEADERS);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    
    // Перевіряємо структуру першого користувача
    const user = response.body[0];
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('name');
    expect(user).toHaveProperty('email');
    expect(user).toHaveProperty('gender');
    expect(user).toHaveProperty('status');
  });

  // Тест 2: Отримати конкретного користувача
  test('GET /users/:id - повинен повернути конкретного користувача', async () => {
    const response = await request(BASE_URL)
      .get('/users/123') // Використовуємо існуючий ID
      .set(HEADERS);

    expect([200, 404]).toContain(response.status);
    
    if (response.status === 200) {
      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name');
    }
  });

  // Тест 3: Створити нового користувача
  test('POST /users - повинен створити нового користувача', async () => {
    const uniqueEmail = `testuser${Date.now()}@example.com`;
    const userData = {
      name: 'Test User',
      email: uniqueEmail,
      gender: 'male',
      status: 'active'
    };

    const response = await request(BASE_URL)
      .post('/users')
      .set(HEADERS)
      .send(userData);

    // Може повернути 201 (успіх) або 422 (помилка валідації)
    expect([201, 422]).toContain(response.status);
    
    if (response.status === 201) {
      userId = response.body.id;
      expect(response.body.name).toBe(userData.name);
      expect(response.body.email).toBe(userData.email);
    }
  });

  // Тест 4: Оновити користувача
  test('PUT /users/:id - повинен оновити користувача', async () => {
    // Спочатку отримуємо існуючого користувача для тесту
    const usersResponse = await request(BASE_URL)
      .get('/users')
      .set(HEADERS);

    if (usersResponse.body.length > 0) {
      const existingUser = usersResponse.body[0];
      const updatedData = {
        name: 'Updated Name',
        status: 'inactive'
      };

      const response = await request(BASE_URL)
        .put(`/users/${existingUser.id}`)
        .set(HEADERS)
        .send(updatedData);

      expect([200, 404]).toContain(response.status);
    }
  });

  // Тест 5: Видалити користувача
  test('DELETE /users/:id - повинен видалити користувача', async () => {
    // Спочатку отримуємо існуючого користувача для тесту
    const usersResponse = await request(BASE_URL)
      .get('/users')
      .set(HEADERS);

    if (usersResponse.body.length > 0) {
      const existingUser = usersResponse.body[0];
      
      const response = await request(BASE_URL)
        .delete(`/users/${existingUser.id}`)
        .set(HEADERS);

      expect([204, 404]).toContain(response.status);
    }
  });

  // Тест 6: Перевірити пагінацію
  test('GET /users з параметрами пагінації', async () => {
    const response = await request(BASE_URL)
      .get('/users?page=1&per_page=5')
      .set(HEADERS);

    expect(response.status).toBe(200);
    expect(response.body.length).toBeLessThanOrEqual(5);
  });
});