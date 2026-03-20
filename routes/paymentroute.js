import express from 'express'
import {home,verifypayment,createorder} from '../controller/paymentcontroller.js';
const router=express.Router();

router.get("/",home)
router.post("/createorder",createorder)
router.post("/verifypayment",verifypayment)

export  default router;