const sinhViens = [
    { name: "Nguyen Van A", age: 20, diem: 8.5 },
    { name: "Nguyen Van B", age: 22, diem: 9.0 },
    { name: "Nguyen Van Châu", age: 20, diem: 7.0 },
    { name: "Nguyen Van Dũng", age: 20, diem: 4.5 },
]

// forEach: duyệt qua từng phần tử của mảng
// viết tắt của for...of
// KHI NÀO DÙNG:
// - in ra thông tin của từng phần tử trong mảng
// - tính toán, xử lý dữ liệu của từng phần tử trong mảng
// - render giao diện (tạo thẻ HTML) cho từng phần tử trong mảng

// TH1: in ra tên của từng sinh viên
sinhViens.forEach((sv, index) => {
    console.log(`Tên sinh viên thứ ${index + 1} là: ${sv.name}`)
})

// TH2: tính điểm trung bình của tất cả sinh viên
let dtb = 0
sinhViens.forEach((sv) => {
    dtb += sv.diem
})
dtb = dtb / sinhViens.length

// TH3: render giao diện cho từng sinh viên
// hiển thị danh sách sinh viên
let htmlContent = ""
sinhViens.forEach((sv) => {
    htmlContent += `<li>${sv.name} - ${sv.diem}</li>`
})
// forEach: không trả về mảng mới

// map(): duyệt qua từng phần tử của mảng
// kết quả trả về là 1 mảng mới
// dùng nhiều trong React để render giao diện
const newSinhViens = sinhViens.map((sv) => {
    let xepLoai = ""
    if (sv.diem >= 8) {
        xepLoai = "Giỏi"
    } else if (6.5 <= sv.diem && sv.diem < 8) {
        xepLoai = "Khá"
    } else if (5 <= sv.diem && sv.diem < 6.5) {
        xepLoai = "Trung bình"
    } else {
        xepLoai = "Yếu"
    }

    // {
    //     name, age, diem
    // }

    // spread operator:
    // {
    //     name, age, diem, xepLoai
    // }
    return {
        ...sv, // giữ nguyên các thuộc tính cũ của đối tượng
        xepLoai, // thêm thuộc tính xepLoai vào đối tượng mới
    }
})
console.dir(newSinhViens)

// hiển thị danh sách sinh viên kèm xếp loại

// filter(): duyệt qua từng phần tử của mảng
// để lọc ra những phần tử thỏa yêu cầu nào đó
// function bên trong filter() phải trả về true hoặc false
const filterSinhVienGioi = sinhViens.filter((sv) => sv.diem >= 8)
console.dir(filterSinhVienGioi)

const dsPhim = [
    { name: "Deadpool", genre: "Action", rating: 8.5 },
    { name: "Avengers", genre: "Action", rating: 8.0 },
    { name: "Avengers", genre: "Romatic", rating: 9.0 },
    { name: "The Notebook", genre: "Romance", rating: 8.5 },
    { name: "Titanic", genre: "Romance", rating: 9.0 },
]

// case 1: lọc ra những phim có rating >= 8
const filterPhimRate8 = dsPhim.filter((phim) => phim.rating >= 8)
console.dir(filterPhimRate8)

// case 2: tìm tên phim bất kỳ
const keyword = "A"
const formatedKeyword = keyword.toLocaleLowerCase()
const findPhim = dsPhim.filter((phim) => phim.name.toLocaleLowerCase().includes(formatedKeyword))
console.dir(findPhim)

// find(), findIndex(), some(), every(), reduce(), sort()...
// 1. find(): tìm phần tử đầu tiên thỏa mãn yêu cầu nào đó,trả về phần tử đó
// - kết quả trả về 1 đối tượng không phải mảng. Khi nào dùng(trong trường hợp lấy chi tiết 1 cái đối tượng, user mà theo cái (tên,id...))
const findFilmAvengers = dsPhim.find((phim) => (phim.name === "Avengers"))
console.dir(findFilmAvengers)
// 1. findIndex(): tìm phần từ đầu tiên thỏa yêu cầu nào đó, trả về vị trí(index: 0,1,2,3,4...) của phần từ đó trong mảng
// - trả về -1 nếu không tìm thầy phần từ nào thỏa mãn yêu cầu, nếu tìm thấy trả về 1
const findIndexFilm = dsPhim.findIndex((phim) => (phim.name === "Avengers"))
console.dir(findIndexFilm)

//case -1
const findIndexFilmNotFound = dsPhim.findIndex((phim) => (phim.name === "asdassasa"))
console.dir(findIndexFilmNotFound)

// 2.some(): kiểm tra xem CÓ PHẦN TỪ NÀO thỏa yêu cầu nào đó hay không, trả về dạng true hoặc false
// - kết quả trả về là boolean
const isSomeFilmAction = dsPhim.some((phim) => phim.genre === "Action")
console.dir(isSomeFilmAction)

// 3.every(): kiểm tra xem TẤT CẢ CÁC PHẦN TỬ TRONG MẢNG có thỏa mãn yêu cầu nào đó không, trả về dạng true false
// kết quả trả về dạng boolean
const isEveryFilmAtion = dsPhim.every((phim) => phim.genre === "Action")
console.dir(isEveryFilmAtion)

//4.reduce(): DUYỆT QUA TỪNG PHẦN TỬ CỦA MẢNG để tính ra 1 GIÁ TRỊ cuối cùng nào đó
// kết quả trả về 1 giá trị duy nhất, khong phai la mảng
// khi nao dung: 
// - tính tổng, tích, trung bình cộng của 1 mảng số
// - tính tổng tiền các mặt hàng trong giỏ hàng (quản lí sản phẩm, quản lí đơn hàng)
const listNumber = [1, 2, 3, 4, 5]
// 0: tạo giá trị cho biến tổng 
// tính tổng các giá trị trong mảng
const sum = listNumber.reduce((num, tong) => (tong + num), 0)
console.log(sum)

