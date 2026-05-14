/* core flow:
 1.chứa endpoint cua API
 2.element DOM
 3.state (data)
 - lưu ý: trạng thái hiện tại của cái ứng dụng, có thẻ thay đổi
 theo thời gian khi người dùng tương tác với ứng dụng
 vd: gioHang (tăng,giảm,xóa sản phẩm), sanPham(thêm, xóa, sửa)

 // danhSachSP, gioHang, timeId,....
 // state: boolean, number, string, array, object,...

 */

// ES6: import, export
// default các biến, hàm, class => private, tức là nội bộ trong file .js dùng
// được, không thể truy cập từ file khác => export để biến, hàm, class có thể truy cập được
// define endpoint API
export const API_URL = "https://69cfbef7a4647a9fc675e9d2.mockapi.io/phone/phone"

// liệt kê tất cả các thẻ trên html để tương tác
export const el = {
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
export const state = {
    danhSachSP: [],
    gioHang: [],
    timerId: null
}