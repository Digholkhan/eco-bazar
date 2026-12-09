const { verifyEmail } = require("../utilis/emailSender");
const { ForgotPasswordEmail } = require("../utilis/emailSender");

const registationController = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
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

    let existingUser = await new User({
        name: name,
        email: email,
        password: password,
        confirmPassword: confirmPassword
    });

    await existingUser.save();

    res.json({
        success: true,
        message: "Registration successful"
    });

    let token = jwt.Sign({
        id: user._id,
        email: user.email,
        role: user.role
    }, process.env.JWT_SECRET, { expiresIn: '1d' })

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
    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
        if (err) {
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
        let existingUser = await User.findOne({ userId: userId });
        if (!existingUser) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }
        existingUser.isVerified = true;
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
    if (!existingUser) {
        return res.json({
            success: false,
            message: "User not found"
        });
    }
    if (existingUser.password !== password) {
        return res.json({
            success: false,
            message: "Invalid password"
        });
    }

    let passwordMatch = bcrypt.compareSync(password, 10);

    if (!passwordMatch) {
        return res.json({
            success: false,
            message: "Invalid password"
        });
    }

    let token = jwt.Sign({
        id: existingUser._id,
        email: existingUser.email,
        role: existingUser.role
    }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.json({
        success: true,
        message: "Login successful",
        user: existingUser
    });

   

    res.json({
        success: true,
        message: "Login successful",
        acccestoken: token
    })
}

const ForgotPasswordController = async (req, res) => {
    const { email } = req.body;

    let existingUser = await User.findOne({ email: email });

    if (!email) {
        return res.json({
            success: false,
            message: "Please provide an email"
        });
    }
    if (!existingUser) {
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
    })

}

const resetPasswordController = async (req, res) => {
    const { token } = req.params;
    const { newPassword, confirmNewPassword } = req.body;

    if (!newPassword || !confirmNewPassword) {
        return res.json({
            success: false,
            message: "Please provide new password and confirm new password"
        });
    }

    if (newPassword !== confirmNewPassword) {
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


const reverificationController = async (req, res) => {
    const { email } = req.body;
    let existingUser = await User.findOne({ email: email });

    if (!existingUser) {
        return res.json({
            success: false,
            message: "invalid user"
        });
    }

    let token = jwt.sign({
        id: existingUser._id,
        email: existingUser.email,
        role: existingUser.role
    }, process.env.JWT_SECRET, { expiresIn: '1d' })

    verifyEmail(email, token);

    res.json({
        success: true,
        message: "Verification email sent successfully"
    });
}



module.exports = { registationController, verifyEmailController, logInController, ForgotPasswordController, resetPasswordController, reverificationController };