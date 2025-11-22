const express=require('express');
const router=express.Router();
const Todo=require('./models');

router.get('/get',async(req,res)=>{
    try{
        const todos=await Todo.find();
        res.status(200).json(todos);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});
router.post('/create',async(req,res)=>{
    try{
        const {title} = req.body;
        const todo=new Todo({
            title:title
        });
        const newTodo=await todo.save();
        res.status(201).json({id:newTodo.id,newTodo});
    }catch(err){
        res.status(400).json({message:err.message});
    }
});
router.patch('/update/:id',async(req,res)=>{
    try{
        const todo=await Todo.findById(req.params.id);
        if(!todo){
            console.log("No document found in the database")
            return res.status(404).json({error:"NO doc in mongo!"})
        }
        todo.completed = true;
        const updatedTodo = await todo.save();
        res.json(updatedTodo);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
router.delete('/delete/:id',async(req,res)=>{
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) return res.status(404).json({ message: "Todo not found" });

        await todo.deleteOne();
        res.json({ message: "Todo deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
module.exports=router;
