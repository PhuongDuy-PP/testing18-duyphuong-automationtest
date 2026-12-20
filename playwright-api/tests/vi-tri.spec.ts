import { test, expect } from '@playwright/test';
import data from '../data/vi-tri.json' with { type: 'json' };

test.describe('API vị trí', () => {
  test('GET /api/vi-tri trả về danh sách', async ({ request }) => {
    const res = await request.get('/api/vi-tri');

    expect(res.status()).toBe(200);
    const { content } = await res.json();
    expect(content.length).toBeGreaterThan(0);
    expect(content[0]).toEqual(
      expect.objectContaining({ id: expect.any(Number), tenViTri: expect.any(String) }),
    );
  });

  for (const { caseName, id, status } of data.getById) {
    test(`GET /api/vi-tri/{id} - ${caseName}`, async ({ request }) => {
      const res = await request.get(`/api/vi-tri/${id}`);

      expect(res.status()).toBe(status);
      const body = await res.json();
      if (status === 200) expect(body.content.id).toBe(id);
      else expect(body.content).toBeNull();
    });
  }

  for (const { pageIndex, pageSize } of data.paging) {
    test(`phân trang vị trí - trang ${pageIndex}, ${pageSize} dòng`, async ({ request }) => {
      const res = await request.get('/api/vi-tri/phan-trang-tim-kiem', {
        params: { pageIndex, pageSize },
      });

      expect(res.status()).toBe(200);
      const { content } = await res.json();
      expect(content).toEqual(expect.objectContaining({ pageIndex, pageSize }));
      expect(content.data.length).toBeLessThanOrEqual(pageSize);
    });
  }
});
