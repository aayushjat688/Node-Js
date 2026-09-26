const mongoose = require('mongoose');

async function connectToMongo(url){
  mongoose
  .connect(url)
  .then(()=>console.log('Connected to Mongo'))
  .catch(()=>console.log("Error occur to connect to Mongo"));
}

module.exports ={connectToMongo} ;