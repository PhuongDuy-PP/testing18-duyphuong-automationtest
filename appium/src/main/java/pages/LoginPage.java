package pages;

import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

public class LoginPage extends  BasePage{
//    locator
    private static final String USERNAME_INPUT = "test-Username";
    private static final String PASSWORD_INPUT = "test-Password";
    private static final String LOGIN_BUTTON = "test-LOGIN";
    private static final String ERROR_MESSAGE = "test-Error message";

    public LoginPage(AndroidDriver driver) {
        super(driver);
    }
//     action
    public void login(String username, String password) {
        typeText(USERNAME_INPUT, username);
        typeText(PASSWORD_INPUT, password);
        tap(LOGIN_BUTTON);
    }

    public String getErrorMessage() {
//        B1: tim locator cha: android.view.ViewGroups
        WebElement parent = waitFor(ERROR_MESSAGE);
//        B2: tim textview con nam trong locator cha: android.widget.TextView
        WebElement textView = parent.findElement(By.className("android.widget.TextView"));

//        B3: lay noi dung => getText()
        return textView.getText();
    }

//    ham kiem tra 1 trong cac locator xuất hiện (dùng cho flow logout)
    public boolean isDisplayed() {
        return waitFor(LOGIN_BUTTON).isDisplayed();
    }
}
