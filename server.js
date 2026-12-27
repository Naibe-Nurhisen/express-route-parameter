const express = require("express")

const app = express()
const port = 3000;

app.get("/book/:bookId", function(req, res){
   console.log(req.params)
})



app.listen(port, function() {
    console.log(`server is running on port ${port}`); 
})