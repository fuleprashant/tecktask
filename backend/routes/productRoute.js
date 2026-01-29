import Router from "express";
import {
  addProduct,
  deleteProduct,
  getAllProducts,
} from "../controllers/productController.js";

const productRouter = Router();

productRouter.post("/allproduct", getAllProducts);
productRouter.post("/add", addProduct);
productRouter.delete("/delete/:id", deleteProduct);

export default productRouter;
