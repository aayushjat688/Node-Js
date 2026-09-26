const express = require('express');
const userRouter = express.Router();
const {createProduct,readPorduct,readProducts,replaceProduct,editProduct,deleteProduct} = require('../controller/user');

 //create
 userRouter.post('/',createProduct)
  //read
 userRouter.get('/',readProducts)
 
 userRouter.get('/:id',readPorduct)
 //update PUT - remove all data and add new data

 userRouter.put('/:id',replaceProduct)
 //patch - only update without overwrite
 
 userRouter.patch('/:id',editProduct)
 //delete
 userRouter.delete('/:id',deleteProduct)

 module.exports = userRouter;


