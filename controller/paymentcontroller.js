 import payment from '../model/paymentmodel.js';
import Razorpay from 'razorpay';
 import dotenv from 'dotenv';
 import crypto from 'crypto'
 
 dotenv.config();
 console.log("API_KEY:", `"${process.env.API_KEY}"`);
console.log("API_SECRET:", `"${process.env.API_SECRET}"`);

 const  razorpay  =new  Razorpay (
    {
          key_id: process.env.API_KEY.trim(),  
           // your public key
          key_secret: process.env.API_SECRET.trim() 
    }
)

export const home = (req,res) => {
    res.render("index", {
        title: "Payment Gateway",
        key_id: process.env.API_KEY.trim()  // send public key to Pug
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
    console.log("Creating Razorpay order with options:", option);
    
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
        const body= razorpay_order_id + "|"  +  razorpay_payment_id ;
        const expectedSignature= crypto
        .createHmac('sha256', process.env.API_SECRET.trim())
        .update(body)
        .digest("hex");

        console.log("Razorpay payment id:", razorpay_payment_id);
        console.log("Razorpay order id:", razorpay_order_id);
        console.log("Razorpay signature:", razorpay_signature);
        console.log("Computed signature:", expectedSignature);

    if (expectedSignature === razorpay_signature) {
  // Update your payment document
  await payment.updateOne(
    { orderid: razorpay_order_id },
    {
      payment_id: razorpay_payment_id,
      status: "paid"
    }
  );
  res.status(200).send("Payment verified successfully");
} else {
  res.status(400).send("Payment verification failed");
  
}
    }

    catch(err)
    {
        console.log(err)
        res.status(500).send("error occuring while verify payment")
    }
}