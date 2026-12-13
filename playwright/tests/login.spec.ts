import { expect, test } from "../fixtures/fixtures";

// describe: tạo các nhóm test case có liên quan nhau
test.describe('Đăng nhập', () => {
    // vì login là popup nên các test case sẽ phải
    // 1. vào trang demo5
    // 2. mở popup login
    //  => berforeEach()
    test.beforeEach(async ({loginPage}) => {
        await loginPage.open()
        await loginPage.openLoginPopup()
    })

    // test case 1: login thành công
    test("Login thành công", async ({loginPage}) => {
        await loginPage.login('admin@gmail.com', '123456')

        // expect(true).toBeTruthy() // làm tạm thời để chạy từng step
        // kiểm tra xuất hiện chữ admin trên icon user
        await expect(loginPage.userMenuIcon).toContainText('admin')
    })
})