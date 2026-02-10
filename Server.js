import dotenv from 'dotenv';

dotenv.config();

import express from 'express'
import connectDB from './src/DB/database.js';
import userRouter from './src/Routes/user.routes.js';
const app = express()
import cors from 'cors'
import categoryRouter from './src/Routes/category.routes.js';
import subcatRouter from './src/Routes/subcategory.routes.js';
import cartRouter from './src/Routes/cart.routes.js';
import orderRouter from './src/Routes/oreder.routes.js';
import foodRouter from './src/Routes/food.routes.js';
import paymentRouter from './src/Routes/payment.routes.js';
const port = 3000
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/user',userRouter)
app.use('/cat', categoryRouter)
app.use('/subcat', subcatRouter)
app.use('/cart', cartRouter)
app.use('/order', orderRouter)
app.use('/food', foodRouter)
app.use('/payment', paymentRouter)



connectDB()
.then(() =>{
    app.listen(port, () =>{
        console.log(`Example app listening on port http://localhost:${port}`);
        
    })
})
.catch((error) => {
    console.error("Database connection error:", error);
    process.exit(1);
})

