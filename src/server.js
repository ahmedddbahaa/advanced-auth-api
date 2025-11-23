import dotenv from "dotenv";
dotenv.config(); // لازم يكون أول حاجة عشان يقرأ .env

console.log("MONGO_URI:", process.env.MONGO_URI);

import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 3000;

(async () => {
  await connectDB(); // يتأكد إن DB اتوصلت قبل ما يبدأ السيرفر
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
})();
