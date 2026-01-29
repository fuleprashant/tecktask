import Router from "express";
import { getAllCategory } from "../controllers/categoryController.js";

const categoryRouter = Router();

categoryRouter.get("/category", getAllCategory);

export default categoryRouter;
