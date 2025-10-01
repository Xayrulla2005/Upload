import { Router } from "express";
import { get_product,post_product,update_product,delete_product,get_products_by_category } from "../controller/product.controller.js";





const productRouter=Router()



productRouter.get("/get_product",get_product)
productRouter.get("/get_product/category/:category", get_products_by_category)
productRouter.post("/post_product",post_product)
productRouter.put("/update_product/:id",update_product)
productRouter.delete("/delete_product/:id",delete_product)





export{ productRouter} 
