import express from "express";                                 
import mongoose from 'mongoose';
import dotenv from'dotenv';
// import payment from './model/paymentmodel.js'
import paymentroute from './routes/paymentroute.js'
import bodyParser from "body-parser";


dotenv.config();


const App=express();


App.use(bodyParser.json());
App.use(bodyParser.urlencoded({ extended: true }));

App.set("view engine", "pug");
App.set("views", "./views");

mongoose.connect(process.env.MONGO_URL)
.then(()=> console.log("database connected"))
.catch((e)=> console.log("error of database",e.message))

App.use("/payment",paymentroute);
console.log("Key:", process.env.API_KEY);
console.log("Secret:", process.env.API_SECRET);

const PORT=process.env.PORT||5000

App.listen(PORT|| 5000,()=>
{
    console.log("server run on the ",{PORT});
})