import { el, state } from "./core.js";
import { renderDanhSachSP } from "./product-flow.js";

export const filterSanPham = () => {
    //b1: lấy giá trị từ ô search và select
    //NGUYÊN TẮC tolowercase: chuyen chuoi ve chua thường, trim: xóa khoảng trắng đầu cuối
    const keyword = el.searchSP.value.toLowerCase().trim()
    const type = el.filterSanPham.value
    // tao bien luu kq sau khi filter
    let ketQua = [...state.danhSachSP]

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

export const debounce = () => {
    // huy timer cu neu user nhap tiep
    clearTimeout(state.timerId)
    // tao timer moi , 1s sau goi ham filter san pham
    state.timerId = setTimeout(() => {
        filterSanPham()
    }, 1000)
}

// gom 2 event vao 1 ham 
export const bindFilterEvent = () => {
    el.searchSP.addEventListener("input", debounce)
    //select -- chọn event có tên change
    el.filterSanPham.addEventListener("change", filterSanPham)
}