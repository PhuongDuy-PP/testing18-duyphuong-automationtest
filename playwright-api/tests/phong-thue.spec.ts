import { test, expect } from '@playwright/test';
import data from '../data/phong-thue.json' with { type: 'json' };

test.describe('API phòng thuê', () => {
  for (const { caseName, id, status } of data.getById) {
    test(`GET /api/phong-thue/{id} - ${caseName}`, async ({ request }) => {
      const res = await request.get(`/api/phong-thue/${id}`);

      expect(res.status()).toBe(status);
      const body = await res.json();
      if (status === 200) expect(body.content.id).toBe(id);
      else expect(body.content).toBeNull();
    });
  }

  for (const { pageIndex, pageSize } of data.paging) {
    test(`phân trang phòng - trang ${pageIndex}, ${pageSize} dòng`, async ({ request }) => {
      const res = await request.get('/api/phong-thue/phan-trang-tim-kiem', {
        params: { pageIndex, pageSize },
      });

      expect(res.status()).toBe(200);
      const { content } = await res.json();
      expect(content).toEqual(expect.objectContaining({ pageIndex, pageSize }));
      expect(content.data.length).toBeLessThanOrEqual(pageSize);
    });
  }

  for (const { maViTri } of data.byViTri) {
    test(`lấy phòng theo vị trí ${maViTri}`, async ({ request }) => {
      const res = await request.get('/api/phong-thue/lay-phong-theo-vi-tri', {
        params: { maViTri },
      });

      expect(res.status()).toBe(200);
      const { content } = await res.json();
      for (const room of content) expect(room.maViTri).toBe(maViTri);
    });
  }
});
