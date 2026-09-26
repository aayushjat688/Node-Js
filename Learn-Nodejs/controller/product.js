const {Product} = require('../model/product')
const mongoose = require('mongoose')
  const deleteProduct = async(req,res)=>{
 const id = req.params.id;
 await Product.findByIdAndDelete(id);
 res.json('deleted with id '+id)
 };

 const createProduct = (req,res)=>{
 const product = new Product(req.body);
product.save()
.then((data)=>console.log(data))
.catch((err)=>console.log(err))
 }

 const readProducts = async(req,res)=>{
    
      const product = await Product.find()
      res.json(product)
 };
 
 const readPorduct = async(req,res)=>{
const id = req.params.id;
const product = await Product.findById(id);
 res.json(product)
 };//put
  const replaceProduct = async(req,res)=>{
  const id = req.params.id;
  await Product.findOneAndReplace({_id:id},req.body) 
  res.json('replace sucessuful with id'+id)
 };//patch
 const editProduct = async(req,res)=>{
const id = req.params.id;
await Product.findOneAndUpdate({_id:id},req.body)
res.json('updation sucessuful')
 };

 module.exports = {
deleteProduct,
editProduct,
createProduct,
readPorduct,
replaceProduct,
readProducts
 }