const express=require('express');
const router=express.Router();
const user=require('../models/user')
router.use(express.json())
router.use(express.urlencoded({extended:true}));

router.post("/login",async(req,res)=>{
    try{
        const users=await user.findOne({email:req.body.email})

        if (!users){
            return res.status(404).send({message:"user not found"})
        }
        if(users.password===req.body.password){
            res.status(200).send({message:"login successfull"})
        }else{
            res.status(401).send({message:"invalid credentials"})
        }
    }
    catch(error){
        console.error(error);
        res.status(500).send({message:"error in server!"})
    }
})
module.exports=router;