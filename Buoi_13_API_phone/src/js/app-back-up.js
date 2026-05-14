
// define endpoint API
const API_URL = "https://69ca679fba5984c44bf31927.mockapi.io/api/v1/phone"
// import { API_URL, el, state } from "./app/core.js"
// liệt kê tất cả các thẻ trên html để tương tác
const el = {
    danhSachSP: document.getElementById("danhSachSP"),
    loading: document.getElementById("loading"),
    searchSP: document.getElementById("searchInput"),
    filterSanPham: document.getElementById("filterSelect"),
    // popup chi tiết sản phẩm
    popup: document.getElementById("popupChiTiet"),
    btnClosePopup: document.getElementById("btnClose"),
    contentPopup: document.getElementById("popupContent"),
    overlay: document.getElementById("overlay"),

    // giỏ hàng
    popupGioHang: document.getElementById("popupGioHang"),
    overlayGioHang: document.getElementById("overlayGioHang"),
    noiDungGioHang: document.getElementById("noiDungGioHang"),


    // header
    btnGioHang: document.getElementById("btnGioHang"),
    // dom toi the hien thi so luong san pham trong gio hang(neu co)
    badgeGioHang: document.getElementById("badgeGioHang")

}

// define các biến: danh sách sản phẩm, giỏ hàng, tổng tiền
let danhSachSP = []
let gioHang = []



// define các hàm: call aPI, filter sản phẩm, thêm vào giỏ hàng,...
// hàm hiển thị danh sách sản phẩm
const renderDanhSachSP = (danhSach) => {
    // xóa nội dung cũ
    el.danhSachSP.innerHTML = ""

    // kiểm tra nếu danh sách rỗng thì hiển thị thông báo
    if (danhSach.length === 0) {
        el.danhSachSP.innerHTML = `
            <p> class="text-gray-500 text-center">Không tìm thấy sản phẩm nào</p>
        `
        return
    }
    // duyệt qua danh sách sản phẩm và tạo thẻ html để hiển thị
    // dùng map để duyệt qua mảng và trả về một mảng mới chứa các thẻ html
    // API: dữ liệu đơn thuần -> map -> list thẻ html -> join("") -> string html -> innerHTML
    const content = danhSach.map((phone) => {

        //         {
        //     "id": "1",
        //     "name": "iphoneX",
        //     "price": 1000,
        //     "screen": "screen 68",
        //     "backCamera": "2 camera 12 MP",
        //     "frontCamera": "7 MP",
        //     "img": "https://cdn.tgdd.vn/Products/Images/42/114115/iphone-x-64gb-hh-600x600.jpg",
        //     "desc": "Thiết kế mang tính đột phá",
        //     "type": "iphone"
        //   }
        return `
         <div class="bg-white rounded-lg shadow hover:shadow-lg p-5">
                    <img src=${phone.img} alt=${phone.name} class="w-full h-48 object-contain mb-3">
                    <h3>${phone.name}</h3>
                    <p>${phone.desc}</p>
                    <p>${phone.price} VND</p>
                    <span>${phone.type}</span>

                    <div class="flex gap-2 mt-auto">
                        <button
                            class="flex-1 bg-gray-200 px-3 py-2 rounded"
                            onclick="showChiTietSP(${phone.id})"
                        >Xem chi tiết</button>
                        <button class="flex-1 bg-blue-500 text-white px-3 py-2 rounded"
                        onclick="themVaoGioHang(${phone.id})"
                        >Thêm vào giỏ</button>
                    </div>
                </div>    
        `
    })
    // gộp tất cả các thẻ html lại thành một chuỗi và hiển thị lên trang
    // join: dùng để gộp tất cả các phần tử trong mảng thành một chuỗi
    // VD: ["a", "b", "c"].join("-") -> "a-b-c"
    // VD: ["a", "b", "c"].join("") -> "abc"
    el.danhSachSP.innerHTML = content.join("")
}

// hàm hiển thị chi tiết sản phẩm
const showChiTietSP = (phoneId) => {
    // tìm sản phẩm trong danh sách sản phẩm dựa trên id
    const phone = danhSachSP.find((sp) => sp.id == phoneId)

    // nếu không tìm thấy sản phẩm thì hiển thị thông báo lỗi
    if (!phone) {
        alert("Không tìm thấy sản phẩm")
        return
    }

    // hiển thị popup chi tiết sản phẩm
    el.contentPopup.innerHTML = `
        <img
            src=${phone.img}
            alt=${phone.name}
            class="w-full h-64 object-contain mb-5"
        >
        <h2 class="text-2xl font-bold mb-2">${phone.name}</h2>
        <p class="text-blue-600 font-bold text-2xl mb-4">${phone.price.toLocaleString()} VND</p>
        <div class="bg-gray-50 rounded-xl p-4 mb-6">
            <table class="w-full text-sm">
                <tbody class="divide-y divide-gray-200">
                    <tr>
                        <td class="py-3 text-gray-500 font-medium w-1/3">Loại</td>
                        <td class="py-3 text-gray-800 font-semibold text-right">${phone.type}</td>
                    </tr>
                    <tr>
                        <td class="py-3 text-gray-500 font-medium">Màn hình</td>
                        <td class="py-3 text-gray-800 font-semibold text-right">${phone.screen}</td>
                    </tr>
                    <tr>
                        <td class="py-3 text-gray-500 font-medium">Camera trước</td>
                        <td class="py-3 text-gray-800 font-semibold text-right">${phone.frontCamera}</td>
                    </tr>
                    <tr>
                        <td class="py-3 text-gray-500 font-medium">Camera sau</td>
                        <td class="py-3 text-gray-800 font-semibold text-right">${phone.backCamera}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <p class="mb-4">${phone.desc}</p>
        <button 
        class="bg-blue-500 text-white px-4 py-2 rounded"
        onclick="themVaoGioHang(${phone.id})"
        >Thêm vào giỏ</button>
    `
    el.popup.classList.remove("hidden")
}

// ham them san pham vao gio hang
const themVaoGioHang = (phoneId) => {
    // B1: tìm sản phẩm trong danh sách sản phẩm dựa trên phoneId
    const phone = danhSachSP.find((phone) => phone.id == phoneId)
    // B2.1: nếu không tìm thấy sản phẩm thì hiển thị thông báo lỗi
    if (!phone) {
        alert("khong tim thay san pham")
        return
    }
    // B2.2: nếu tìm thấy sản phẩm thì thêm vào giỏ hàng
    // kiem tra phone nay da co trong gio hang hay chua dua vao id
    const phoneTrongGioHang = gioHang.find((item) => item.id == phoneId)
    if (!phoneTrongGioHang) {
        gioHang.push({
            ...phone,
            soLuong: 1
        })
    }
    // B2.2.1: kiem tra san pham nay co trong gio hang hay chưa. nếu chưa có thì thêm mới với số lượng là 1
    // nếu có rồi thì tăng số lượng lên 1
    else {
        phoneTrongGioHang.soLuong += 1
    }
    console.log(gioHang)
    // B3: cập nhật lại số sản phẩm trong giỏ hàng hien thị ở badge trên nut giỏ hàng
    // => nen viet ham xu li ring de cap nhat so luong san pham trong gio hang hien thi o badge
    capNhatSoLuongGioHang()
}
const capNhatSoLuongGioHang = () => {
    // tinh tong so luong san pham trong gio hang
    // duyet tung cai items trong gio hang -> lay so luong -> cong don lai => reduce
    const tongSoLuong = gioHang.reduce((sum, item) => sum + item.soLuong, 0)
    // cap nhat la so luong san pham o badge
    el.badgeGioHang.textContent = tongSoLuong
}

// hàm hiển thị các item trong giỏ hàng
const renderGioHang = () => {
    // nếu giỏ hàng rỗng thì hiển thị thông báo
    if (gioHang.length === 0) {
        el.popupGioHang.classList.remove("hidden")
        el.noiDungGioHang.innerHTML = `
            <h2>Giỏ hàng</h2>
            <p class="text-gray-500 text-center">Giỏ hàng của bạn đang trống</p>
        `
    }
    // tao html de hien thi gio hang 
    // list item -> map -> list html -> join("") -> string html -> innerHTML
    const contentHtmlList = gioHang.map((item) => {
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
    const tinhTongTien = gioHang.reduce((tong, item) => tong + item.price * item.soLuong, 0)

    // ghep html hien thi tong tien vao cuoi noi dung gio hang
    el.noiDungGioHang.innerHTML += `
        <p class="w-full text-right text-green-600 font-bold text-nowrap">
                        ${tinhTongTien.toLocaleString()} VND
        </p> 
        `

    // remove class hidden
    el.popupGioHang.classList.remove("hidden")
}
// ------------------------------------------------------------
// LOGIC CODE CLOSE POPUP CHI TIẾT SẢN PHẨM
// cách mới: define function closePopupChiTiet() được gọi ở html, khi click vào nút đóng popup
const closePopupChiTiet = () => {
    el.popup.classList.add("hidden")
}

// cách cũ: addEventListener cho nút đóng popup
// el.btnClosePopup.addEventListener("click", () => {
//     el.popup.classList.add("hidden")
// })

// close popup khi click ra ngoài nội dung popup - overlay
// khi thêm event click cho overlay -> nơi nào có id overlay sẽ có thể đóng popup khi click vào đó
el.overlay.addEventListener("click", closePopupChiTiet)


// LOGIC CODE POPUP GIỎ HÀNG
const closePopupGioHang = () => {
    el.popupGioHang.classList.add("hidden")
}

el.overlayGioHang.addEventListener("click", closePopupGioHang)
// them event cho nut dong gio hang

// --------------------------------------------------------------
//LOGIC THAY DOI SO LUONG SAN PHAM TRONG GIO HANG
const tangSoLuong = (phoneId) => {
    //tim san pham trong gio hang dua tren id
    const item = gioHang.find((phone) => phone.id == phoneId)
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
// disable button giam so luong khi so luong bang 1, khong cho giam nua
const giamSoLuong = (phoneId) => {
    //tim san pham trong gio hang dua tren id
    const item = gioHang.find((phone) => phone.id == phoneId)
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
// xoa san pham khoi gio hang
const deleteSanPham = (phoneId) => {
    // tạo mảng mới chứa các item không muốn xóa rồi thay mảng mới
    gioHang = gioHang.filter((phone) => phone.id != phoneId)

    capNhatSoLuongGioHang()
    renderGioHang()
}


// viết hàm hiển thị giỏ hàng sau khi click vào nút giỏ hàng ở header
el.btnGioHang.addEventListener("click", () => {
    el.popupGioHang.classList.remove("hidden")

    // kiểm tra nếu giỏ hàng rỗng thì hiển thị thông báo
    // if(gioHang.length === 0) {
    //     el.popupGioHang.innerHTML = `
    //         <h2>Giỏ hàng</h2>
    //         <p class="text-gray-500 text-center">Giỏ hàng của bạn đang trống</p>
    //     `
    //     return
    // }

    // continue: hiển thị danh sách sản phẩm trong giỏ hàng
})
// thêm hàm filter sản phẩm theo tên, mô tả, loại sản phẩm....
// Cách 1: filter trực tiếp data sau khi lấy trực tiếp từ api
// data từ api --> filter theo từ khóa nhận ở ô search --> render lại danh sách sản phẩm
const filterSanPham = () => {
    //b1: lấy giá trị từ ô search và select
    //NGUYÊN TẮC tolowercase: chuyen chuoi ve chua thường, trim: xóa khoảng trắng đầu cuối
    const keyword = el.searchSP.value.toLowerCase().trim()
    const type = el.filterSanPham.value
    // tao bien luu kq sau khi filter
    let ketQua = [...danhSachSP]

    // B2: lọc sản phẩm theo từ khóa vầ loại sản phẩm
    // B2.1: filter theo từ khóa 
    if (keyword) {
        ketQua = ketQua.filter((phone) => {
            // kiểm tra theo tên phone
            const phoneName = phone.name.toLowerCase()
            // mo ta phone
            const phoneDesc = phone.desc.toLowerCase()
            //Tuong lai: filter cau hinh: screen, cam truoc, cam sau,...

            // includes: tim kiem tuong doi, tra ve true false...
            return phoneName.includes(keyword) || phoneDesc.includes(keyword)

        })
    }
    // filter theo loai san pham
    if (type !== "") {
        // Neu type khac rong (tuc la co choan loai san pham)
        ketQua = ketQua.filter((phone) => phone.type.toLowerCase() === type.toLowerCase())
    }

    // B3 hien thi ket qua sau filter
    renderDanhSachSP(ketQua)
}
//them evrnt cho ô search va o select de goi ham filterSanPham moi khi user nhập vào ô search và chpnj loiaj sản phẩm
//input --> event là input
//vd: user gõ iphone --> event input sẽ được kích hoạt 6 lần tương ứng 6 ký tự
// YÊU CẦU THÊM: THÊM TÍNH NĂNG DEBOUNCE ĐỂ TỐI ƯU SẢN XUẤT KHI FILTER SANE PHẨM,
// tránh gọi hàm filter quá nhiều lần khi user nhập vào ô search


// tạo biến timerId để lưu id của timer(để hủy timer khi user nhập tiếp)
// VD: user gõ iphone --> lưu timerID --> 1 giây sau gọi hàm filterSp,
// nếu user tiếp tục gõ chữ "e" -> hủy timer cũ và tạo timer mới
let timerId = null
const debounce = () => {
    // huy timer cu neu user nhap tiep
    clearTimeout(timerId)
    // tao timer moi , 1s sau goi ham filter san pham
    timerId = setTimeout(() => {
        filterSanPham()
    }, 1000)
}
el.searchSP.addEventListener("input", debounce)


//select -- chọn event có tên change
el.filterSanPham.addEventListener("change", filterSanPham)

// viết hàm hiển thị giỏ hàng sau khi click vào nút giỏ hàng ở header
el.btnGioHang.addEventListener("click", renderGioHang)

// cách 2: call api moi lan nhap vao o input --> render lại danh sách sản phẩm
// hàm lấy danh sách sản phẩm từ API
const layDanhSachSP = async () => {
    // hiển thị loading
    el.loading.classList.remove("hidden")

    // call API
    try {
        const response = await axios.get(API_URL)
        // lưu dữ liệu vào biến danhSachSP
        danhSachSP = response.data

        // ẩn loading
        el.loading.classList.add("hidden")

        // hiển thị danh sách sản phẩm -> viết hàm renderDanhSachSP
        renderDanhSachSP(danhSachSP)

    } catch (error) {
        // show error message
        el.danhSachSP.innerHTML = `
            <p class="text-red-500 text-center">Lỗi tải dữ liệu</p>
        `
        // ẩn loading
        el.loading.classList.add("hidden")

    }
}

// gọi hàm lấy danh sách sản phẩm khi trang web được tải
// DOMContentLoaded: sự kiện được kích hoạt khi toàn bộ nội dung của trang đã được tải xong,
// bao gồm cả hình ảnh, script, css,

// window: object toàn cục của javascript, đại diện cho cửa sổ trình duyệt
// khi mở trang web trên trình duyệt -> auto tạo object window
// -> có thể truy cập các thuộc tính và phương thức của window mà không cần khai báo
// c1: gọi hàm trực tiếp
layDanhSachSP()

// c2: gọi hàm khi sự kiện DOMContentLoaded được kích hoạt
// window.addEventListener("DOMContentLoaded", layDanhSachSP)

// oschestractor: dieu phoi cac chuc nang cua ung dung, goi ham nay kia theo mot trinh tu logic nhat dinh de dam bao ung dung hoat dong dung cach
