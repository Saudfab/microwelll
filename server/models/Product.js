import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  type: { type: String, required: true },
  application: { type: String, required: true },
  image: { type: String, required: true },
  image2: { type: String },
  status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  materials: {
    sealRingFaces: String,
    seatFaces: String,
    elastomer: String,
    moc: String,
    bellowMoc: String,
    endFittingMoc: String,
  },
  operatingLimits: {
    shaftDia: String,
    pressure: String,
    temperature: String,
    speed: String,
    tsPressureLimit20: String,
    tsPressureLimit40: String,
  },
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
export default Product;