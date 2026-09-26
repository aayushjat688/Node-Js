  const data = require('../data.json');

const users = data.users;
  const deleteProduct = (req,res)=>{
  const id = +req.params.id;
  const productIndex = users.findIndex(p=>p.id==id);
  users.splice(productIndex,1);
  res.json('deleted');
 };
 const createProduct = (req,res)=>{
  const data = req.body;
  users.push(data);
  res.json("user added sucessful");
 };
   const readProducts = (req,res)=>{
 res.json(users)
 };
 const readPorduct = (req,res)=>{
const id = Number(req.params.id);
const user = users.find(p=>p.id===id);
 res.json(user)
 };
  const replaceProduct = (req,res)=>{
  const id = Number(req.params.id);
  const productIndex = users.findIndex(p=>p.id==id);
  users.splice(productIndex,1,{...req.body, id:id});
  res.json(' put sucessuful ')
 };
 const editProduct = (req,res)=>{
const id = +req.params.id;
const productIndex = users.findIndex(p=>p.id==id);
const user = users[productIndex];
users.splice(productIndex,1,{...user,...req.body});
res.json('updation suce')
 };

 module.exports = {
deleteProduct,
editProduct,
createProduct,
readPorduct,
replaceProduct,
readProducts
 }