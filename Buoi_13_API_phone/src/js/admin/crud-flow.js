// viet ham hien thi list san pham vao flie crud
// vi ham nay lien quan toi method GET

import { API_URl, dom, state } from "./core.js"
import { getProductDataFromForm, renderDanhSachSP } from "./ui-flow.js"

export const fecthDanhSachSP = async () => {
    try {
        const response = await axios.get(API_URl)
        // Luu du lieu vao state.danhSachSP
        state.danhSachSP = response.data

        // render danh sach san pham nen viet trong file la ui-flow, trong function nay se goi ham de hien thi du lieu
        renderDanhSachSP(state.danhSachSP)
    } catch (error) {
        dom.productTableBody.innerHTML = `
            <tr>
                <td colspan ="7"> Error fetching product list
                </td>
            </tr>
        `
        console.log(error)
    }
}


// vì hàm editProduct và deleteProduct nằm trong HTMl
//  => chuyển 2 hàm này thành global function => window.editProduct, window.deleteProduct để có thể gọi được từ HTML

window.editProduct = (productId) => {
    console.log("Sản phẩm cần sửa có id là", productId)
    // B1: tìm sản phẩm trong state.danhSachSP dựa trên id
    const product = state.danhSachSP.find((phone) => phone.id == productId)

    // B2.1: nếu không tìm thấy sản phẩm thì hiển thị thông báo lỗi
    if (!product) {
        alert("Không tìm thấy sản phẩm")
        return
    }
    // console.log("Sản phẩm cần sửa là", product)

    // B2.2: nếu tìm thấy sản phẩm => hiển thị thông tin sản phẩm lên form
    state.editingProduct = product // lưu sản phẩm đang sửa vào state để có thể sử dụng khi cập nhật sản phẩm
    // hiển thị thông tin sản phẩm lên form
    dom.name.value = product.name
    dom.price.value = product.price
    dom.desc.value = product.desc
    dom.type.value = product.type
    dom.screen.value = product.screen
    dom.frontCamera.value = product.frontCamera
    dom.backCamera.value = product.backCamera
    dom.img.value = product.img

    // hiển thị nút cập nhật, ẩn nút lưu
    dom.btnUpdate.classList.remove("hidden")
    dom.btnSave.classList.add("hidden")
}

window.deleteProduct = (productId) => {
    deleteProduct(productId)
    console.log("Sản phẩm cần xóa có id là", productId)
}

export const createProduct = async () => {
    //B1 lay du lieu tu form
    const newProduct = getProductDataFromForm()
    //B2: call API de tao moi san pham
    try {
        // validate dữ liệu (optional)
        // viết hàm validate riêng để validate dữ liệu nếu cần thiết
        // các nhóm sẽ làm
        const response = await axios.post(API_URl, newProduct)
        // reset form sau khi thanh cong
        resetForm()
        alert(" tao moi thanh cong")

        //B3.1 neeu thanh cong hien thi list san pham moi( goi ham fectchDanhSachSP)
        // vi ham fetchDanhSachSp la ham bat dong bo => nen can su dung await
        await fecthDanhSachSP()
    } catch (error) {
        //B3.2: neu tao moi that bai ==> hien thi thong bao loi
        console.log(error)
        alert("co loi xay ra khi ta moi", error)
    }

}
// cap nhat san pham
export const updateProduct = async () => {
    // b1: lay du lieu tu form
    const updateProduct = getProductDataFromForm()
    // b2:call Api de update san pham
    try {
        // Luu y: endpoint cua Api update se co format:
        // API_URl/{id} => can truyen id cua san pham can cap nhat
        // id se duoc luu trong state.editingProduct
        // b3.1 neu cap nhat thanh cong -> hien thi danh sach san pham
        // vi hien tai editingProduct dang luu dang object nen can lay id ra tu object
        await axios.put(`${API_URl}/${state.editingProduct.id}`, updateProduct)
        alert("cap nhat thanh cong")
        resetForm()
        await fecthDanhSachSP()
    } catch (error) {
        // b3.2 cau cap nhat that bai ==> hien thi thong bao loi
        console.log(error)
        alert(" cap nhat khong thanh cong", error)
    }
}

//delete Product
const deleteProduct = async (productId) => {
    //b1: confirm lai user co thuc su muon xoa hay khong
    const isConfirmed = confirm("ban co thuc su muon xoa hay khong")
    if (!isConfirmed) {
        return
    }
    // b2:call Api de update san pham
    try {
        // b3.1 neu xoa thanh cong -> hien thi danh sach san pham
        await axios.delete(`${API_URl}/${productId}`)
        alert("xoa thanh cong")
        await fecthDanhSachSP()
    } catch (error) {
        // b3.2 neu xoa khong thanh cong -> hirn thi thong bao
        console.log(error)
        alert("khong thanh cong")
    }
}

//reset form: ham nay dung o caac hang crate/update de reset form saui thao tac thanh cong
export const resetForm = () => {
    dom.productForm.reset()
    state.editingProduct = null
    // mo lai nut tao moi va an nut cap nhat
    dom.btnSave.classList.remove("hidden")
    dom.btnUpdate.classList.add("hidden")
}