import mongoose from 'mongoose';
const paymentschema= new mongoose.Schema(
{
    payment_id:{type:String  },
    orderid:{type:String,required:true},
    status:{type:String,required:true},
    amount:{type:String,required:true}
},

    {timestamps:true}
    // this is used in place of created at

)
const payment= mongoose.model('payment', paymentschema)
export default payment;