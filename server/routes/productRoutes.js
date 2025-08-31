import express from "express";
import {
  uploadProduct,
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProductStatus,
  upload,
  getProductBySlug,   // 👈 add this

} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", upload, uploadProduct);
router.get("/", getAllProducts);
router.get("/slug/:slug", getProductBySlug);

router.get("/:id", getProductById);
router.delete("/:id", protect, deleteProduct);
router.put("/:id/status", updateProductStatus); // Added


export default router;
