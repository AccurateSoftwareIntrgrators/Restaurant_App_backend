import { DataTypes } from "sequelize";
import sequelize from "../Config/database.js";

const UserType = sequelize.define("UserType", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true }, // Kilogram
  isDele: { type: DataTypes.BOOLEAN, defaultValue: false },
});

export default UserType;