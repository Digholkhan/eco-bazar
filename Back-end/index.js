const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();
app.use(cors());
app.use(express.json());

const connectDb = require('./config/connectDb');
const token = require('jsonwebtoken');
const nodemailer = require("nodemailer");
const { registationController, verifyEmailController, logInController ,ForgotPasswordController,resetPasswordController } = require('./controler/authController');

const categoryRouter = require("./routes/category.route")


connectDb();

app.get('/', (req, res) => {
    res.send({ message: "Hello, World!" });
});

app.post('/registration', registationController);
app.get('/verifyEmail/:token', verifyEmailController);
app.post('/verifyEmail/:token', verifyEmailController);
app.post('/forgotPassword', ForgotPasswordController);
app.post('/login', logInController);
app.get("/resetPassword/:token", resetPasswordController);
app.post("/resetPassword/:token", resetPasswordController);

// http://localhost:8000/category
app.use("/category", categoryRouter)

// app.post("/category/add", categoryCreateController);
// app.get("/categories", categoryGetController);
// app.put("/category/:id", categoryUpdateController);
// app.delete("/category/:id", categoryDeleteController);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`localhost:${PORT}`);
});