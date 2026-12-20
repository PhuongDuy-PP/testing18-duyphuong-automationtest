import { test, expect } from '@playwright/test';
import data from '../data/auth.json' with { type: 'json' };

// @write: các test này tạo dữ liệu thật trên server
test.describe('API auth', { tag: '@write' }, () => {
  for (const [index, { caseName, user }] of data.signupSuccess.entries()) {
    test(`đăng ký rồi đăng nhập - ${caseName}`, async ({ request }) => {
      // email phải là duy nhất mỗi lần chạy
      const email = `pw_${Date.now()}_${index}@example.com`;
      let userId: number | undefined;

      try {
        const signup = await request.post('/api/auth/signup', { data: { ...user, email } });
        expect(signup.status()).toBe(200);
        const created = (await signup.json()).content;
        userId = created.id;
        expect(created.email).toBe(email);

        const signin = await request.post('/api/auth/signin', {
          data: { email, password: user.password },
        });
        expect(signin.status()).toBe(200);
        const { content } = await signin.json();
        expect(content.token).toBeTruthy();
      } finally {
        // dọn dữ liệu test
        if (userId) await request.delete('/api/users', { params: { id: userId } });
      }
    });
  }

  for (const { caseName, body, status } of data.signinFail) {
    test(`đăng nhập thất bại - ${caseName}`, async ({ request }) => {
      const res = await request.post('/api/auth/signin', { data: body });

      expect(res.status()).toBe(status);
    });
  }
});
