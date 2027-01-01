import express from "express";
const server = express();
// server.use(express.json()); // middleware to parse JSON data from request body   
server.get("/" , (req,res) => {
    res.end("Welcome to Express.js");
});
server.get("/shoes" , (req,res) => {
    res.json({shoes:["Nike","Adidas","Puma"]});
});

server.listen(4000, () =>{
    console.log("Server is listening on port 4000",4000);
})
