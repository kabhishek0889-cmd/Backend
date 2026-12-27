import http from "http";
const server = http.createServer( (req,res) =>{
    // console.log("Request received"); 
    // console.log(req);  
    // console.log("HTTP Method:",req.method); 
//     console.log("HEADERS:",req.headers);
//     console.log("URL:",req.url);
// res.statusCode = 200; // sets the status code of the response to 200 (OK).
// res.end("Hello from the server!"); // sends response to the client.

// res.end("<h1>Hello from the server!</h1> <mark>How are you?</mark>"); // sends response to the client.
// res.setHeader("Content-Type","application/json"); // sets the Content-Type header of the response to application/json.
// res.end(JSON.stringify({name:"abhishek",age:22}));

// res.setHeader("Content-Type","text/html"); // sets the Content-Type header of the response to text/html.

const shoes =[{name:"Nike",price:100},{name:"Adidas",price:120},{name:"Puma",price:80},{name:"Reebok",price:90}];
const phones =[{name:"iPhone",price:1000},
    {name:"Samsung",price:1200},
    {name:"OnePlus",price:800},
    {name:"Google Pixel",price:900}];

let url = req.url;
if(url ==="/"){
    res.end("<h1>Welcome to the Home Page</h1>");

}else if(url ==="/shoes"){
    res.setHeader("Content-Type","application/json");
    res.end(JSON.stringify(shoes));

}
else if(url ==="/phones"){
    res.setHeader("Content-Type","application/json");
    res.end(JSON.stringify(phones));
}
else{
    res.end("<h1>404 Not Found</h1>");

}

 }); // returns an instance of server.


 // The listen() method is used to bind and listen for connections on the specified host and port.
server.listen(3000, () =>{
    console.log("Server is listening on port 3000");
})
// console.log("Server is running...");
