import { DataTypes } from "sequelize";
import sequelize from "../Config/database.js";

const User = sequelize.define("User", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(50), allowNull: false, unique: true }, 
  userTypeId: { type: DataTypes.INTEGER, allowNull: false },
  locationId: { type: DataTypes.INTEGER, allowNull: false },
  isDele: { type: DataTypes.BOOLEAN, defaultValue: false },
});

export default User;