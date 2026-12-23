const User = require("../model/user");
const { verifyEmail } = require("../utilis/emailSender");
const {ForgotPasswordEmail} = require("../utilis/emailSender");
const jwt = require("jsonwebtoken")

const registationController = async (req, res) => {
    const { firstName,lastName, email, password, confirmPassword } = req.body;
    console.log({ firstName,lastName, email, password, confirmPassword })

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        return res.json({
            success: false,
            message: "Please fill all the fields"
        });
    }

    if (password !== confirmPassword) {
        return res.json({
            success: false,
            message: "Passwords do not match"
        });
    }

    let existingUser = await User.findOne({email})

    if (existingUser) {
        return res.json({
            success: false,
            message: "This user already exist"
        });
    }

    const newUser = new User(req.body)
    console.log(newUser)

    await newUser.save();

    let token = jwt.sign({
        id: User._id,
        email: User.email,
        role: User.role
    }, process.env.JWT_SECRET, { expiresIn: '1d' })

    console.log(token)

    res.json({
        success: true,
        message: "Registration successful",
        token: token
    });

    verifyEmail(email, token);
    // Here you would typically save the user to the database   
};

const verifyEmailController = async (req, res) => {
    const { token } = req.params;
    console.log(token)
    jwt.verify(token,  process.env.JWT_SECRET, async (err,decoded)=>{
        if(err){
            return res.json({
                success: false,
                message: "Invalid token"
            });
        }
        res.json({
            success: true,
            message: "Email verified successfully",
        });

        let userId = decoded.id;
        let existingUser = await User.findOne({userId : userId});

        if(!existingUser){
            return res.json({
                success: false,
                message: "User not found"
            });
        }
        existingUser.isverified = true;
        await existingUser.save();

        res.json({
            success: true,
            message: "Email verified successfully"
        })
    })
};

const logInController = async (req, res) => {
    const { email, password } = req.body;

      let existingUser = await User.findOne({ email: email });
        if(!existingUser){
            return res.json({
                success: false,
                message: "User not found"
            });
        }
       if(existingUser.password !== password){
            return res.json({
                success: false,
                message: "Invalid password"
            });
        }

        let passwordMatch = bcrypt.compareSync(password, 10);

        if(!passwordMatch){
            return res.json({
                success: false,
                message: "Invalid password"
            });
        }

        
        res.json({
            success: true,
            message: "Login successful",
            user: existingUser
        });

        let token = jwt.sign({
            id: existingUser._id,
        }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({
            success: true,
            message: "Login successful",
            token: token
        })
}

const ForgotPasswordController = async (req, res) => {
    const {email } = req.body;

     let existingUser = await User.findOne({ email: email });

        if(!email){
            return res.json({
                success: false,
                message: "Please provide an email"
            });
        }
        if(!existingUser){
            return res.json({
                success: false,
                message: "User not found"
            });
        }
        

        let token = jwt.sign({
            id: existingUser._id,
        }, process.env.JWT_SECRET, { expiresIn: '15m' });



        await ForgotPasswordEmail(existingUser.email, token);

        res.json({
            success: true,
            message: "Password reset email sent successfully",
        } )

}

const resetPasswordController = async (req, res) => {
    const { token } = req.params;
    const { newPassword, confirmNewPassword } = req.body;

    if(!newPassword || !confirmNewPassword){
        return res.json({
            success: false,
            message: "Please provide new password and confirm new password"
        });
    }

    if(newPassword !== confirmNewPassword){
        return res.json({
            success: false,
            message: "Passwords do not match"
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
        if (err) {
            return res.json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        const { id } = decoded;

        const existingUser = await User.findOne({ _id: id });

        if (!existingUser) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        existingUser.password = hashedPassword;
        await existingUser.save();

        res.json({
            success: true,
            message: "Password reset successfully"
        });
    });
}




module.exports = {registationController, verifyEmailController, logInController ,ForgotPasswordController,resetPasswordController};