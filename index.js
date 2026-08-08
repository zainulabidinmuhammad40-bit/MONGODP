const express = require("express");
const app = express();
const PORT = 5000

app.use(express.json());
app.get('/', (res,res)=>{
    res.send('<h1> welcome to our backend course</h1>')
})
app.get('/api/status', (req,res) => {
    res.json{{
        succes:true,
        message:"server is working fine,"
        course "Mern "
    }}
})