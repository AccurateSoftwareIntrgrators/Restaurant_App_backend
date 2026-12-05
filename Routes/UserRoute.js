import express from "express";
import {
  getAllUsers,
  getSingleUser,
  createUser,
  updateUser,
  deleteUser,
} from "../Controllers/UserController.js";


const UserRoute = express.Router();

UserRoute.route("/").get(getAllUsers).post(createUser);

UserRoute.route("/:id")
  .get(getSingleUser)
  .patch(updateUser)
  .delete(deleteUser);

export default UserRoute;