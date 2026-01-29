import { pool } from "../database/db.js";

export const getAllCategory = async (req, res) => {
  try {
    const [allCategory] = await pool.query("SELECT * FROM categories");

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      data: allCategory,
    });
  } catch (error) {
    console.error("Get categories error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
    });
  }
};
