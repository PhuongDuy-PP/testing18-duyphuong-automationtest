package tests;

import com.google.gson.Gson;
import io.qameta.allure.*;
import org.testng.Assert;
import org.testng.annotations.DataProvider;
import org.testng.annotations.Test;
import pages.LoginPage;
import utils.ConfigReader;

import java.io.InputStreamReader;
// keyword trong Agile/Scrum
// Epic -> 1 task bự: Authentication, authorization, user management
// 1 epic sẽ có nhiều feature (task): Authentication (login, register, forgot pass,...)
// 1 feature sẽ có nhiều story (user story): login (login email, login google,...)
// 1 story sẽ có nhiều test case: login success, login fail,...
// epic > feature > story > test case

@Epic("Authentication")
@Feature("Login")
public class LoginTest extends ParallelBaseTest{
    record LoginData(String username, String password, boolean success) {}

//    @DataProvider: Testng lay thong tin data roi chay test cho data do
//    B1: viet function doc data .json
//    Object[][] là data type ma testng hieu duoc
    @DataProvider(name = "loginData")
    public Object[][] loginDataProvider() {
//        doc file .json
        InputStreamReader reader = new InputStreamReader(
                LoginTest.class.getResourceAsStream("/login-data.json")
        );

//        Gson: bien json => object LoginData
        LoginData[] list = new Gson().fromJson(reader, LoginData[].class);
//        data mẫu
//        (Admin admin123 true)
//        (Admin fail_pass fail)
//        (fail_user fail_pass fail)
        Object[][] dataLogin = new Object[list.length][1];
        for (int i = 0; i < list.length; i++)
            dataLogin[i][0] = list[i];
        return dataLogin;
    }
//    B2: load data vao test case

    @Test(dataProvider = "loginData")
    public void testLoginData(LoginData data) throws InterruptedException {
        LoginPage loginPage = new LoginPage(getDriver(), getWait());
        loginPage.open();
        loginPage.login(data.username(), data.password());

        Thread.sleep(2000);
        Assert.assertEquals(getDriver().getCurrentUrl().contains("dashboard"), data.success());
    }


    @Story( "Login success")
    @Severity(SeverityLevel.CRITICAL)
    @Test(description = "Test login success")
    public void testLoginSuccess() throws InterruptedException {
//        tao doi tuong LoginPage
        LoginPage loginPage = new LoginPage(getDriver(), getWait());
        loginPage.open();
        loginPage.login(ConfigReader.get("username"), ConfigReader.get("password"));

//        so sanh expected voi actual
        String currentUrl = getDriver().getCurrentUrl();
        System.out.println(currentUrl);
        Assert.assertTrue(currentUrl.contains("dashboard"));
    }
}
