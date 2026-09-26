// const express = require('express');
// const http = require('http');

// const app = express();

// app.get('/' , (req,res)=>{
//   return res.send('Hello from homepage');
// });

// app.get('/about' , (req,res)=>{
//   return res.send('Hello from About' + ' hey ' + req.query.name);
// });

// app.listen(3000 , console.log("Server Started"))
// app.post('/' ,(req,res)=>{
// res.end('Posting done')
// })

// const myServer = http.createServer(app);

// myServer.listen(3000, ()=>console.log("Server Started"));

const express = require('express');
const http = require('http');
const app = express();


app.get('/' , (req , res)=>{
  return res.send('hello from home page');
})

app.get('/about' , (req,res)=>{
  return res.send("hello "+ req.query.name);
})

app.get('/contact' , (req,res)=>{
  return res.send('hello contact');
})

app.use((req,res)=>{
  res.status(404).send('Page Not Found');
});

app.listen(3000,()=>console.log("server started"));

// const myServer = http.createServer(app);
// myServer.listen(3000 , ()=>console.log("Server Started"));