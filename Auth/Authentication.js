import { generateToken } from "../helpers/generateToken.js";
import { User } from "../Models/User.js";
import logger from "../src/logger";

const Login = async (req, res) => {
  const { email, password } = req.body;
  logger.info({ email }, "Login attempt");

  if (!email || !password) {
    logger.warn({ email }, "Email or password missing");
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const isUserExists = await User.findOne({ where: { email } });
    if (!isUserExists) {
      logger.warn({ email }, "User not found");
      return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await comparePassword(
      password,
      isUserExists.password,
    );
    if (!isPasswordValid) {
      logger.warn({ email }, "Invalid password");
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = generateToken(isUserExists);
    logger.info({ email }, "Login successful");
    res.status(200).json({ data: isUserExists, token });
  } catch (err) {
    logger.error({ err }, "Error occurred while logging in");
    return res.status(500).json({ message: "Internal server error" });
  }
};
