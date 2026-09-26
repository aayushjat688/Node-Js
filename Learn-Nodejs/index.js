require('dotenv').config()
const mongoose = require('mongoose')
const express = require('express');
const path = require('path')
const fs = require('fs');
const app = express();
const morgan = require('morgan');
const router = require('./routes/product');
const userRouter = require('./routes/users')
const cors = require('cors')
// 8EdtB25Kza60lguW password
console.log(process.env.DB_PASSWORD)



//db connection 
;

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
console.log('Mongoose connected')
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}





//middleware
app.use(cors())
app.use(express.json());
app.use('/api/products' , router);
app.use('/api/users',userRouter);
// app.use(express.static('public'))
// app.use(morgan('default'));
// app.use(express.urlencoded());

//  const auth = (req,res,next)=>{
//   // console.log(req.query);
//   if(req.body.password){
//     next();
//   }else{
//     res.end('Unauthorized');
//   }
//  }



 



// app.use((req,res,next)=>{
//   res.send(req.get('user-Agent'));
// })


app.listen(process.env.PORT,()=>console.log("Server Started"));