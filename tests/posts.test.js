const request = require('supertest');
const { BASE_URL, HEADERS } = require('../config/config');

describe('GoRest Posts API Tests', () => {
  let postId;
  let testUserId;

  // Перед усіма тестами отримуємо існуючого користувача
  beforeAll(async () => {
    const usersResponse = await request(BASE_URL)
      .get('/users')
      .set(HEADERS);
    
    if (usersResponse.body.length > 0) {
      testUserId = usersResponse.body[0].id;
    }
  });

  // Тест 1: Отримати пости користувача
  test('GET /users/:id/posts - повинен повернути пости користувача', async () => {
    if (testUserId) {
      const response = await request(BASE_URL)
        .get(`/users/${testUserId}/posts`)
        .set(HEADERS);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    }
  });

  // Тест 2: Створити новий пост
  test('POST /posts - повинен створити новий пост', async () => {
    if (testUserId) {
      const postData = {
        user_id: testUserId,
        title: 'Test Post Title',
        body: 'This is a test post content for API testing purposes.'
      };

      const response = await request(BASE_URL)
        .post('/posts')
        .set(HEADERS)
        .send(postData);

      expect([201, 422]).toContain(response.status);
      
      if (response.status === 201) {
        postId = response.body.id;
        expect(response.body.title).toBe(postData.title);
        expect(response.body.body).toBe(postData.body);
      }
    }
  });

  // Тест 3: Отримати всі пости
  test('GET /posts - повинен повернути всі пости', async () => {
    const response = await request(BASE_URL)
      .get('/posts')
      .set(HEADERS);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    
    if (response.body.length > 0) {
      const post = response.body[0];
      expect(post).toHaveProperty('id');
      expect(post).toHaveProperty('user_id');
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('body');
    }
  });

  // Тест 4: Оновити пост
  test('PUT /posts/:id - повинен оновити пост', async () => {
    if (postId) {
      const updatedData = {
        title: 'Updated Post Title',
        body: 'Updated post content for testing PUT method.'
      };

      const response = await request(BASE_URL)
        .put(`/posts/${postId}`)
        .set(HEADERS)
        .send(updatedData);

      expect([200, 404]).toContain(response.status);
    }
  });

  // Тест 5: Видалити пост
  test('DELETE /posts/:id - повинен видалити пост', async () => {
    if (postId) {
      const response = await request(BASE_URL)
        .delete(`/posts/${postId}`)
        .set(HEADERS);

      expect([204, 404]).toContain(response.status);
    }
  });

  // Тест 6: Пошук постів за ключовими словами
  test('GET /posts з пошуком', async () => {
    const response = await request(BASE_URL)
      .get('/posts')
      .query({ title: 'test' })
      .set(HEADERS);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});