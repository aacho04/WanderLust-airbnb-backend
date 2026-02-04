const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const listingSchema=new Schema({
     title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required:true,
    set:(v)=>v===""? "https://www.pexels.com/photo/black-hanging-bridge-surrounded-by-green-forest-trees-775201.jpg":v,
    default:"https://www.pexels.com/photo/black-hanging-bridge-surrounded-by-green-forest-trees-775201.jpg"
  },
  price: {
    type: Number,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  }
});

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;