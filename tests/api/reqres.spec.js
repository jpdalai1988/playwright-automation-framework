import { test, expect } from '@playwright/test';

let userId;

test.describe.serial('User CRUD API Tests', () => {

  test('Create User', async ({ request }) => {
    const response = await request.post('/api/users', {
      data: {
        name: 'JitendraD',
        job: 'QA'
      }
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.name).toBe('JitendraD');
    expect(body.job).toBe('QA');

    userId = body.id;
  });

  test('Get User Details', async ({ request }) => {
    const response = await request.get(`/api/users/${userId}`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data).toBeDefined();
    expect(body.data.id || body.id).toBe(userId);
  });

  test('Update User', async ({ request }) => {
    const response = await request.put(`/api/users/${userId}`, {
      data: {
        name: 'Jitendra Dalai',
        job: 'SDET'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe('Jitendra Dalai');
    expect(body.job).toBe('SDET');
  });

  test('Delete User', async ({ request }) => {
    const response = await request.delete(`/api/users/${userId}`);
    expect(response.status()).toBe(204);
  });

});
