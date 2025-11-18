
// function sum(a,b){
//     return a+b
// }
// let a = 4;
// let b = 7;

// let val = sum(a,b)
// console.log("val",val);

const express = require('express')
const app = express();

const port = 3000;

console.log("VAIBHAV SINHA");
app.get('/',(req, res)=>{
    res.send("Hello From Vaibhav Sinha🧑‍💻")
})
app.get('/test',(req, res)=>{
    res.send("Test is Successfully Done")
})


app.listen(port, ()=>{
    console.log(`Server is running on ${port}`);
    
})
