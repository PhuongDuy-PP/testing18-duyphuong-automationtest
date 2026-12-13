import { Locator, Page } from "@playwright/test";

// tạo interface RegisterInfo
interface RegisterInfo {
    name: string
    email: string
    password: string
    phone: string
    birthday: string
    gender: string
}

export class RegisterPage {
    readonly page: Page

    readonly userMenuIcon: Locator
        
    // popup login
    readonly dialog: Locator

    // trong form đăng ký
    readonly nameInput: Locator
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly phoneInput: Locator
    readonly birthdayInput: Locator
    readonly genderSelect: Locator
    readonly registerBtn: Locator
    readonly registerMenuItem: Locator // chữ Đăng ký trong dropdown menu

    constructor(page: Page) {
        this.page = page
        this.userMenuIcon = page.locator('nav button:has(img)')
        this.registerMenuItem = page.getByRole('button', {name: 'Đăng ký'})

        this.dialog = page.getByRole('dialog')

        // this.nameInput = this.dialog.locator('input#name')
        // <label for="name" class="" title=""><span class="block  text-sm font-medium text-gray-900">Name</span></label>
        // nếu thẻ label có for trùng với id của input
        // => getByLabel() sẽ tìm được input đó
        this.nameInput = this.dialog.getByLabel('Name')
        this.emailInput = this.dialog.getByLabel('Email')
        this.passwordInput = this.dialog.getByLabel('Password')
        this.phoneInput = this.dialog.getByLabel('Phone number')
        this.birthdayInput = this.dialog.getByPlaceholder('Chọn ngày sinh')
        // có thể dùng getByLabel cũng được

        this.genderSelect = this.dialog.getByLabel('Gender')
        this.registerBtn = this.dialog.getByRole('button', {name: 'Đăng ký'})
    }

    open = async (): Promise<void> => {
        await this.page.goto('https://demo5.cybersoft.edu.vn')
    }

    // mở popup đăng ký
    openRegisterPopup = async (): Promise<void> => {
        await this.userMenuIcon.click()
        await this.registerMenuItem.click()
    }

    // đăng ký với các thông tin name, email, password, phone, birthday, gender
    // LƯU Ý: nếu tạo đối tượng mà có nhiều tham số => nên tạo 1 object chứa
    // các tham số
    // B1: tạo interface RegisterInfo => done
    // B2: tạo data
    createData = (): RegisterInfo => {
        return {
            name: 'Nguyen Van Test',
            email: `test_${Date.now()}@gmail.com`,
            password: 'Test@123',
            phone: '0987654323',
            birthday: '10/10/2000',
            gender: 'Nam'
        }
    }

    register = async (): Promise<void> => {
        let data = this.createData()
        await this.nameInput.fill(data.name)
        await this.emailInput.fill(data.email)
        await this.passwordInput.fill(data.password)
        await this.phoneInput.fill(data.phone)

        // birthday: bấm vào ô input birthday => điền trực tiếp ngày sinh vào ô input
        // => bấm Enter để nhập ngày sinh
        await this.birthdayInput.click()
        await this.birthdayInput.fill(data.birthday)
        await this.birthdayInput.press('Enter')

        // gender: bấm vào ô select => chọn option Nam
        await this.genderSelect.click() // => mở dropdown
        // trong dropdown có nhiều option, trong mỗi thẻ option có title là Nam, Nữ
        // => getByTitle
        // do dropdown chưa có define trong RegisterPage
        // => dùng page để tìm thẻ option có title là Nam
        await this.page.getByTitle(data.gender).click()
        
        await this.registerBtn.click()
    }
}