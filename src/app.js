const express = require('express');
const app = express();

app.get("/",(req, res) => {
   res.send("Dashboard Page from server");
});


app.get("/test",(req, res) => {
   res.send("Test Page from server");
});

app.get("/hello",(req, res) => {
   res.send("Hello Page from server");
});


app.listen(7777, () => {
    console.log('Server is running on port 7777');
});

