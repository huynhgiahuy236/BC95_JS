//tao ham
const kiemTraChanLe = (n) => {
    if (n % 2 === 0) //if(n % 2)
    {
        return console.log(`${n}: la so chan`)
    } else {
        return console.log(`${n}: la so le`)
    }
}
//dung ham
console.log(kiemTraChanLe(105))

//bai 2 nhap vao diem hoc sinh xuat ra hoc luc

const kiemTraHocLuc = () => {
    let number = -2
    if (0 <= number && number <= 3) {
        return console.log("Hoc sinh yeu:", number)
    } else if (3 < number && number <= 5) {
        return console.log("Hoc sinh trung binh:", number)
    } else if (5 < number && number < 6.5) {
        return console.log("Hoc sinh trung binh kha:", number)
    } else if (6.5 <= number && number < 8) {
        return console.log("Hoc sinh trung binh kha:", number)
    } else if (8 <= number && number == 10) {
        return console.log("Hoc sinh gioi:", number)
    } else return console.log("tu 0 toi 10")
}
console.log(kiemTraHocLuc())

const tinhTien = (km) => {
    const price1 = 15000
    const price2 = 12000
    const price3 = 11000

    let total = 0

    if (km <= 0) return 0

    if (km <= 2) {
        total = km * price1
    } else if (km <= 5) {
        total = 2 * price1 + (km - 2) * price2
    } else {
        total = 2 * price1 + 3 * price2 + (km - 5) * price3
    }

    // giảm 10% nếu >= 30km
    if (km >= 30) {
        total *= 0.9
    }

    return total
}
console.log(tinhTien(100))

/// in ra thu nhap tu 1-> 7 1 la chu nhat 
const hienThiThu = (thu) => {
    switch (thu) {
        case 1:
            console.log("chu nhat")
            break;
        case 2:
            console.log("thu 2")
            break;
        case 3:
            console.log("thu 3")
            break;
        case 4:
            console.log("thu 4")
            break;
        case 5:
            console.log("thu 5")
            break;
        case 6:
            console.log("thu 6")
            break;
        case 7:
            console.log("thu 7")
            break;
        default:
            console.log("nhap 1->7")
            break;
    }
}
console.log(hienThiThu(5))
console.log(hienThiThu(3))

// hien thi mua nhap 1->12
const hienThiMua = (mua)=>{
    switch (mua) {
        case 1: case 2: case 3:
            console.log("Mua Xuan")
            break;
            case 3: case 4: case 5:
            console.log("Mua Ha")
            break;
            case 7: case 8: case 9:
            console.log("Mua Thu")
            break;
            case 10: case 11: case 12:
            console.log("Mua Dong")
            break;
    
        default:
            console.log("nhap tu 1- 12")
            break;
    }
}
console.log(hienThiMua(15))

/// xuat mang

let array = [1, 2, 3, 4, 5]
let fruit = ["cam", "xoai", "oi", "man"]
let mixed = [1, "cam", "dua hau"]

console.log(array)
console.log(fruit)
console.log(array[3])
console.log(fruit[2])
console.log(mixed[2])



