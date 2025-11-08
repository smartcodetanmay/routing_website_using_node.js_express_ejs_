let express = require('express')
let app=express();

app.set("view engine" , "ejs")

app.get("/",(req,res)=>{
    res.render("api")
})
app.get("/about",(req,res)=>{
    res.render("about")
})
app.get("/course",(req,res)=>{
    res.render("course")
})
app.get("/course/A",(req,res)=>{
    res.render("courseA")
})
app.listen(8080,()=>{
    console.log("Run at localhost id 8080")
})