import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

import java.io.IOException;
import java.io.Reader;
import java.net.MalformedURLException;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Duration;
import java.util.HashMap;
import java.util.Map;
import java.util.Objects;
import java.util.Properties;

public class BaseTest {
//    define địa chỉ appium server localhost
    private static final String APPIUM_SERVER = "http://127.0.0.1:4723";

//    appium server của browser stack
    private static final String BROWSERSTACK_SERVER = "https://hub-cloud.browserstack.com/wd/hub";

//    define đường dẫn .apk để gửi appium server
    private static final String APP_PATH = Paths.get("apps", "Android.SauceLabs.Mobile.Sample.app.2.7.1.apk")
        .toAbsolutePath().toString();

//    đọc cấu hình từ config.properties
    private static final Properties CONFIG = loadConfig();

    protected AndroidDriver driver;

    private static Properties loadConfig() {
        Properties properties = new Properties();
//        load file thi phai dung try-catch
        try (Reader reader = Files.newBufferedReader(Path.of("config.properties"), StandardCharsets.UTF_8)) {
            properties.load(reader);
        } catch (IOException e) {
            throw new IllegalStateException("Khong doc duoc file config.properties");
        }
        return properties;
    }

//    tạo hàm để sử dụng các bien môi trường
    private static String config(String key) {
        String value = System.getProperty(key, CONFIG.getProperty(key));
//        kiem tra key-value co trong config properties
        if (value.isEmpty()) {
            throw new IllegalStateException("Khong co du lieu cho key: " + key);
        }
        return value;
    }

//    setUp session start device ảo cho từng test
    @BeforeMethod
    public void setUp() throws MalformedURLException {
        UiAutomator2Options options = new UiAutomator2Options()
                .setPlatformName("Android") // tên hệ điều hành
                .setAutomationName("UiAutomator2") // driver appium dùng cho android
//                .setDeviceName("emulator")
//                .setApp(APP_PATH) // appium tự cài app .apk
                .setAppWaitActivity("*")
                .setAppWaitDuration(Duration.ofSeconds(60))
                .setNewCommandTimeout(Duration.ofSeconds(120));

        String server;
        if (config("run.on").equalsIgnoreCase("browserstack")) {
            System.out.println("Run on BrowserStack");
            options.setDeviceName(config("browserstack.device")) // ten dien thoai
                    .setPlatformVersion(config("browserstack.os.version")) // phiên bản Android
                    .setApp(config("browserstack.app")); // địa chỉ file .apk trên browser stack

//            cần thêm thông tin để có thể connect tới browser stack
            Map<String, Object> bstackOptions = new HashMap<>();
//            tài khoản, access token, tên project trên dashboard, tên lần build, tên test case
            bstackOptions.put("userName", config("browserstack.username"));
            bstackOptions.put("accessKey", config("browserstack.access.key"));
            bstackOptions.put("projectName", "Appium Testing18");
            bstackOptions.put("buildName", "Appium test");
            bstackOptions.put("sessionName", "Test SauceLab");

            options.setCapability("bstack:options", bstackOptions);
            server = BROWSERSTACK_SERVER;
        } else if (config("run.on").equalsIgnoreCase("lambdatest")) {
            final String LAMBDATEST_HUB = "mobile-hub.lambdatest.com/wd/hub";
            Map<String, Object> ltOptions = new HashMap<>();

            ltOptions.put("deviceName", config("lambdatest.device"));
            ltOptions.put("platformVersion", config("lambdatest.os.version"));
            ltOptions.put("app", config("lambdatest.app"));
            ltOptions.put("project", "Appium Testing 18"); //lay ten project tren lambdatest
            ltOptions.put("build", "Appium test"); // gia lap
            ltOptions.put("name", "Test SauceLab"); // ten test case
            ltOptions.put("w3c", true); // chuan appium (bat buoc)

            options.setCapability("lt:options", options);
//            https://<username>:<key>@<url-hub>
            server = "https://" + config("lambdatest.username") + ":" + config("lambdatest.access.key")
                                + "@" + LAMBDATEST_HUB;
        }
        else { // run localhost
            options.setDeviceName("emulator")
                    .setApp(APP_PATH);
            server = APPIUM_SERVER;
        }

//        gửi yêu cầu tạo session tới appium server
        driver = new AndroidDriver(new URL(server), options);
    }
//    tearDown session sau khi test xong
    @AfterMethod(alwaysRun = true)
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
