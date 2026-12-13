// KIỂU DỮ LIỆU VÀ KHAI BÁO BIẾN
// typescript = javascript + type

import { baseUrl, click, tokenCybersoft } from "./env";
click()
console.log(tokenCybersoft)

// khai báo biến
// let, const (hằng số), var (ít dùng)
let age: number = 20;
let username: string = "John";
let isStudent: boolean = true;

// muốn setup vài dữ liệu cụ thể => union type
// VD: gender chỉ nhận nam hoặc nữ
let gender: "male" | "female" = "female"

// khai báo mảng dữ liệu
let numbers: number[] = [1, 2, 3, 4, 5];
let names: string[] = ["Alice", "Bob", "Charlie"];

console.log(age)
console.log(username)

// function
// ES6 script: tập hợp các cú pháp code javascript/typescript
// đơn giản, ngắn gọn, dễ hiểu
// 1. khai báo biến -> let, const
// 2. khai báo function -> arrow function
// JAVA: () -> {}
// typescript: () => {}
const sum = (num1: number, num2: number): number => {
    return num1 + num2;
}

console.log(sum(5, 10))

// clean code - giữ nguyên logic cũ, thêm logic mới
const sum1 = (num1: number, number2: number, num3?: number): number => {
    if (num3) {
        return num1 + number2 + num3;
    }
    return num1 + number2;
}

console.log(sum1(5, 10))

console.log(sum1(5, 10, 15))

// 3. template string
// cũng là 1 chuỗi (string) nhưng có thể chèn biến vào trong chuỗi
let ten: string = "Nguyen Van A"
let tuoi: number = 20
let message: string = `Tên: ${ten}, tuổi: ${tuoi}`
console.log(message)

let message1: string = `
    Tên: ${ten}
    Tuổi: ${tuoi}
`

console.log(message1)
// 4. destructuring
const person = {
    name: "John",
    age: 30,
    gender: "male"
}

// let ten1 = person.name
// let tuoi1 = person.age
// let gioiTinh = person.gender
// => code dài quá, bao nhiêu key thì bấy nhiêu biến
const {name: hoTen, age: tuoi1, gender: gioiTinh} = person
console.log(hoTen, tuoi1, gioiTinh)
const numbers1 = [1, 2, 3, 4, 5]
// 5. spread operator
const [first, second, ...rest] = numbers1
console.log(first, second, rest)
// Playwright: có nhiều object,  muốn lấy ra 1 số object cần thiết => destructuring
// async ({page}) => {}

// 6. rest parameter => skip vì playwright không dùng
// 7. default parameter
const greet = (name: String = "Guest") => {
    console.log(`Hello, ${name}!`);
}

greet();
greet("Alice");
// 8. modules
let baseURL = baseUrl
console.log(baseURL)

// 9. async-await
// kết quả trả về là Promise
const openBrowser = async (): Promise<void> => {
    console.log("Open browser")
}
openBrowser()

// 10. class
class LoginPage {
    // readonly: chỉ gán 1 lần duy nhất, không thể gán lại giá trị
    // Playwright: Locator
    readonly usernameInput: string
    readonly passwordInput: string
    readonly loginButton: string

    constructor() {
        this.usernameInput = "#username"
        this.passwordInput = "#password"
        this.loginButton = "#login-button"
    }

    async login(username: string, password: string): Promise<void> {
        // mở trình duyệt, nhập username, password, click login button
        console.log("Open browser")

        console.log(`Enter username: ${username}`)
        console.log(`Enter password: ${password}`)
        console.log("Click login button")
    }
}

// tạo 1 file test.ts để test class LoginPage
const loginPage = new LoginPage()
loginPage.login("testuser", "testpassword")
