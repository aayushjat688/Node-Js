// const http = require('http');
// const fs = require('fs');

// const myServer = http.createServer((req , res)=>{
//   // console.log("New Req Rec.");
//   const log = `${Date.now()}: ${req.url} New Req Recieved\n`;
//   fs.appendFile('log.txt' , log , (err , data)=>{
//     switch(req.url){
//       case '/' : res.end('HomePage')
//       break;
//       case '/about' : res.end('I am aayush jat')
//       break;
//       default : res.end('404');
//     }
//   } );
//   // console.log(req);
//   // console.log(res);
//   // res.end("Hello from server");
// });

// myServer.listen(8000 , ()=> console.log('Server Started!'));

const http = require('http');

const myServer = http.createServer((req , res)=>{
  // console.log("Server Started");
  switch(req.url){
    case '/' : res.end('Homepage')
    break;
    case '/about' : res.end('I am Aayush')
    break;
    case '/contact' : res.end('Our email address AAyush@aayush.aayush')
    break;
    default : res.end('404 page not found')
  }
  // res.end("Welcome to my Server");
});

myServer.listen(3000 , ()=>console.log("EveryThing is fine!"))
