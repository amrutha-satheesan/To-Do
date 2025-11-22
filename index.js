const express=require('express');
const bodyParser=require('body-parser');
const mongoose=require('mongoose');
require('dotenv').config();

const app=express();
const PORT=process.env.PORT||3000;

app.use(bodyParser.json());

mongoose.connect(process.env.MONGO_URI).then(()=>console.log("MongoDB connected"))
.catch((err)=>console.log("Connection error:",err));

app.get('/',(req,res)=>{
    res.send('Running');
});

const router=require('./routes')
app.use('/api/todos', router);

app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
});