import { test, expect } from '@playwright/test';

const BASE = 'https://jsonplaceholder.typicode.com';

test('get all posts returns a list', async ({ request }) => {
  const response = await request.get(`${BASE}/posts`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.length).toBe(100);
});

test('get one post returns the right post', async ({ request }) => {
  const response = await request.get(`${BASE}/posts/1`);
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body).toHaveProperty('title');
});

test('create a post returns 201', async ({ request }) => {
  const response = await request.post(`${BASE}/posts`, {
    data: {
      title: 'My first API test',
      body: 'Testing with Playwright',
      userId: 1,
    },
  });
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.title).toBe('My first API test');
  expect(body).toHaveProperty('id');
});

test('get a post that does not exist returns 404', async ({ request }) => {
  const response = await request.get(`${BASE}/posts/99999`);
  expect(response.status()).toBe(404);
});