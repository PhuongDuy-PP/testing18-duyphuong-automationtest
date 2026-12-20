import { test, expect } from '@playwright/test';
import cases from '../data/token.json' with { type: 'json' };
import { env } from '../utils/env.js';

test.describe('Kiểm tra tokenCybersoft', () => {
  for (const { caseName, headers } of cases) {
    test(`bị từ chối khi ${caseName}`, async ({ playwright }) => {
      // tạo context riêng để không dùng header mặc định trong config
      const api = await playwright.request.newContext({
        baseURL: env.baseURL,
        extraHTTPHeaders: headers as Record<string, string>,
      });

      const res = await api.get('/api/vi-tri');
      expect(res.status()).toBe(403);

      await api.dispose();
    });
  }
});
