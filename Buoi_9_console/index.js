console.log("Hello World");
console.error("Bao loi");
console.warn("canh bao");
console.info("thong tin");


console.log("Hello World");
// biến: chứa giá trị, có thể thay đổi được và có thể tái sử dụng

// 3 cách khai báo biến: var, let, const
// let:
// let tenBien = "giá trị của biến";
/**
 * Quy tắc đặt tên biến: camelCase
 * giá trị chữ: ""
 * giá trị số: 123
 * giá trị boolean: true/false
 * các giá trị biến phổ biến: string, number, boolean,..
 */

let hoTen = "Huỳnh Gia Huy";
let tuoi = 18;
let isStudent = false;
let diaChi = "Hà Nội";

console.log(hoTen + ' ' + tuoi);

// const: constant: hằng số, không thể thay đổi giá trị sau khi đã gán

const fullName = "Huỳnh Gia Huy";
// fullName = "Nguyễn Bảo Giang"; // lỗi vì không thể gán lại giá trị cho biến