// const mongoose = require("mongoose");
// const express = require("express");

// const app = express();
// const PORT = 8000;
// const cors = require("cors");
// const bodyparser = require("body-parser");

// // MongoDB Connection
// mongoose.connect(
//  "mongodb+srv://ravishkumar:Kumar1234@cluster0.zzgljd7.mongodb.net/?appName=Cluster0"
// )
//   .then(() => console.log("MongoDB Connected Successfully"))
//   .catch((err) => console.error("MongoDB Connection Error:", err));

// // Schema and Model
// const userdetails = new mongoose.Schema({
//   userid: String,
//   password: String,
//   address: String,
// });

// // for order details 
//  const orderdetails= new mongoose.Schema({
//   userid:String,
//   cheeseandcorn:Number,
//   capsicum:Number,
//   margherita:Number,
//   onion:Number,
//   chessebust:Number,
//   address:String,
//   totalamount:Number
//  })
//  // for admin details 
//  const admindetails=new mongoose.Schema({
//   userid:String,
//   password:String,
//  })

// const details = mongoose.model("userdetails", userdetails);
// const odetails = mongoose.model("Orderdetails", orderdetails);
// const adetails=mongoose.model("admindetails",admindetails);
// // Middleware
// app.use(cors());
// app.use(express.urlencoded({ extended: true }));
// app.use(bodyparser.json());
// app.use(express.json());

// // Routes
// app.get("/", (req, res) => {
//   res.send("Hello World");
// });
//  // 1st root create

// app.post("/Createaccount", (req, res) => {
//   // first change here 
//   details.create({
//     userid: req.body.userid,
//     password: req.body.password,
//    address:req.body.address
//   })
//     .then(() => res.json({ Mesg: "Registration Successful" }))
//     .catch((err) => res.status(500).json({ Mesg: "Not Registered", error: err.message }));
// });
//  // 2nd root create 
// app.post("/checklogin", (req,res)=>{
//   const uid=req.body.userid
//   const pwd=req.body.password
//   details.findOne({"userid":uid}).then((mydata)=>{
//     if(mydata){
//       if(pwd==mydata.password){
//         res.json({userid:mydata.userid,address:mydata.address})
//       } else{
//         res.send(false)
//       }
//     } else{
//      res.send(false)
//     }
//   }).catch((err)=>console.log(err));
// })

// // third root create 
//  app.post("/placeorder",(req,res)=>{
//    odetails.create({
//      userid:req.body.userid,
//      cheeseandcorn:req.body.cheeseandcorn,
//      capsicum:req.body.capsicum,
//      margherita:req.body.margherita,
//      onion:req.body.onion,
//      chessebust:req.body.chessebust,
//      address:req.body.address,
//      totalamount:req.body.totalamount
//    })
//    .then((data) => res.json({ orderid:data._id.toString()}))
//     .catch((err) => res.status(500).json({ Mesg: "order not place Try Again !", error: err.message }));

//  })
//  // create admin path to database
//   app.post("/adminlogin",(req,res)=>{
//      const uid=req.body.userid
//   const pwd=req.body.password
//   adetails.findOne({"userid":uid}).then((mydata)=>{
//     if(mydata){
//       if(pwd==mydata.password){
//         res.json({Mesg:"login Successfull"})
//       } else{
//         res.send(false)
//       }
//     } else{
//      res.send(false)
//     }
//   }).catch((err)=>console.log(err));
// })
  
// app.get("/getorders",(req,res)=>{
//   odetails.find().then((mydata)=>res.send(mydata)).catch((err)=>console.log(err))
// })
// // Start the Server
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });



const mongoose = require("mongoose");
const express = require("express");
require("dotenv").config();

// razorpay 
const Razorpay = require("razorpay");
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});







const app = express();
const PORT = 8000;
const cors = require("cors");
const bodyparser = require("body-parser");

// MongoDB Connection
//mongoose.connect(
// "mongodb+srv://ravishkumar:Kumar1234@cluster0.zzgljd7.mongodb.net/fooddelivery?retryWrites=true&w=majority&appName=Cluster0"
//)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

// Schema and Model
const userdetails = new mongoose.Schema({
  userid: String,
  password: String,
  address: String,
});

const orderdetails= new mongoose.Schema({
  userid:String,
  cheeseandcorn:Number,
  capsicum:Number,
  margherita:Number,
  onion:Number,
  chessebust:Number,
  address:String,
  totalamount:Number
});

const admindetails=new mongoose.Schema({
  userid:String,
  password:String,
});

const details = mongoose.model("userdetails", userdetails);
const odetails = mongoose.model("Orderdetails", orderdetails);
const adetails = mongoose.model("admindetails", admindetails);

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(bodyparser.json());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Hello World");
});

// USER CREATE ACCOUNT (FIXED)
app.post("/Createaccount", (req, res) => {
  details.create({
    userid: req.body.userid,
    password: req.body.password,
    address: req.body.address
  })
    .then(() => res.json({ Mesg: "Registration Successful" }))
    .catch((err) => res.status(500).json({ Mesg: "Not Registered", error: err.message }));
});

// USER LOGIN
app.post("/checklogin", (req,res)=>{
  const uid=req.body.userid
  const pwd=req.body.password
  details.findOne({ userid: uid })
  .then((mydata)=>{
    if(mydata){
      if(pwd === mydata.password){
        res.json({userid:mydata.userid, address:mydata.address})
      } else{
        res.send(false)
      }
    } else{
     res.send(false)
    }
  })
  .catch((err)=>console.log(err));
});

// PLACE ORDER
app.post("/placeorder",(req,res)=>{
  odetails.create({
     userid:req.body.userid,
     cheeseandcorn:req.body.cheeseandcorn,
     capsicum:req.body.capsicum,
     margherita:req.body.margherita,
     onion:req.body.onion,
     chessebust:req.body.chessebust,
     address:req.body.address,
     totalamount:req.body.totalamount
  })
   .then((data) => res.json({ orderid:data._id.toString()}))
   .catch((err) => res.status(500).json({ Mesg: "order not placed", error: err.message }));
});

// ADMIN LOGIN
app.post("/adminlogin",(req,res)=>{
  const uid=req.body.userid;
  const pwd=req.body.password;

  adetails.findOne({ userid: uid })
  .then((mydata)=>{
    if(mydata){
      if(pwd === mydata.password){
        res.json({Mesg:"login Successfull"})
      } else{
        res.send(false)
      }
    } else{
     res.send(false)
    }
  })
  .catch((err)=>console.log(err));
});

// GET ORDERS
app.get("/getorders",(req,res)=>{
  odetails.find()
  .then((mydata)=>res.send(mydata))
  .catch((err)=>console.log(err))
});


// payment 
app.post("/create-payment", async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100, // convert to paise
      currency: "INR",
      receipt: "order_rcptid_11",
    };

    const order = await razorpay.orders.create(options);
    res.json(order);

  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
