const secureMiddleware = (req, res,) => {
    const token = req.headers.authorization

    if (!token) {
        return res.json({
            success: false,
            message: "invalid token"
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

        next();
    });

       
}