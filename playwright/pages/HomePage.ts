import { Locator, Page } from "@playwright/test";

export class HomePage {
    // liệt kê các phần tử trên trang
    // logo
    readonly logo: Locator
    // icon
    readonly icon: Locator
    // các thành phố
    readonly city: Locator
    page: Page

    constructor(page: Page) {
        this.page = page
        this.logo = page.getByAltText('Cyber Logo')
        // this.logo = page.getByRole('link', {name: 'Cybersoft'})
        this.icon = page.locator('//img[@src="https://cdn-icons-png.flaticon.com/512/6596/6596121.png"]')
        // href^="/rooms/" nghĩa là lấy tất cả các thẻ a có href bắt đầu bằng /rooms/
        // VD: /rooms/ho-chi-minh, /rooms/da-nang
        this.city = page.locator('a[href^="/rooms/"]')
    }

    open = async (): Promise<void> => {
        await this.page.goto('https://demo5.cybersoft.edu.vn')
    }

    // kiểm tra xuất hiện các menu trên page Home
    checkHomeMenu = async (): Promise<boolean> => {
        // tạo biến liêt kê các menu
        const menuList = ["Home", "About", "Services", "Pricing", "Contact"]
        let isVisible = false
        // vì các menu đang dùng thẻ a, nên trong hàm getByRole() sẽ dùng role link
        for (const menu of menuList) {
            let menuLocator = await this.page.getByRole('link', {name: menu, exact: true})
            if (await menuLocator.isVisible()) {
                isVisible = true
            }
        }
        return isVisible
    }

    checkHeading = async (): Promise<boolean> => {
        let heading1 = this.page.getByRole('heading', {level: 1, name: 'ở bất cứ đâu'})
        let isVisible = false
        if (await heading1.isVisible()) {
            isVisible = true
        }
        return isVisible
    }

    // kiểm tra xuất hiện logo, icon, các thành phố trên page Home
    checkHomePage = async (): Promise<boolean> => {
        let isVisible = false
        if (await this.logo.isVisible()){
            isVisible = true
        }
        if (await this.icon.isVisible()){
            isVisible = true
        }

        // vì locator city trả về nhiều element nên không dùng trực tiếp isVisible
        // => first() để lấy element đầu tiên trong danh sách các element
        if (await this.city.first().isVisible()) {
            isVisible = true
        }
        return isVisible
    }

    checkCity = async (): Promise<boolean> => {
        let isVisible = false
        // liệt kê các thành phố sau khi lấy từ href của thẻ a
        let cityLocatorList = await this.city.all()
        for (const city of cityLocatorList) {
            // in ra thông tin của thành phố: tên thành phố, href của thẻ a
            let cityName = await city.textContent() // lấy text của thẻ a
            // VD: <a>Hồ Chí Minh</a> => cityName = "Hồ Chí Minh"
            // liệt kê tất cả các attribute của thẻ a
            let cityAttributes = await city.evaluate(el => el.getAttributeNames())
            console.log(cityAttributes)
            console.log(await city.getAttribute('class'))

            let cityHref = await city.getAttribute('href')
            console.log(`Tên thành phố: ${cityName}, href: ${cityHref}`)
        }
        return true
    }

    // check các nút: loại nơi ở, giá, đặt ngay có tren page Home
    checkHomeButton = async (): Promise<boolean> => {
        let isVisible = false
        // tìm nút "loại nơi ở"
        let loaiNoiOBtn = this.page.getByRole('button', {name: 'loại nơi ở'})
        if (await loaiNoiOBtn.isVisible()) {
            isVisible = true
        }
        return isVisible
    }

    checkSearchBtn = async (): Promise<boolean> => {
        let isVisible = false
        // vì nút search đang dùng dạng div, nhưng có thẻ svg bên trong
        // getByRole => img, name => "Search" (lấy từ thẻ svg)
        // nếu thấy role="img" và aria-label="search"
        let searchBtn = this.page.getByRole('img', {name: 'search'})
        if (await searchBtn.isVisible()) {
            isVisible = true
        }

        // click vào nút search => tìm 2 nút + và -
        await searchBtn.click()
        // khi click vào sẽ xuất hiện dropdown, trong đó chứa 2 nút + và -
        let plusBtn = this.page.getByRole('button', {name: '+'})
        let minusBtn = this.page.getByRole('button', {name: '-'})
        if (await plusBtn.isVisible() && await minusBtn.isVisible()) {
            isVisible = true
        }
        return isVisible
    }
}