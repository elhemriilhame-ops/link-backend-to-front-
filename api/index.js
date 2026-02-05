
const express = require('express');
// @todo import .env  and config 

const app = express();
// creating an end point

app.get('/',(req,res)=>{
    res.send('azul')
});
app.get('./api/user',(req,res)=>{
    res.json({})
})


// @todo create and import from .env file
const PORT =3020
// @create /api/user/ and create send json file
app.listen(PORT,()=>{
    console.log('the  app is runnig in port  '+ PORT)
})