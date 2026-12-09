require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const connectDb = require('./config/connectDb');
const token = require('jsonwebtoken');
const nodemailer = require("nodemailer");
const { registationController, verifyEmailController, logInController ,ForgotPasswordController,resetPasswordController, reverificationController } = require('./controler/authController');


connectDb();

app.get('/', (req, res) => {
    res.send({ message: "Hello, World!" });
});

app.post('/registration', registationController);
app.post('/verifyEmail/:token', verifyEmailController);
app.post('/forgotPassword', ForgotPasswordController);
app.post('/login', logInController);
app.post("/resetPassword/:token", resetPasswordController);
app.post("/reverification", reverificationController);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`localhost:${PORT}`);
});