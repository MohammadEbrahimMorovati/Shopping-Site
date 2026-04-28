// backend/seed/index.js
import "dotenv/config";
import { connectDB } from "../config/db.js";
import { Product } from "../models/Product.js";
import { seededProducts } from "./seedProducts.js";

const seedDatabase = async () => {
  try {
    // اتصال به دیتابیس
    await connectDB();
    console.log("📡 Connected to database");

    // پاک کردن تمام محصولات موجود
    const deletedResult = await Product.deleteMany({});
    console.log(`🗑️ Deleted ${deletedResult.deletedCount} existing products`);

    // اضافه کردن محصولات جدید
    const insertedProducts = await Product.insertMany(seededProducts);
    console.log(`✅ Successfully seeded ${insertedProducts.length} products`);

    // نمایش اطلاعات اولین محصول به عنوان نمونه
    if (insertedProducts.length > 0) {
      console.log("\n📦 Sample product:");
      console.log(`   - Title: ${insertedProducts[0].title}`);
      console.log(`   - Price: ${insertedProducts[0].price.toLocaleString()} تومان`);
      console.log(`   - Category: ${insertedProducts[0].category}`);
      console.log(`   - In Stock: ${insertedProducts[0].countInStock}`);
      console.log(`   - Image: ${insertedProducts[0].imageUrl.substring(0, 60)}...`);
    }

    // خروج موفق
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    
    // نمایش جزئیات بیشتر خطا
    if (error.name === "ValidationError") {
      console.error("Validation errors:", Object.keys(error.errors).join(", "));
    } else if (error.code === 11000) {
      console.error("Duplicate key error:", error.keyPattern);
    }
    
    // خروج با خطا
    process.exit(1);
  }
};

// اجرای تابع سید
seedDatabase();