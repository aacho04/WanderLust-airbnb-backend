const mongoose=require("mongoose");
const initdata=require("./data.js");
const Listing=require("../models/listing.js");
async function main(){
   mongoose.connect('mongodb://127.0.0.1:27017/wanderLust')

}
main().then(()=>{console.log("Connected to Database")})
.catch((err=>{console.log("Error")}))

const initDb=async()=>{
    await Listing.deleteMany({});
    await Listing.insertMany(initdata.data);
    console.log("Data was initialised");
}

initDb();
