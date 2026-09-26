const mongoose = require('mongoose')
const {Schema} = mongoose;
const productSchema = new Schema({

  title:{type:String,
    required:true},
  description:String,
  price:{type:Number , min:[0,'too low'] , max:[5000,'too high'],required:true},
  discountPercentage:Number,
  rating:Number,
  category:String,
thumbnail:{type:String,
  required:true},
images:[String],

})

const Product = mongoose.model('Product', productSchema);

module.exports = {
  Product
}
