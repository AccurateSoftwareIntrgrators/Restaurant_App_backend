import { UniqueConstraintError, ValidationError } from "sequelize";
import { UserType } from "../Models/index.js";
import logger from "../src/logger.js";

const removeUndefined = (obj) =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

//===== Controller functions for UserType =====

//===============================
// Get all user types
//===============================
const getAllUserTypes = async (req, res) => {
  try {
    const records = await UserType.findAll({
      where: { isDele: false },
      order: [["id", "ASC"]],
    });
    logger.info({ count: records.length }, "Fetched all user types");

    res.status(200).json(records);
  } catch (err) {
    logger.error({ err }, "Error fetching user types");
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//===============================
// Get single user type
//===============================
const getUserTypeById = async (req, res) => {
  const { id } = req.params;
  logger.info({ id }, "Fetching user type by ID");

  try {
    const record = await UserType.findOne({ where: { id, isDele: false } });
    if (!record) {
      logger.warn({ id }, "User type not found");
      return res.status(404).json({ message: "User type not found" });
    }

    res.status(200).json(record);
  } catch (err) {
    logger.error({ err }, "Error fetching user type by ID");
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//===============================
// Create user type
//===============================
const createUserType = async (req, res) => {
  const { name } = req.body;
  logger.info({ name }, "Creating new user type");

  try {
    const created = await UserType.create({ name });
    logger.info({ id: created.id }, "User type created successfully");
    res.status(201).json(created);
  } catch (err) {
    if (err instanceof UniqueConstraintError) {
      logger.warn({ err }, "Duplicate user type name");
      return res.status(409).json({ message: "User type name already exists" });
    }
    if (err instanceof ValidationError) {
      return res.status(400).json({ message: err.errors.map((e) => e.message).join(", ") });
    }
    logger.error({ err }, "Error creating user type");
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//===============================
// Update user type
//===============================
const updateUserType = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  logger.info({ id, name }, "Updating user type");

  try {
    const record = await UserType.findOne({ where: { id, isDele: false } });
    if (!record) {
      logger.warn({ id }, "User type not found");
      return res.status(404).json({ message: "User type not found" });
    }

    await record.update(removeUndefined({ name }));
    logger.info({ id }, "User type updated successfully");
    res.status(200).json(record);
  } catch (err) {
    if (err instanceof UniqueConstraintError) {
      logger.warn({ err }, "Duplicate user type name");
      return res.status(409).json({ message: "User type name already exists" });
    }
    if (err instanceof ValidationError) {
      return res.status(400).json({ message: err.errors.map((e) => e.message).join(", ") });
    }
    logger.error({ err }, "Error updating user type");
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//===============================
// Delete user type (soft delete)
//===============================
const deleteUserType = async (req, res) => {
  const { id } = req.params;
  logger.info({ id }, "Deleting user type");

  try {
    const record = await UserType.findOne({ where: { id, isDele: false } });
    if (!record) {
      logger.warn({ id }, "User type not found");
      return res.status(404).json({ message: "User type not found" });
    }

    const inUse = await InventoryItem.count({ where: { unitId: id, isDele: false } });
    if (inUse > 0) {
      logger.warn({ id, inUse }, "User type is still in use");
      return res.status(409).json({ message: `User type is used by ${inUse} inventory item(s)` });
    }

    await record.update({ isDele: true });
    logger.info({ id }, "User type deleted successfully");
    res.status(200).json({ message: "User type deleted successfully" });
  } catch (err) {
    logger.error({ err }, "Error deleting user type");
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export {
  getAllUserTypes,
  getUserTypeById,
  createUserType,
  updateUserType,
  deleteUserType,
};