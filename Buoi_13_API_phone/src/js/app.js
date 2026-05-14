import { el } from "./app/core.js";
import { popupEvents } from "./app/popup-flow.js";
import { bindFilterEvent } from "./app/filter-flow.js";
import { layDanhSachSP } from "./app/product-flow.js";
import { renderGioHang } from "./app/card-flow.js";

// Phần 1: add tất cả những event cho thẻ input, select, button,...
bindFilterEvent()
popupEvents()

// add event hien thi gio hang khi click vao gio hang
el.btnGioHang.addEventListener('"click', renderGioHang)

// Phần 2: gọi hàm hiển thị danh sách sản phẩm khi load trang
layDanhSachSP()