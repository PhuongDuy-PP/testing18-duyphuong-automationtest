
// flow:
// - kế thùa lại object test của playwright và bổ sung các page vào trong test
import {test as base} from '@playwright/test'
import { HomePage } from '../pages/HomePage'

type Fixtures = {
    homePage: HomePage
}

export const test = base.extend<Fixtures>({
    // khi thêm page vào fixture cần thỏa các điều kiện sau:
    // - dùng keyword use()
    // - bên trong use() tạo đối tượng page tương ứng
    homePage: async ({page}, use) => {
        await use(new HomePage(page))
    }
})

// export expect ở trong này để sử dụng trong các test
export {expect} from '@playwright/test'