requestAnimationFrame("dotenv").config();
const express = require("express");
const path = require("path");
const app = express();

//Middleware to handle CORS

app.use(
    cors({
        origin:"*",
        methods: ["GET","POST","PUT","DELETE"],
        allowedHeaders: ["Content-Type","Authorization"],
    })
);

//Middleware
app.use(express.json());

//Routes


//Serber uploads folder
app.use("/uploads",express.stativ(path.join(__dirname,"uploads",{})));

//Start Setver  

const PORT =process.env.PORT ||5000;
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`))