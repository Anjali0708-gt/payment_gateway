 import payment from '../model/paymentmodel.js';
import Razorpay from 'razorpay';
 import dotenv from 'dotenv';
 import crypto from 'crypto'
 
 dotenv.config();

 const  razorpay  =new  Razorpay (
    {
          key_id: process.env.API_KEY,       // your public key
          key_secret: process.env.API_SECRET 
    }
)

export const home = (req,res) => {
    res.render("index", {
        title: "Payment Gateway",
        key_id: process.env.API_KEY  // send public key to Pug
    });
};

export const createorder = async(req,res)=>
{
     try{
     const amount=5;
     const receiptId=`receipt_${Date.now()}`
    const option ={
        amount:amount*100,
        // due to  Razorpay  read as 500 as 5.00 like this
        currency:'INR',
        receipt: receiptId

    };
    const order= await razorpay.orders.create(option);
    console.log("Order:", order);
    await payment.create(
        {
            status:"created",
            orderid:order.id,
            amount:amount
        }
    );
    res.status(200).json(order);
}
 catch(err)
 {
     console.error("Error creating order:", err); // log full error
    res.status(500).json({ error: err.message });
 }
}

export const verifypayment =async (req,res)=>
{
    try
    {
        const{ razorpay_payment_id, razorpay_order_id, razorpay_signature}=req.body;
        const body= razorpay_order_id + "||"  +  razorpay_payment_id ;
        const signature= crypto
        .createHmac('sha256', process.env.API_SECRET)
        .update(body)
        .digest("hex");

    
     if(signature=== razorpay_signature)
     {
        console.log("sucessfull payment");
        res.status(200).json("sucessful verification")
     }
     else{
        console.log("error ocuur");
        res.status(500).json("error occur in verification");
        
     }
    }

    catch(err)
    {
        console.log(err)
        res.status(500).send("error occuring while verify payment")
    }
}