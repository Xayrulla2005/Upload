import { message } from "telegraf/filters";
import { v4 } from "uuid"
import { read_file, write_file } from "../utils/file_meneger.js";


const get_product = async (req, res) => {
    try {
        const product = read_file("product.json")
        res.status(200).json({
             product
        })

    } catch (error) {
        console.log(error.message);
    }
}


///// GET_CATEGORY
const get_products_by_category = async (req, res) => {
    try {
        const { category } = req.params
        const fileData = read_file("product.json")

        const filtered = fileData.filter(item => item.category === category)

        if (filtered.length === 0) {
            return res.status(404).json({
                message: "Products not found in this category"
            })
        }

        res.status(200).json(filtered)
    } catch (error) {
        console.log(error.message)
    }
}


const post_product = async (req, res) => {
    try {
        const { title, price, img ,category} = req.body
        const fileData = read_file("product.json")
        fileData.push({
            id: v4(),
            title,
            price,
            img,
            category
        })

        write_file("product.json", fileData)
        res.status(201).json({
            message: "Add product"
        })

    } catch (error) {
        console.log(error.message);
    }
}




const update_product = async (req, res) => {
    try {
        const { title, price,category } = req.body
        const { id } = req.params
        const fileData = read_file("product.json")
        const founded = fileData.find((item) => item.id === id)

        if (!founded) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        fileData.forEach((item) => {
            if (item.id === id) {
                item.title = title ? title : item.title
                item.price = price ? price : item.price
                item.category = category ? category : item.category
            }
        });

        write_file("product.json",fileData)
        res.status(200).json({
            message:"Product updated"
        })

    } catch (error) {
        console.log(error.message);
    }
}





const delete_product = async (req, res) => {
    try {
        const {id}=req.params
        const fileData=read_file("product.json")
        const founded = fileData.find((item) => item.id === id)

        if (!founded) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        fileData.forEach((item, idx) => {
            if (item.id === id) {
                fileData.splice(idx, 1)
            }
        });

        write_file("product.json", fileData)
        res.status(200).json({
            message: "Delete new product"
        })

    } catch (error) {
        console.log(error.message);
    }
}







export {
    get_product,
    get_products_by_category,
    post_product,
    update_product,
    delete_product
}
