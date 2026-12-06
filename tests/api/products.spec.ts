import { test, expect } from '@playwright/test';

const BASE = 'https://dummyjson.com';

test('GET - list products', async ({ request }) => {
  const res = await request.get(`${BASE}/products/1`);
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.id).toBe(1);
});

test('POST - create product', async ({ request }) => {
  const res = await request.post(`${BASE}/products/add`, {
    data: { title: 'Office Chair', price: 150 },
  });
  expect(res.status()).toBe(201);
  expect((await res.json()).title).toBe('Office Chair');
});

test('PUT - replace product', async ({ request }) => {
  const res = await request.put(`${BASE}/products/1`, {
    data: { title: 'New Title' },
  });
  expect(res.status()).toBe(200);
});

test('PATCH - update price', async ({ request }) => {
  const res = await request.patch(`${BASE}/products/1`, {
    data: { price: 99 },
  });
  expect(res.status()).toBe(200);
});

test('DELETE - remove product', async ({ request }) => {
  const res = await request.delete(`${BASE}/products/1`);
  expect(res.status()).toBe(200);
  expect((await res.json()).isDeleted).toBe(true);
});

test('GET - product not found', async ({ request }) => {
  const res = await request.get(`${BASE}/products/99999`);
  expect(res.status()).toBe(404);
});