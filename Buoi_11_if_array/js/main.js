//Bai1: getElementById + innerText
    let btn = document.getElementById("btn-results")
    console.log("btn: ",btn)
    document.getElementById("btn-results").addEventListener("click", function(){
    // show dữ liệu lên thẻ p
    // B1: truy cập tới thẻ p trên HTML
    let text = document.getElementById("text-results")

    // B2: gán giá trị vào trong thẻ p
    text.innerText = "Nội dung sau khi click"
})

function add(a,b) {
    return a+b
}

const add2 =(a,b) => {
    return a+b
}
const add4 = a => a * a
const add3 =(a,b) => a+b

let results = `
    adsadsa ${add(1,2)}
    sdsdasds ${add2(2,5)}
`
console.log("Es5",add(1,2))
console.log("Es6",add2(2,3))
console.log("th1",add3(3,1))
console.log("th2",add4(5))
console.log("th3",results)

let text =document.getElementsByClassName("font-bold")
    console.log("text",text)
