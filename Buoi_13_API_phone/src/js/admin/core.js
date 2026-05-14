export const API_URl = "https://69cfbef7a4647a9fc675e9d2.mockapi.io/phone/phone"

export const dom = {
    //form 
    productForm: document.getElementById("productForm"),
    name: document.getElementById("name"),
    price: document.getElementById("price"),
    img: document.getElementById("img"),
    screen: document.getElementById("screen"),
    backCamera: document.getElementById("backCamera"),
    frontCamera: document.getElementById("frontCamera"),
    desc: document.getElementById("desc"),
    type: document.getElementById("type"),
    btnSave: document.getElementById("btnSave"),
    btnUpdate: document.getElementById("btnUpdate"),
    btnReset: document.getElementById("btnReset"),

    // filter
    btnSearch: document.getElementById("btnSearch"),
    inputKeyWord: document.getElementById('keyword'),

    // render list danh sach
    productTableBody: document.getElementById("productTableBody")
}

export const state = {
    danhSachSP: [],

    // vi trang admin lien quan den chuc nang sua du lieu
    // nen can co bien luu tru object can sua
    editingProduct: null
}