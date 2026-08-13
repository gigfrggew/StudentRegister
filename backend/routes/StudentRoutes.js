import {Router} from "express"
import StudentController from "../controllers/StudentController.js";

const router=Router();

router.get("/",StudentController)

export default router;