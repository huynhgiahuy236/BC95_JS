// let btn = document.getElementById("btn-login").addEventListener("click", function(){
//     btn.document.getElementById("username").value
//     btn.document.getElementById("password").value
//     console.log("noi dung:",btn)
// })
// b1 DOM toi nut login va add event (function) login
// Th ham khong co tham so thi phai co dau ()
document.getElementById("btn-login").addEventListener("click", () => {
    //b2: Dom toi cac o input de lay gia tri
        //b2.1: lay du lieu username
    // let usernameValue = username.value

    let username = document.getElementById("username").value
    console.log(`username: ${console.dir(username)}`)
    // lay du lieu password
    let password = document.getElementById("password").value
    console.log(`password: ${console.dir(password)}`)

    // xu li username, password
    // sau nay: call API kiem tra
    // bay gio : gia lap nhap dung username, password
    // show username, password ra ngoai the p co id results

    //tao bien chua code html cua username, password
    let results =`
        Username: ${username} \n
        Password: ${password}
    `
    // Dom toi the p co idd la result
    let pResults = document.getElementById("results")

    //gan results nay vao the p de hien thi len giao dien
    pResults.innerText = results
})

//Bai_3
document.getElementById("btn-cacu").addEventListener("click", () => {

    // du nhap so vao o input nhung ke qua tra ve la kieu chu 
    // nen dung Number()
    let height = Number(document.getElementById("height").value)
    let width = Number(document.getElementById("width").value)

    let chuVi = (height + width)*2
    let dienTich = height * width

    let results_1 = `
        Chu vi: ${chuVi} \n
        Dien tich: ${dienTich}
    `
    let pResults = document.getElementById("results_hcn")

    pResults.innerText = results_1
})

//Bai 4x
document.getElementById("btn-math").addEventListener("click", () =>{
    let number = Number(document.getElementById("so").value)


    let hangChuc = Math.floor(number / 10)
    let hangDonVi = number % 10
    let pResults = document.getElementById("results_math")

    pResults.innerHTML = `
         ${number} => ${hangChuc} + ${hangDonVi} = ${hangChuc + hangDonVi}
    `
})