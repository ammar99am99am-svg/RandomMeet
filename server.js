import express from 'express'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const app=express(); const root=path.dirname(fileURLToPath(import.meta.url)); const dist=path.join(root,'dist');
app.get('/health',(req,res)=>res.json({ok:true,app:'RandomMeet'})); app.use(express.static(dist)); app.get('*',(req,res)=>res.sendFile(path.join(dist,'index.html')));
const port=process.env.PORT||3000; app.listen(port,'0.0.0.0',()=>console.log('RandomMeet listening on '+port));