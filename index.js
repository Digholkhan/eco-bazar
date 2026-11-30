require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send({ message: "Hello, World!" });
});


// const PORT = process.env.PORT || 3000;

app.listen(8000, () => {
    console.log("localhost:8000");
});