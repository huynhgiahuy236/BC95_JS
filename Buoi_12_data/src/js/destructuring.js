// destructuring array
const array1 = [1, 2, 3, 4, 5]
// cách thông thường để lấy giá trị từ mảng
// const a = array1[0]
// const b = array1[1]
// const c = array1[2]

// destructuring array
console.log("destructuring array")
const [num1, num2, num3] = array1
console.log(num1, num2, num3)

// destructuring object
console.log("destructuring object")
const object = {
    name: "huy",
    age: 12,
    city: "Ho Chi Minh"
}
const { age: tuoi, city: thanhPho } = object
console.log(tuoi, thanhPho)