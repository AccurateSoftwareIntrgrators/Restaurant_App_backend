import jwt from "jsonwebtoken";
import logger from "../src/logger.js";

export const generateToken = (user) => {
    try{
        return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    }catch (err) {
        logger.error({ err }, "Error generating token");
        throw new Error("Error generating token");
    }
}

export const verifyToken = (token) => {}