import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import pages.LoginPage;
import pages.MenuPage;

public class MenuTest extends BaseTest{

    @BeforeMethod
    public void loginFirst() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login("standard_user", "secret_sauce");
    }

    @Test
    public void geoLocation() throws InterruptedException {
        MenuPage menuPage = new MenuPage(driver);
        menuPage.openGeoLocation();
        menuPage.allowPermission();
        menuPage.setLocation(10.7769, 106.7009);

        Assert.assertTrue(menuPage.checkLocation());
    }
}
