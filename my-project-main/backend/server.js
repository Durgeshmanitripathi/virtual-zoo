const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/animals',(req,res)=>{res.json([{id:1,name:'Lion'},{id:2,name:'Elephant'},{id:3,name:'Penguin'}]);});
app.listen(5000,()=>console.log('Server running on port 5000'));