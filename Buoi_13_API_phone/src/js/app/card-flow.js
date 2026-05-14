import { el, state } from "./core.js"
import { capNhatSoLuongGioHang } from "./product-flow.js"

export const renderGioHang = () => {
    // nếu giỏ hàng rỗng thì hiển thị thông báo
    if (state.gioHang.length === 0) {
        el.popupGioHang.classList.remove("hidden")
        el.noiDungGioHang.innerHTML = `
            <h2>Giỏ hàng</h2>
            <p class="text-gray-500 text-center">Giỏ hàng của bạn đang trống</p>
        `
    }
    // tao html de hien thi gio hang 
    // list item -> map -> list html -> join("") -> string html -> innerHTML
    const contentHtmlList = state.gioHang.map((item) => {
        // them logic de disable button giam so luong khi so luong bang 1 khong cho giam nua
        // thêm logic disable button giảm số lượng khi số lượng bằng 1, không cho giảm nữa
        // toán tử ba ngôi là cách viết gọn của if else
        // điều kiện ? giá trị nếu đúng : giá trị nếu sai
        // let disableGiam;
        // if (item.soLuong === 1) {
        //     disableGiam = "disabled opacity-50 cursor-not-allowed"
        // } else {
        //     disableGiam = ""
        // }

        const disableGiam = item.soLuong === 1 ? "disabled opacity-50 cursor-not-allowed" : ""

        return `
             <div class="grid grid-cols-4 items-center justify-between gap-4 p-4 bg-white rounded-2xl shadow-md my-4">
                    <!-- ảnh + tên -->
                    <div class="flex items-center gap-4">
                        <img src=${item.img}
                            alt=${item.name} class="w-16 h-16 object-contain rounded-lg border">
                        <div>
                            <p class="font-semibold text-gray-800">${item.name}</p>
                            <p class="text-sm text-blue-500">${item.price.toLocaleString()} VND</p>
                        </div>
                    </div>
            
                    <!-- tăng giảm -->
                    <div class="flex items-center border rounded-lg overflow-hidden w-[25%]">
                        <button class="px-3 py-1 hover:bg-gray-100 ${disableGiam}" onclick="giamSoLuong(${item.id})">-
                        </button>
                        <span class="w-8 text-center font-medium">${item.soLuong}</span>
                        <button class=" px-3 py-1 hover:bg-gray-100" onclick="tangSoLuong(${item.id})">+</button>
                    </div>

                    <!-- thành tiền -->
                    <p class="w-28 text-right text-green-600 font-bold text-nowrap">
                        ${item.price * item.soLuong} VND
                    </p>

                    <!-- xoá -->
                    <button class="text-red-500 hover:text-red-700 text-lg font-medium" 
                    onclick="deleteSanPham(${item.id})">
                        Xóa
                    </button>

                </div>
        `
    })

    // gộp tất cả html lai thanh chuoi va hien thi len trang 
    el.noiDungGioHang.innerHTML = contentHtmlList.join("")
    // logic tinh tong tien trong gio hang
    const tinhTongTien = state.gioHang.reduce((tong, item) => tong + item.price * item.soLuong, 0)

    // ghep html hien thi tong tien vao cuoi noi dung gio hang
    el.noiDungGioHang.innerHTML += `
        <p class="w-full text-right text-green-600 font-bold text-nowrap">
                        ${tinhTongTien.toLocaleString()} VND
        </p> 
        `

    // remove class hidden
    el.popupGioHang.classList.remove("hidden")
}
el.btnGioHang.addEventListener("click", renderGioHang)

window.tangSoLuong = (phoneId) => {
    //tim san pham trong gio hang dua tren id
    const item = state.gioHang.find((phone) => phone.id == phoneId)
    // neu khong tim thay bao loi
    if (!item) {
        alert("khong tim thay san pham")
        return
    }
    // neu tim thay san pham thi tang so luong them 1 don vi
    item.soLuong += 1
    // cap nhat lai so luong san pham tren gio hang hien thi o badge
    capNhatSoLuongGioHang()

    // render lai gio hang de cap nhat so luong va tong tien
    renderGioHang()
}
window.giamSoLuong = (phoneId) => {
    //tim san pham trong gio hang dua tren id
    const item = state.gioHang.find((phone) => phone.id == phoneId)
    // neu khong tim thay bao loi
    if (!item) {
        alert("khong tim thay san pham")
        return
    }
    // neu tim thay san pham
    // neu so luong bang 1 -=> khong cho giam nua
    if (item.soLuong === 1) {
        return
    }
    // neu so luong lon hon 1 thi giam xuong 1
    item.soLuong -= 1
    // cap nhat lai so luong san pham tren gio hang hien thi o badge
    capNhatSoLuongGioHang()

    // render lai gio hang de cap nhat so luong va tong tien
    renderGioHang()
}
window.deleteSanPham = (phoneId) => {
    // tạo mảng mới chứa các item không muốn xóa rồi thay mảng mới
    state.gioHang = state.gioHang.filter((phone) => phone.id != phoneId)

    capNhatSoLuongGioHang()
    renderGioHang()
}
el.btnGioHang.addEventListener("click", () => {
    el.popupGioHang.classList.remove("hidden")
})