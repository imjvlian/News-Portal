import express from "express";
import {
  deleteUser,
  getUsers,
  signout,
  toggleAdmin,
  updateUser,
} from "../controllers/user.controller.js";
import { verifyToken } from "../utils/verifyUser.js";

const router = express.Router();

router.put("/update/:userId", verifyToken, updateUser);
router.delete("/delete/:userId", verifyToken, deleteUser);
router.post("/signout", signout);
router.get("/getusers", verifyToken, getUsers);
router.put("/toggle-admin/:userId", verifyToken, toggleAdmin);

export default router;
