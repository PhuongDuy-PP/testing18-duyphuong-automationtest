import org.testng.Assert;
import org.testng.annotations.Test;
import pages.LoginPage;
import pages.ProductPage;

public class LoginTest extends BaseTest{
    private  static final String VALID_USER = "standard_user";
    private  static final String VALID_PASSWORD = "secret_sauce";

    @Test
    public void loginSuccess() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login(VALID_USER, VALID_PASSWORD);

        ProductPage productPage = new ProductPage(driver);

        Assert.assertTrue(productPage.isDisplayed());
    }

    @Test
    public void loginFail() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login("invalid_user", "invalid_password");

        String errorMessage = loginPage.getErrorMessage();

        Assert.assertEquals(errorMessage, "Username and password do not match any user in this service.");
    }
}
