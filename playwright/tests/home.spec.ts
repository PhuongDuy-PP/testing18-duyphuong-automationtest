// import test, { expect } from "@playwright/test";
// thay thế bằng test, expect từ fixtures
import { expect, test } from "../fixtures/fixtures";
import * as allure from "allure-js-commons";
// LƯU Ý: NÊN move logic tạo page vào trong fixture của playwright (ưu tiên cao) hoặc beforeEach()
// lợi ích:
// - tránh lặp code
// - tập hợp các logic quan trọng của playwright. VD: {page} là fixture của playwright

//epic - feature - story - tc
test.describe("Home Page", () => {
  //before each: xử lý logic trước khi chạy từng test script
  test.beforeEach(async ({ homePage }) => {
    await allure.epic("Website");
    await allure.feature("HomePage");

    await test.step("Mở trang Home", async () => {
      await homePage.open();
    });
  });

  test("Kiểm tra xuất hiện logo, icon, các thành phố", async ({ homePage }) => {
    await allure.story("HomePage UI");
    await allure.severity("critical");

    // const homePage = new HomePage(page)
    await test.step("Kiểm tra xuất hiện logo, icon, các thành phố", async () => {
      const isVisible = await homePage.checkHomePage();
      expect(isVisible).toBeTruthy();
    });
  });

  test("Kiểm tra xuất hiện các menu trên page Home", async ({ homePage }) => {
    await allure.story("HomePage UI");
    await allure.severity("low");

    // const homePage = new HomePage(page)
    await test.step("Kiểm tra xuất hiện các menu trên page Home", async () => {
      const isVisible = await homePage.checkHomeMenu();
      expect(isVisible).toBeTruthy();
    });
  });

  test("Kiểm tra xuất hiện h1 trên page Home", async ({ homePage }) => {
    await allure.story("HomePage UI");
    await allure.severity("minor");

    // const homePage = new HomePage(page)
    await test.step("Kiểm tra xuất hiện h1 trên page Home", async () => {
      const isVisible = await homePage.checkHeading();
      expect(isVisible).toBeTruthy();
    });
  });

  test("Kiểm tra các thành phố trên page Home", async ({ homePage }) => {
    await allure.story("HomePage UI");
    await allure.severity("minor");

    await test.step("Kiểm tra các thành phố trên page Home", async () => {
      const isVisible = await homePage.checkCity();
      expect(isVisible).toBeTruthy();
    });
  });

  test("Kiểm tra nút trên page Home", async ({ homePage }) => {
    await allure.story("HomePage UI");
    await allure.severity("minor");

    await test.step("Kiểm tra nút trên page Home", async () => {
      const isVisible = await homePage.checkHomeButton();
      expect(isVisible).toBeTruthy();
    });
  });

  test("Kiểm tra search btn", async ({ homePage }) => {
    await allure.story("HomePage UI");
    await allure.severity("minor");

    const isVisible = await homePage.checkSearchBtn();
    expect(isVisible).toBeTruthy();
  });
});
