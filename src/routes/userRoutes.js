import { Router } from "express";
import userRegister from "../controllers/userRegister.js";
import userLogin from "../controllers/userLogin.js";
import userLogout from "../controllers/userLogout.js";
import { verifyJWT } from "../middlewares/authMiddleware.js";

const router = Router();

router.route("/register").post(userRegister);
router.route("/login").post(userLogin);

router.route("/logout").post(verifyJWT, userLogout);

export default router;
