// This code is for sample deployment 

const express = require("express")
const app = express()

app.get('/', (req,res) => {
    res.send("this is basic web")
})

app.get('/api/data', (req,res) => {
    res.json({
        service : "node",
        states : "Active"
    })
})

app.listen(3000, ()=>{
    console.log("Service running at port 3000")
})
