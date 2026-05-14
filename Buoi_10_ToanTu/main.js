console.log("hello world") 

// 1.Toán tử (+ - * / %(chia lấy dư))
// phep cong
let number1 = 10
let number2 = 2
// =: gan gia tri cho bien
// ket qua cua phep tinh cua number1 va number2 se gan vao sum
let sum = number1 + number2
//clg: console.log()
console.log("Tong hai so number1 va number2:",sum)
console.log("Tong hai so number1 va number2:",(number1+number2))
//+=
sum += number1 // sum = sum + number1
sum++ // sum = sum +1
++sum // sum = sum +1

//phep tru
let number3 = 10
let number4 = 15
let minus = number4 - number3
console.log("Hieu cua number4 va number3:",minus)
minus -=number3
minus--
--minus

//phep nhan
let number5 = 2
let number6 = 10
let multi = number5 * number6
console.log("Tich hai so number5 va number6:", multi)
multi *= number5 
// khong co **multi
// khong co multi**

//phep chia
// chia binh thuong: "/"
let number7 = 17
let number8 = 3
let divive = number7 / number8
console.log("Thuong cua number7 va number8 la: ",divive)
// divive /= 2  divive = divive /2
//phep chia lay du %
let divive2 = number7 % number8
console.log("Phep chia lay du cua number7 va number8: ",divive, "du", divive2)

// 2. cac phep toan so sanh, noi cac dieu kien
// >, <, >=, <=, !=, !==, ==, ===, ! : ket qua tra ve kieu boolean(true hoac false)
//Luu y: cac phep toan so sanh se di kem voi if-else, toan tu ba ngoi
// &&, || 

let a = 5
let b = 4
let  ss1 = (a > b) // true
console.log("ss1: ", ss1)

let c = 7
let d = "7"
// != so sanh long leo -> chi so sanh gia tri khong so sanh kieu du lieu
let ss2 = (c != d ) 
// !== so sanh chat che -> so sanh ca gia tri lan kieu du lieu
let ss3 = (c !== d)
console.log("ss2: ", ss2)
console.log("ss2: ",ss3)

let e = 7
let f = "7"
// == so sanh long leo -> chi so sanh gia tri khong so sanh kieu du lieu
let ss4 = (e == f ) 
// === so sanh chat che -> so sanh ca gia tri lan kieu du lieu
let ss5 = (e === f)
console.log("ss2: ", ss2)
console.log("ss2: ",ss3)

// ! phu dinh
// if (a === true){}
// if(!a){}
// if(a) {}
let m = true
console.log("!e: ",!e)

// toán tử nối các điều kiện
// && -> and
// (a > b) && (a > c)
// true && true  => true
// false && true => false
// true && false => false
// false && false => false
// chi can 1 dieu kien false thi no la false

// || -> or
// (a > b) || (a > c)
// true || true  => true
// false || true => true
// true || false => true
// false || false => false
// chi can 1 dieu kien true thi no la true

// Bai 1: tinh luong nhan vien
//input
let salaryPerDay = 100000
let numberOfWork = 22

//process(quy trinh)
let salary = salaryPerDay * numberOfWork

//output
console.log("Luong 22 ngay lam viec cua ban la: ",salary)

//Bai 2: tinh trung binh 5 so thuc
//input
let num1 = 12
let num2 = 15
let num3 = 4
let num4 = 1
let num5 = 10

//process
let avg = (num1 + num2 +num3 + num4 + num5) / 5

//ouput
console.log("Trung binh cua 5 so thuc la",avg )

// Bai 3: quy doi tien te
//input
let usdPrice = 26.240
let soLuong = 5

//process
let quyDoi = usdPrice * soLuong

//output
console.log("So tien viet sau khi quy doi la: ",usdPrice, '*', soLuong, "=", quyDoi )

//Bai 4: tinh chu vi dien tich hinh chu nhat
//input
let chieuRong = 5
let chieuDai = 10

//process
let chuVi = (chieuDai + chieuRong)/2
let dientich = chieuDai * chieuRong

//ouput
console.log("chu vi: ",chuVi ," va dien tich: ", dientich)