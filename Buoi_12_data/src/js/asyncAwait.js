const API_URl = ["https://69ca6978ba5984c44bf31efa.mockapi.io/phinr"]

// async await: cú pháp mới của ES6 giúp xử lí bấy đồng bộ dễ dàng hơn
console.log("async-----------------------------")
const getDaTaPhone = async () => {
    // try-catch: bắt lỗi khi chạy code trong try, nếu có lỗi sẽ nhảy vào catch
    // Cách 1: dùng .then() catch()
    // const respone = await axios.get(API_URl)
    //     .then((res) => {
    //         console.log("res", res)
    //     })
    //     .catch((err) => {
    //         console.log("err", err)
    //         console.log("err.respone",err.response.data)
    //     })
    //     .finally(() => {
    //         // tắt loading spinner
    //     })
    // return respone
    // Cách 2: dùng try-catch kết hợp asysc-await
    try {
        const response = await axios.get(API_URl)
        console.log("res",response)
        console.log("data",response.data)
    }
    catch(error){
        console.log("err",error.response.data)
    }
}
getDaTaPhone()