const express = require("express");
const { getProducts, saveProduct } = require("../controllers/productController");
const router = express.Router();


router.get("/products", getProducts);

router.post("/products", saveProduct);



// router.use((req, res, next)=>{
//     res.status(404).json({
//         message: "Resource not found"
//     })
// })

module.exports = router;