const express = require('express');
const router = express.Router();
const {createProduct,readPorduct,readProducts,replaceProduct,editProduct,deleteProduct} = require('../controller/product');

 //create
 router.post('/',createProduct)
  //read
 router.get('/',readProducts)
 
 router.get('/:id',readPorduct)
 //update PUT - remove all data and add new data

 router.put('/:id',replaceProduct)
 //patch - only update without overwrite
 
 router.patch('/:id',editProduct)
 //delete
 router.delete('/:id',deleteProduct)

 module.exports = router;


