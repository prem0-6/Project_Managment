import User from "../models/User.js";

const userLogout = async (req, res) => {
    try {
        // 1. Clear the Refresh Token from the Database 

        if (req.user) {
            await User.findByIdAndUpdate(req.user._id, {
                $unset: { refreshtoken: 1 } // Remove the full field from the database 1 means true flag
            });
        }

        // 2. Clear Cookies
        const options = {
            httpOnly: true,
            secure: true, 
            sameSite: "strict"
        };

        return res
            .status(200)
            .clearCookie("accessToken", options) // it tells the browser to clear the cookie
            .clearCookie("refreshToken", options)
            .json({ message: "User Logged Out Successfully" });

    } catch (error) {
        console.log("Error in UserLogout", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export default userLogout;
