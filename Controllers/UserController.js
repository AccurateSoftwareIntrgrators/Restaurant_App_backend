import { User } from "../Models/User.js";
import logger from "../src/logger.js";
import { hashPassword } from "../helpers/hashPassword.js";


const getAllUsers = async (req, res) => {
    try{

        const records = await User.findAll({
            where: { isDele: false },
            order: [["id", "ASC"]],
        });
        logger.info({ count: records.length }, "Fetched all users");
        
        res.status(200).json(records);

    }catch (err) {
    logger.error({ err }, "Error fetching users");
    res.status(500).json({ message: "Internal Server Error" });
  }
}



const getSingleUser = async (req, res) => {
    try{
        const { id } = req.params;
        logger.info({ id }, "Fetching user by ID");

        const record = await User.findOne({ where: { id, isDele: false } });
        if (!record) {
            logger.warn({ id }, "User not found");
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(record);
    }catch (err) {
    logger.error({ err }, "Error fetching user by ID");
    res.status(500).json({ message: "Internal Server Error" });
  }
}


const createUser = async (req, res) => {
    const { name, password, userTypeId, locationId } = req.body;
    logger.info({ name, userTypeId , locationId }, "Creating new user");

    if (!password) {
        return res.status(400).json({ message: 'Password is required' });
    }

    try{

        const isUserExists = await User.findOne({ where: { name } });
        if (isUserExists) {
            logger.warn({ name }, "Duplicate user name");
            return res.status(409).json({ message: "User name already exists" });
        }


        const isUserTypeExists = await UserType.findOne({ where: { id: userTypeId } });
        if (!isUserTypeExists) {
            logger.warn({ userTypeId }, "User type not found");
            return res.status(404).json({ message: "User type not found" });
        }

        const isLocationExists = await Location.findOne({ where: { id: locationId } });
        if (!isLocationExists) {
            logger.warn({ locationId }, "Location not found");
            return res.status(404).json({ message: "Location not found" });
        }

    const hashedPassword = await hashPassword(password);

        const created = await User.create({ name, password: hashedPassword, userTypeId, locationId });
        logger.info({ id: created.id }, "User created successfully");
        res.status(201).json(created);


    }catch (err) {
    logger.error({ err }, "Error creating user");
    res.status(500).json({ message: "Internal Server Error" });
  }
}


const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, userTypeId, locationId } = req.body;
    logger.info({ id, name, userTypeId , locationId }, "Updating user");
    try{
        const record = await User.findOne({ where: { id, isDele: false } });
        if (!record) {
            logger.warn({ id }, "User not found");
            return res.status(404).json({ message: "User not found" });
        }

        if (userTypeId) {
            const isUserTypeExists = await UserType.findOne({ where: { id: userTypeId } });
            if (!isUserTypeExists) {
                logger.warn({ userTypeId }, "User type not found");
                return res.status(404).json({ message: "User type not found" });
            }
        }

        if (locationId) {
            const isLocationExists = await Location.findOne({ where: { id: locationId } });
            if (!isLocationExists) {
                logger.warn({ locationId }, "Location not found");
                return res.status(404).json({ message: "Location not found" });
            }
        }

        await record.update(removeUndefined({ name, userTypeId, locationId }));
        logger.info({ id }, "User updated successfully");
        res.status(200).json(record);
    }catch (err) {
    logger.error({ err }, "Error updating user");
    res.status(500).json({ message: "Internal Server Error" });
  }
}

const deleteUser = async (req, res) => {
    const { id } = req.params;
    logger.info({ id }, "Deleting user");
    try{
        const record = await User.findOne({ where: { id, isDele: false } });
        if (!record) {
            logger.warn({ id }, "User not found");
            return res.status(404).json({ message: "User not found" });
        }

        await record.update({ isDele: true });
        logger.info({ id }, "User deleted successfully");
        res.status(200).json({ message: "User deleted successfully" });
    }catch (err) {
    logger.error({ err }, "Error deleting user");
    res.status(500).json({ message: "Internal Server Error" });
  }
}


export {
    getAllUsers,
    getSingleUser,
    createUser,
    updateUser,
    deleteUser
}