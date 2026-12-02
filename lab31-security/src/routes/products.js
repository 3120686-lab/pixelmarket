import { Router } from "express";
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productsController.js";
import { validateProductId } from "../middleware/validateProduct.js";

const router = Router();
router.route("/").get(listProducts).post(createProduct);
router
  .route("/:id")
  .all(validateProductId)
  .get(getProduct)
  .put(updateProduct)
  .delete(deleteProduct);
export default router;
