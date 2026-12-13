package pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.io.File;

public class MyInfoPage extends BasePage {
    private static final By AVATAR_IMG = By.xpath("//img[@class='employee-image']");

    private static final By UPLOAD_BTN = By.xpath("//button[contains(@class,'employee-image-action')]");

    private static final By FILE_INPUT = By.xpath("//input[@type='file']");

    private static final By SAVE_BTN = By.xpath("//button[@type='submit']");

    private static final By SUCCESS_TOAST = By.id("oxd-toaster_1");

    public MyInfoPage(WebDriver driver, WebDriverWait wait) {
        super(driver, wait);
    }

//    để vào page My info => 2 cách
//    C1: truy cập vào page với đường dẫn của page đó
//    C2: click vào nút MyInfo trong menu
    public void open() throws InterruptedException {
        By myInfoLocator = By.xpath("//span[text()='My Info']");
        WebElement myInfoMenu = wait.until(ExpectedConditions.visibilityOfElementLocated(myInfoLocator));
        myInfoMenu.click();

        wait.until(ExpectedConditions.visibilityOfElementLocated(AVATAR_IMG));
    }

    public void uploadAvatar(String imageName) throws  InterruptedException {

//        sau khi click xong menu => đợi xuất hiện AVATAR_IMG
//        elementToBeClickable vi avatarImg co the click duoc
        WebElement avatarImg = wait.until(ExpectedConditions.elementToBeClickable(AVATAR_IMG));
        avatarImg.click();

        WebElement uploadBtn = wait.until(ExpectedConditions.elementToBeClickable(UPLOAD_BTN));
        uploadBtn.click();

        WebElement fileInput = wait.until(ExpectedConditions.presenceOfElementLocated(FILE_INPUT));
//        LƯU Ý: vì inputFile Selenium không thể thao tác trực tiếp để tìm file hình
//        sendKeys để truyền đường dẫn tuyệt đối của hình cần upload
//        TIPS: lưu hình vào trong project
        String filePath = new File("src/test/resources/images/" + imageName).getAbsolutePath();
        fileInput.sendKeys(filePath);
        Thread.sleep(2000);

        WebElement saveBtn = wait.until(ExpectedConditions.elementToBeClickable(SAVE_BTN));
        saveBtn.click();
    }

    public boolean isSuccessUpload() {
        WebElement successToast = wait.until(ExpectedConditions.visibilityOfElementLocated(SUCCESS_TOAST));
        return successToast.isDisplayed();
    }
}
