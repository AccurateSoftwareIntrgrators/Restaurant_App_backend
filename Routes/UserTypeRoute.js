import express from "express";
import {
  getAllUserTypes,
  getUserTypeById,
  createUserType,
  updateUserType,
  deleteUserType,
} from "../Controllers/UserTypeController.js";


const UserTypeRoute = express.Router();

UserTypeRoute.route("/").get(getAllUserTypes).post(createUserType);

UserTypeRoute.route("/:id")
  .get(getUserTypeById)
  .patch(updateUserType)
  .delete(deleteUserType);

export default UserTypeRoute;