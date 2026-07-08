// fs = FileSystem
const fs = require('fs');
// sync = syncronous
// fs.writeFileSync('./test.txt','Hello there');
//async
// fs.writeFile("./test.txt" , 'hello there' , (err)=>{});
// utf - encoding -- which type of file is reading text vdo img etc

// const result =  fs.readFileSync("./contacts.txt" , "utf-8")
// console.log(result);

// it require callback it does not return anything
// fs.readFile("./contacts.txt" , "utf-8" , (err , result)=>{
//   if(err){
//     console.log("Error");
//   }else{
//     console.log(result);
//   }
// })

// fs.writeFileSync("./test.txt" , "its not already in it ")

// fs.appendFileSync("./test.txt" , new Date().getDate().toLocaleString());

fs.appendFileSync('./test.txt' , `\n${Date.now().toLocaleString()}He there\n`);

// fs.cpSync("./test.txt" , "./copy.txt");

// fs.unlinkSync("./copy.txt");

console.log(fs.statSync("./test.txt").isFile());
fs.mkdirSync('my-docs/a/b' , {recursive : true})
