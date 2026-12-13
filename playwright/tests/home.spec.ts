// import test, { expect } from "@playwright/test";
// thay thế bằng test, expect từ fixtures
import { expect, test } from "../fixtures/fixtures";
import { HomePage } from "../pages/HomePage";

// LƯU Ý: NÊN move logic tạo page vào trong fixture của playwright (ưu tiên cao) hoặc beforeEach()
// lợi ích:
// - tránh lặp code
// - tập hợp các logic quan trọng của playwright. VD: {page} là fixture của playwright

test("Kiểm tra xuất hiện logo, icon, các thành phố", async ({homePage}) => {
    // const homePage = new HomePage(page)
    await homePage.open()
    const isVisible = await homePage.checkHomePage()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra xuất hiện các menu trên page Home", async ({homePage}) => {
    // const homePage = new HomePage(page)
    await homePage.open()
    const isVisible = await homePage.checkHomeMenu()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra xuất hiện h1 trên page Home", async ({homePage}) => {
    // const homePage = new HomePage(page)
    await homePage.open()
    const isVisible = await homePage.checkHeading()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra các thành phố trên page Home", async ({homePage}) => {
    await homePage.open()
    const isVisible = await homePage.checkCity()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra nút trên page Home", async ({homePage}) => {
    await homePage.open()
    const isVisible = await homePage.checkHomeButton()
    expect(isVisible).toBeTruthy()
})

test("Kiểm tra search btn", async ({homePage}) => {
    await homePage.open()
    const isVisible = await homePage.checkSearchBtn()
    expect(isVisible).toBeTruthy()
})