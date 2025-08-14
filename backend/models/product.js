const mongoose=require('mongoose')
const productSchema=new mongoose.Schema({
    title:String,
    discription:String,
    status:String,
    image_url:String
});
module.exports=mongoose.model('products',productSchema)