import Payment from "../Models/paymentModel.js";

export async function AddPayment(req, res) {
    const {orderId, paymentType, amount, cardType} = req.body
    try {
        const checkPayment = await Payment.findOne({orderId})
        if(checkPayment){
            return res.status(400).json({
                Message : "Payment already exists",
                Success : false,
                Data : null
            })
        }
        const newPayment = new Payment({
            orderId,
            paymentType,
            amount,
            cardType
        })
        await newPayment.save()
        return res.status(201).json({
            Message : "Payment Added",
            Success : true,
            Data : newPayment
        })
        
        
    } catch (error) {
        return res.status(500).json({
            Message : "INTERNAL SERVER ERROR",
            Success : false,
            Data : null
        })
        
    }
    
}

export async function GetPayment(req, res) {
    try {
        const checkPay = await Payment.find()
        if(checkPay.length == 0){
            return res.status(400).json({
                Message : "Payment Not Done Yet",
                Success : false,
                Data : null
            })
        }
        return res.status(200).json({
            Message : "Payment Done",
            Success : true,
            Data : checkPay
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            Message : "INTERNAL SERVER ERROR",
            Success : false,
            Data : null
        })
        
        
    }

    
}