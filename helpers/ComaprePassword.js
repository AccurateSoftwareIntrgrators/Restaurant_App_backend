export const comparePassword = (password, hashedPassword) => {
    try{
        if (typeof password !== "string" || !password) {
            throw new Error("Password is required");
        }
        if (typeof hashedPassword !== "string" || !hashedPassword) {
            throw new Error("Hashed password is required");
        }
        return bcrypt.compare(password, hashedPassword);

    }catch (err) {
        logger.error({ err }, "Error comparing password");
        throw new Error("Error comparing password");
    }
}