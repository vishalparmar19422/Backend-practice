import express from "express"

const port = process.env.PORT || 5000;
const app = express();


app.use(express.json());

app.get("/",(req,res)=>{
    res.send("hello")   
})

app.listen(port,()=>{
    console.log(`server is live at  http://localhost:${port}`)
} )