const baseUrl = "https://demo5.cybersoft.edu.vn"
const tokenCybersoft = "demo"

const click = () => {
    console.log("click")
}

// mặc định các biến, các hàm để chế độ private
// muốn expose ra ngoài => export

export {
    baseUrl,
    tokenCybersoft,
    click
}