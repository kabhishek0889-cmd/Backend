// const fs = require("fs"); // coommon js module system tarika to load modules
const fsp = require("fs/promises"); //promise based asynchronous file write operation
const path = require("path"); // path module is used to work with file and directory paths
const os = require("os"); // os module is used to get information about the operating system

// write file synchronously 
// fs.writeFileSync("hello.txt", "Hello World");   
// console.log("1");

// callback-based synchronous file write operation
// fs.writeFileSync("hello.txt","this is a callback-based synchronous file write operation",
//     (err) => {
//         if(err){
//             console.log("Error while writing file");
//         }
//         console.log("File written successfully");

//     },
// ); // write file synchronously

// console.log("2");
// promise-based asynchronous file write operation
// async function writeFile(data){
//     try{
//         const data = await fsp.writeFile("hello.txt", "hii this is a promise based asynchronous file write operation");
//         console.log("File written successfully");
//     }catch(err){
//       
//     }
// } 
// writeFile();
// console.log("3");

// async function readFile(params){
//     try{
//         const date = await fsp.readFile("hello.txt","utf8");
//         console.log(date);
//     } catch(err){
//         console.log("Error while reading file");
//     }
// }
// readFile();

// write JSON file
// let student = {
//     name: "John",
//     age: 20,
//     city: "New York",
// }

// async function writeJson(){
//     try{
//         await fsp.writeFile("student.json",JSON.stringify(student, null, 2));

//     }catch(err){
//         console.log("Error while writing JSON file");
//     }
// }
// writeJson();

// read JSON file
// async function readJson(){
//     try{
//         const data = await fsp.readFile("student.json", "utf8");
//         console.log(JSON.parse(data));
//     }catch(err){
//         console.log("Error while reading JSON file");
//     }
// }
// readJson();

// append to file
// async function append(){
//     try{
//         await fsp.appendFile("hello.txt", "hello ji \n");
//     }catch(err){
//         console.log("Error while appending to file");
//     }
// }
// append();
 
// delete file
// async function deleteFile(){
//     try{
//         await fsp.unlink("student.json");
//     }catch(err){
//         console.log("Error while deleting file");
//     }
// }
// deleteFile();


// creating and reading directory
// make directory(folder)
// async function createFolder(){
//     try{
//         await fsp.mkdir("nishant");
//     }catch(err){
//         console.log("Error while creating folder");
//     }
// }
// createFolder();


// make directory(folder) recursively
// async function createFolder(){
//     try{
//         await fsp.mkdir("media/photos", { recursive: true });
//     }catch(err){
//         console.log("Error while creating folder");
//     }
// }
// createFolder();

//  read directory(folder)
// async function readFolder(){
//     try{
//         const data = await fsp.readdir("media",{recursive: true});
//         console.log(data);
//     } catch(err){
//         console.log("Error while reading folder");
//     }
// }
// readFolder();

//  use __dirname and __filename to get the current directory and file path
// console.log(__dirname); // gives the current directory path
// console.log(__filename); // gives the current file path


// async function readUser(params){
//     try{
//         const data = await fsp.readFile(path.join("data","user.json"), "utf8");
//         console.log(JSON.parse(data));
//     }catch(err){
//         console.log("Error while reading user.json file");
//     }
// }
// readUser();

// path most important methods 
// path module is used to work with file and directory paths
// console.log(path.join("data","user.json")); // gives the path of user.json file 
// conole.log(path.resolve("data","user.json")); // gives the absolute path of user.json file
// console.log(path.basename("data/user.json")); // gives the base name of user.json file
// console.log(path.extname("data/user.json")); // gives the extension of user.json file
// console.log(path.parse("media/photos/2026/img.png")); // gives the object with root, dir, base, ext, name of user.json file


// os module is used to get information about the operating system
// console.log(os.arch()); // gives the architecture of the operating system
// console.log(os.availableParallelism()); // gives the number of logical CPU cores available
// console.log(os.cpus().length); // gives the number of physical CPU cores available
// console.log(os.version()); // gives the version of the operating system
// console.log(os.machine()); // gives the machine type of the operating system
// console.log(os.uptime()); // gives the uptime of the operating system in seconds
// console.log(os.platform()); // gives the platform of the operating system
// console.log(os.totalmem()); // gives the total memory of the operating system in bytes
// console.log(os.freemem()); // gives the free memory of the operating system in bytes  
// console.log(os.release()); // gives the release version of the operating system 


