import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import{productRouter}from"./router/product.router.js"
import multer from "multer"
import path from "path"
import { log } from "console"
import { message } from "telegraf/filters"

dotenv.config()

const app =express()
 const PORT= process.env.PORT || 3000
 const storage=multer.diskStorage({
    destination:"./upload/imgs",
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}${Date.now()}${path.extname(file.originalname)}`)
    }
 })
 const upload=multer({storage})

 app.use("/imgs",express.static("upload/imgs"))

 app.post("/upload",upload.single("upload"),(req,res)=>{
return res.status(201).json({
    message:"Success",
    imgURL:`http://localhost:4001/imgs/${req.file.filename}`
})

 })

 
 app.use(cors())
app.use(express.json())
app.use("/",productRouter)



app.listen(PORT,()=>{
    console.log("Server is running:"+PORT);
    
})