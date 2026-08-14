const express=require("express");
const fs=require("fs");
const path=require("path");
const nodemailer=require("nodemailer");
const app=express(),PORT=process.env.PORT||3000;
app.use(express.json({limit:"50kb"}));
app.use(express.static(__dirname));
app.post("/api/contact",async(req,res)=>{
 const {name,email,message}=req.body||{};
 if(!name||!email||!message)return res.status(400).json({message:"Please fill all fields."});
 const item={name:String(name).trim(),email:String(email).trim(),message:String(message).trim(),receivedAt:new Date().toISOString()};
 const file=path.join(__dirname,"messages.json");
 let list=[];try{list=JSON.parse(fs.readFileSync(file,"utf8"))}catch{}
 list.push(item);fs.writeFileSync(file,JSON.stringify(list,null,2));
 if(process.env.SMTP_HOST&&process.env.SMTP_USER&&process.env.SMTP_PASS&&process.env.ADMIN_EMAIL){
  try{let t=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:Number(process.env.SMTP_PORT||587)===465,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}});
  await t.sendMail({from:process.env.SMTP_USER,to:process.env.ADMIN_EMAIL,replyTo:item.email,subject:"Portfolio message from "+item.name,text:`Name: ${item.name}\nEmail: ${item.email}\n\n${item.message}`});
  }catch(err){console.error(err.message)}
 }
 res.json({message:"Message received successfully."});
});
app.get("/api/health",(req,res)=>res.json({ok:true}));
app.listen(PORT,()=>console.log(`Portfolio: http://localhost:${PORT}`));