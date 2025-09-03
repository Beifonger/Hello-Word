const express = require("express")
const app = express()
const port = 3000

app.get("/",(req,res)=>{
    res.send("Olá Mundo, mais bahhhhhh!");   
})

app.listen(port, ()=>{
    console.log(`Example app listening port ${port}`);
})