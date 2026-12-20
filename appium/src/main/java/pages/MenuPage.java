package pages;

import io.appium.java_client.AppiumBy;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.TimeoutException;

public class MenuPage extends BasePage{
    private static final String MENU_BTN = "test-Menu";
    private static final String CLOSE_BTN = "test-Close";
    private static final String GEO_LOCATION = "test-GEO LOCATION";

//    hop thoai xin permission
    private static final String ALLOW_BTN = "new UiSelector().textContains(\"While using\")";

    public MenuPage (AndroidDriver driver) {
        super(driver);
    }

    public void openGeoLocation() {
        tap(MENU_BTN);
        tap(GEO_LOCATION);
    }

    public void allowPermission() {
//        doi toi da 5s de xuat hien hop thoai
//        neu khong hien thi hop thoai => bao loi
        try {
            By allowBtn = AppiumBy.androidUIAutomator(ALLOW_BTN);
            new WebDriverWait(driver, Duration.ofSeconds(5))
                    .until(ExpectedConditions.elementToBeClickable(allowBtn))
                    .click();
        } catch (Exception e) {
            System.out.println("Khong tim thay hop thoai");
        }
    }

    public boolean checkLocation() {
//        vi toa do doi 1 khoang thoi gian => doi den khi xuat hien toa do
        boolean latitude = new WebDriverWait(driver, Duration.ofSeconds(5))
                .until(d -> waitFor("test-latitude").getText().startsWith("10.77"));
        boolean longitude = new WebDriverWait(driver, Duration.ofSeconds(5))
                .until(d -> waitFor("test-longitude").getText().startsWith("106.70"));

        return latitude && longitude;
    }

//    Geo location
    public void setLocation(double latitude, double longtitude) {
//        dung appium de gia lap GPS tren device ao
        driver.executeScript("mobile: setGeolocation", Map.of("latitude", latitude, "longitude", longtitude));
    }
}
