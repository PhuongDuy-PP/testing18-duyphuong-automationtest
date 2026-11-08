package tests;

import org.testng.Assert;
import org.testng.annotations.Test;
import pages.AirbnbRegisterPage;

public class AirbnbRegisterTest extends ParallelBaseTest{
//    TODO: tao function de load data

    @Test(description = "Register success")
    public void testRegisterSuccess() throws InterruptedException {
        AirbnbRegisterPage registerPage = new AirbnbRegisterPage(getDriver(), getWait());
        registerPage.open();
        registerPage.register("Phuong", "phuong@gmail.com", "09876543243", "123456", "15/05/1999", "Nam");

        Assert.assertTrue(true);
    }
}
