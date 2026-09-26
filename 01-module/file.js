// fs = FileSystem
const os = require(os.cpus().length);
console.log(os);
const fs = require('fs');
fs.writeFileSync('./test.txt' ,"hey there");

fs.appendFileSync('./test.txt' , 'my name is aayush')
const log = fs.readFileSync('./test.txt' , 'utf-8')
console.log(log);
//sync always returen blocking
//async not return it require callback fun non blocking
// const log2 = fs.readFileSync('./contact.txt' , 'utf-8')
// console.log(log2);
fs.readFile('./contact.txt' , 'utf-8' , (err , result)=>{
  if(err){
    console.log("Erroe" ,err);
  }
  else{
    console.log(result);
  }
})
// const os = require('os')
// console.log(os.cpus().length);
// syncronous = blocking
// fs.writeFileSync('./test.txt','Hello there');
// // async = non blocking
// fs.writeFile("./test.txt" , 'hello there' , (err)=>{});

// console.log("1");

// //blocking...
// const result = fs.readFileSync("./contacts.txt" , 'utf-8')
// console.log(result);

// console.log("2");

//non blocking
// console.log("1");

// fs.readFile("./contacts.txt" , 'utf-8' , (err , result)=>{
//   if(err){
//     console.log("Error");
//   }else{
//     console.log(result);
//   }
// })

// console.log("2");


// utf - encoding -- which type of file is reading text vdo img etc

// // const result =  fs.readFileSync("./contacts.txt" , "utf-8")
// // console.log(result);

// // it require callback it does not return anything
// // fs.readFile("./contacts.txt" , "utf-8" , (err , result)=>{
// //   if(err){
// //     console.log("Error");
// //   }else{
// //     console.log(result);
// //   }
// // })

// // fs.writeFileSync("./test.txt" , "its not already in it ")

// // fs.appendFileSync("./test.txt" , new Date().getDate().toLocaleString());

// fs.appendFileSync('./test.txt' , `\n${Date.now().toLocaleString()}He there\n`);

// // fs.cpSync("./test.txt" , "./copy.txt");

// // fs.unlinkSync("./copy.txt");

// console.log(fs.statSync("./test.txt").isFile());
// fs.mkdirSync('my-docs/a/b' , {recursive : true})


