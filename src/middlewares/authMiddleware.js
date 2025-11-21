import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const verifyJWT = async (req, res, next) => {
    try {
        // 1. Get the token from cookies OR header
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

        if (!token) {
            return res.status(401).json({ message: "Unauthorized request" });
        }

        // 2. Verify the token
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || "access_secret");

        // 3. Find the user
        const user = await User.findById(decodedToken?.id).select("-password -refreshtoken");

        if (!user) {
            return res.status(401).json({ message: "Invalid Access Token" });
        }

        // 4. Attach user to request object
        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({ message: error?.message || "Invalid Access Token" });
    }
};
