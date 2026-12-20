# Test API Airbnb (Playwright + TypeScript)

```bash
npm install
npm run test:get     # chỉ các test đọc dữ liệu
npm run test:write   # test đăng ký / đăng nhập (tạo dữ liệu thật)
npm test             # tất cả
npm run report       # xem report HTML
```

- `data/`: dữ liệu test (data driven), thêm case chỉ cần thêm dòng JSON
- `tests/`: kịch bản test
- `.env`: BASE_URL và TOKEN_CYBERSOFT (mẫu ở `.env.example`)

Không cần `npx playwright install` vì test API không dùng trình duyệt.
