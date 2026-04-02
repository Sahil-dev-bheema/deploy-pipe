import express from 'express';
const app = express();
 
const port = 8080;

app.get('/',(req,res)=>{
res.json({message:"hello world "}).status(400)
})

app.listen(port , (req,res)=>{
    console.log("this site is listening to ",port);
})
