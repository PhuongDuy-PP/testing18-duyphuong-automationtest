package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class DashboardPage extends BasePage{
//<a data-v-6475d26d="" class="oxd-main-menu-item active" href="/web/index.php/admin/viewAdminModule">
    private static final By MENU_ADMIN = By.xpath("//a[@href='/web/index.php/admin/viewAdminModule']");
// //span[text()='Admin']
//    //a[.//span[text()='Admin']]
//    //a => tim tat ca cac the a co trong page
//    . => chinh the <a> dang xet
//    .//span => tim tat ca cac the span trong a
    private static final By ADMIN_HERDER = By.xpath("//h6[text()='Admin']");
    private static final By USER_DROPDOWN = By.xpath("//span[contains(@class,'oxd-userdropdown-tab')]");
    private static final By LOGOUT_BTN = By.xpath("//a[@href='/web/index.php/auth/logout']");


    public DashboardPage(WebDriver driver, WebDriverWait wait) {
        super(driver, wait);
    }

    public boolean isElementPresnt() throws InterruptedException {
        boolean checkLocators = true;
        WebElement menuAdmin = driver.findElement(MENU_ADMIN);
        if (!menuAdmin.isDisplayed()) {
            checkLocators = false;
            System.out.println("Khong tim thay locator menuAdmin");
            return checkLocators;
        }

        menuAdmin.click();
        WebElement adminHeader = wait.until(ExpectedConditions.visibilityOfElementLocated(ADMIN_HERDER));
        if (!adminHeader.isDisplayed()) {
            checkLocators = false;
            System.out.println("Khong tim thay locator adminHeader");
        }

//
//        return checkLocators;
        Thread.sleep(2000);
        return checkLocators;
    }

    public void logout() {
        WebElement userDropdown = wait.until(ExpectedConditions.visibilityOfElementLocated(USER_DROPDOWN));
        userDropdown.click();
        WebElement logoutBtn = wait.until(ExpectedConditions.elementToBeClickable(LOGOUT_BTN));
        logoutBtn.click();
    }
}
