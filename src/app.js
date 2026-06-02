import express from "express"
import { addNumber } from "./addNumber.js"
import userRouter from "../routes/userRouter.js"
import productRouter from '../routes/productRouter.js'
import loginRouter from '../routes/loginRouter.js'

const app = express()
app.listen(3000,()=>{
    console.log("Server is running in port 3000")
})

app.get("/",(req,res)=>{
    res.send("Hello")
})

app.use("/users",userRouter)
app.use("/product",productRouter)
app.use("/login",loginRouter)

// app.get("/:a/:b",async(req,res)=>{
//     const a = Number(req.params.a)
//     const b = Number(req.params.b)

//     const result = await addNumber(a,b)

//     res.send(result)
// })