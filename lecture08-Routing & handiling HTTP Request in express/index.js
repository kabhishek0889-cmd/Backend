import express from "express";
import products from "./product.json" with { type: 'json'};
const app = express();
app.use(express.text());
app.use(express.json());

const students = [
    {
        id:1,
        name:"abhishek",
        age:23
    },
    {
        id:2,
        name:"abhi",
        age:34
    },
    {
        id:3,
        name:"manish",
        age:45
    },
    {
        id:4,
        name:"vishal",
        age:53
    }
]

app.get("/students/:id",(req,res) =>{
    // console.log(req.params.id)
    const {id} = req.params;

    let student = students.find((std) => std.id === Number(id))
    if(student === undefined){
        res.status(404).json({message:"Student not found"})
    }
    res.json(student)
})

app.get("/products",(req,res) =>{
    // res.json(products)
    // console.log(req.query);
    const {name} = req.query;
let result = [...products]
if(name){
    result = result.filter((p) => 
        p.name.toLowerCase().includes(name.toLowerCase()),
    );
    if(result.length){
        return res.json(result);
    }
    return res.status(404).json({message:"Product not found"})

}
res.json(result);
});

app.post("/products",(req,res) =>{
    const {name,category,price} = req.body;
    let newID = products.length+1;
    let newProduct ={
        id:newID,
        name,
        category,
        price,
        rating:0,
    }
    products.push(newProduct);
    res.status(201).json({
        date:newProduct,
        message:"Product created Successfuly",
    })
    // console.log(req.body);
})












// app.get("/" , (req,res) =>{
//     res.status(201);
//     res.send("Welcome to Express.js");
// })



app.listen(5050, () => {
    console.log("Server is listening on port 5050",5050);
 
})