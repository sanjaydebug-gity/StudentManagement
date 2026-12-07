// // // function add(){
// // //     const a = 10
// // //     const b = 20
// // //     console.log(a + b)
// // // }
// // // let sum = function (a,b) {
// // //     return a + b}
// // // console.log(sum(5, 15))

// // //array 
// // let arr = ["apple", "banana", "cherry"]
// // console.log(arr) 

// //asynchronous programming
// console.log("Start")
// setTimeout(() => {
//     console.log("Delay")
// }, 2000)
// console.log("Wait")
// console.log("End")

// //promise
// const newProm = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let orderPlaced= false
//         if(orderPlaced){
//             resolve("Order Placed")
//         }else{
//             reject("Order Not Placed")
//         }}, 2000)
// })
// newProm.then((result)=>{
//     console.log(result)
// }).catch((error)=>{
//     console.log(error)
// }).finally(()=>{
//     c
// console.log("Order Processed")
// })

// // async function
// async function getDatas(){
//     return "HelloWorld"
// }
// getDatas().then((result)=> console.log(result))

async function getDatas() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Delayed")
            resolve()
        }, 3000)
    })
}
async function display() {
    console.log("Start")
    await getDatas()
    console.log("End")
}
display();