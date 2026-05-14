import { dom, state } from "./core.js"

// render list San Pham 
export const renderDanhSachSP = (danhSachSP) => {
    // xoa noi dung cu
    dom.productTableBody.innerHTML = ""

    // neu ma rong se show thong bao
    if (state.danhSachSP.length === 0) {
        dom.productTableBody.innerHTML = `
            <tr>
                <td colspan ="7">Không tìm thấy dữ liệu</td>
            </tr>
        `
    }
    // data api -> map -> list html -> join("") -> string html -> innerHTML 
    const content = state.danhSachSP.map((phone) => (
        `
            <tr class="border-b">
                <td class="py-4 pr-3">${phone.id}</td>
                <td class="py-2 pr-3 font-medium">${phone.name}</td>
                <td class="py-2 pr-3">${Number(phone.price).toLocaleString()} VND</td>
                <td class="py-2 pr-3">${phone.type}</td>
                <td class="py-2 pr-3">${phone.desc}</td>
                <td class="py-2 pr-3"><img src="${phone.img}" class="h-5 w-5"></td>
                <td>
                    <div class="flex gap-2">
                        <button class="px-3 py-1 rounded bg-blue-400 text-white" onclick="editProduct(${phone.id})">Sửa</button>
                        <button class="px-3 py-1 rounded bg-red-500 text-white" onclick="deleteProduct(${phone.id})">Xóa</button>
                    </div>
                </td>
            </tr>
        `
    )).join("")
    dom.productTableBody.innerHTML = content
}

// viet ham lay du lieu tu form de ham creat/update co the tai su dung 
export const getProductDataFromForm = () => {
    return {
        name: dom.name.value.trim(),
        price: dom.price.value.trim(),
        img: dom.img.value.trim(),
        screen: dom.screen.value.trim(),
        backCamera: dom.backCamera.value.trim(),
        frontCamera: dom.frontCamera.value.trim(),
        desc: dom.desc.value.trim(),
        type: dom.type.value.trim()
    }
}