const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listing=require("./models/listing");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/ExpressError.js")
const wrapAsync=require("./utils/wrapAsync.js");
const{listingSchema}=require("./schema.js");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")))



const validateListing=(req,res,next)=>{
    let {error}=listingSchema.validate(req.body);
   
   if(error){
    let errMsg=error.details.map((el)=>el.message).join(".");
    console.log(error)
    throw new ExpressError(400,errMsg)
   }else{
    next();
   }
}
app.listen(8080,(req,res)=>{
    console.log("Server is listening to port 8080");

})

app.get("/",(req,res)=>{
    res.send("HI I IAM Root");

});


app.get("/testListing",wrapAsync(async(req,res)=>{
    let SampleListing=new Listing({
        title:"My new Villa",
        description:"By the beach",
        price:1200,
        location:"Wayanad Kerala",
        country:"India",
        image:"",
    });
    await SampleListing.save();
    console.log("Sample was saved");
    res.send("Sampling is successful");
}));

//Index Route
app.get("/listing",validateListing,wrapAsync(async(req,res)=>{
   const listing=await Listing.find({});
   res.render("./listings/index.ejs",{listing});

}))
app.get("/listing/new",(req,res)=>{
   
res.render("./listings/new.ejs");

})

app.get("/listing/:id",wrapAsync(async(req,res,next)=>{
   
         let {id}=req.params;
           if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ExpressError(400, "Invalid listing ID"));
  }
    const list =await Listing.findById(id);
    if(!list){
        throw new ExpressError(404,"Location not available");
    }
    res.render("./listings/show.ejs",{list});
   


}))

app.get("/listing/:id/edit",wrapAsync(async(req,res,next)=>{
    
            let {id}=req.params;
              if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new ExpressError(400, "Invalid listing ID"));
  }
            const list=await Listing.findById(id);
            res.render("./listings/edit.ejs",{list});
    

}));


//create route

app.post("/listing",validateListing,wrapAsync(async(req,res,next)=>{
    //let{title,description,image,price,country,location}=req.body;
   // let listing=req.body.listing;
   if(!req.body.listing){
    throw new ExpressError(400,"SEND VALID DATA FOR LISTING")
   }
   

   const newList=new Listing(req.body.listing);
    // if(!newList.title){
    //     throw new ExpressError(404,"Title is Missing");
    // } if(!newList.description){
    //     throw new ExpressError(404,"Description is Missing");
    // } if(!newList.location){
    //     throw new ExpressError(404,"Location is Missing");
    // }
    await newList.save();
    res.redirect("/listing");
  
   

}));

app.put("/listing/:id",validateListing,wrapAsync(async(req,res)=>{
    if(!req.body.listing){
    throw new ExpressError(400,"SEND VALID DATA FOR LISTING")
   }
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listing/${id}`);


}))

app.delete("/listing/:id",wrapAsync(async(req,res)=>{
    let {id}=req.params;
    console.log(await Listing.findByIdAndDelete(id));
    res.redirect("/listing");
}))





// app.use((req,res,next)=>{
    
//     res.render("./listings/pagenotfound.ejs");
   
// });


async function main(){
   mongoose.connect('mongodb://127.0.0.1:27017/wanderLust')

}
main().then(()=>{console.log("Connected to Database")})
.catch((err=>{console.log("Error")}))

app.use("/",(req,res,next)=>{
    
    next(new ExpressError(404,"Page Not Found"));
});
app.use((err,req,res,next)=>{
    
    let{status=500,message="Something went wrong"}=err;
   res.status(status).render("./listings/error.ejs",{message});
   // res.status(status).send(message);
   // res.send("Something went wrong");

})

