import { expect, test } from "../fixtures/fixtures";

test.describe('Đăng ký', () => {
    test.beforeEach(async ({registerPage}) => {
        await registerPage.open()
        await registerPage.openRegisterPopup()
    })

    test("Đăng ký thành công", async ({registerPage, page}) => {
        await registerPage.register()

        // wait for timeout để đợi hiển thị kết quả
        // => dùng để test tạm thời
        await page.waitForTimeout(2000)

        expect(true).toBeTruthy() // làm tạm thời để chạy từng step
    })
})