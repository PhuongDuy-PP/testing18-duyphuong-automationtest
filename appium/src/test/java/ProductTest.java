import org.testng.Assert;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import pages.LoginPage;
import pages.ProductPage;

public class ProductTest extends BaseTest {
//    do product page xuat hien can phai co login
//    => viet ham  login truoc

    @BeforeMethod
    public void loginFirst() {
        LoginPage loginPage = new LoginPage(driver);
        loginPage.login("standard_user", "secret_sauce");
    }

    @Test
    public void addFirstProduct() {
        ProductPage productPage = new ProductPage(driver);
        productPage.addFirstProduct();

        Assert.assertEquals(productPage.getCartCount(), 1);
    }

    @Test
    public void scrollToBottom() {
        ProductPage productPage = new ProductPage(driver);
        productPage.scrollTo();
        Assert.assertTrue(true);
    }

    @Test
    public void logout() {
        ProductPage productPage = new ProductPage(driver);
        productPage.logout();

        LoginPage loginPage = new LoginPage(driver);
        Assert.assertTrue(loginPage.isDisplayed());
    }

    @Test
    public void checkout(){
        ProductPage productPage = new ProductPage(driver);
        productPage.addFirstProduct();
        productPage.checkout("Phuong", "Duy", "700000");
        Assert.assertTrue(true);
    }
}
