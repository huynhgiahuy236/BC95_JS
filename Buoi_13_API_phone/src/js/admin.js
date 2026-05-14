
import { dom } from "./admin/core.js";
import { createProduct, fecthDanhSachSP, resetForm, updateProduct } from "./admin/crud-flow.js";
import { renderDanhSachSP } from "./admin/ui-flow.js";

// OPTIONAL: liên quan đến admin cần có RESET form 
fecthDanhSachSP()
renderDanhSachSP()

// phần 1: thêm các event
// them event submit cho form "tao moi san pham"
dom.productForm.addEventListener("submit", () => {
    event.preventDefault() // ngan submit form theo cach truyen thong

    // ham xu li tao moi san pham
    //==> ham tao moi san pham trong file crud-flow
    createProduct()
})
// phan2 : them event click cho nut cap nhat san pham
dom.btnUpdate.addEventListener("click", () => {
    // viet ham cap nhat san pham trong crud-flow.js
    updateProduct()
})
// phan 3: them event click cho nut reset
dom.btnReset.addEventListener("click", () => {
    resetForm()
})
// phan 4: them event click cho nut deleta san pham

// phần 2: hiển thị list san phẩm khi load trang 

