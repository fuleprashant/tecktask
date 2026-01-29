import { pool } from "../database/db.js";

export const getAllProducts = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 10 } = req.body;

    const offset = (page - 1) * limit;

    // 2️⃣ Total products count with search filter
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM products WHERE name LIKE ?`,
      [`%${search}%`],
    );

    // 3️⃣ Fetch products with pagination + search
    const [products] = await pool.query(
      `SELECT * FROM products
   WHERE name LIKE ?
   LIMIT ? OFFSET ?`,
      [`%${search}%`, limit, offset],
    );

    // 4️⃣ Send response
    res.status(200).json({
      message: "Products fetched successfully",
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// export const getAllProducts = async (req, res) => {
//   try {
//     const { search = "", page = 1, limit = 10, categories = [] } = req.body;

//     const offset = (page - 1) * limit;

//     let sql = `
//       SELECT p.*
//       FROM products p
//     `;

//     let values = [];

//     // Join only if categories are selected
//     if (categories.length > 0) {
//       sql += `
//         JOIN product_categories pc ON p.id = pc.product_id
//       `;
//     }

//     sql += `
//       WHERE p.name LIKE ?
//     `;
//     values.push(`%${search}%`);

//     // Apply category filter only if categories exist
//     if (categories.length > 0) {
//       sql += `
//         AND pc.category_id IN (${categories.map(() => "?").join(",")})
//         GROUP BY p.id
//         HAVING COUNT(DISTINCT pc.category_id) = ?
//       `;
//       values.push(...categories, categories.length);
//     }

//     sql += `
//       ORDER BY p.created_at DESC
//       LIMIT ? OFFSET ?
//     `;
//     values.push(limit, offset);

//     const [products] = await pool.query(sql, values);

//     res.json({
//       page,
//       limit,
//       products,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const addProduct = async (req, res) => {
  try {
    const { name, description, quantity, categories } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Name is Required",
      });
    }

    if (!Array.isArray(categories) || categories.length === 0) {
      return res.status(400).json({
        message: "Select At Least one Categories",
      });
    }

    const [existingProduct] = await pool.query(
      `SELECT id FROM products WHERE name = ?`,
      [name],
    );

    if (existingProduct.length > 0) {
      return res.status(400).json({
        message: `Product with name ${name} already exists`,
      });
    }

    // console.log("Added Products");

    const [producutResult] = await pool.execute(
      `INSERT INTO products (name , description , quantity) values(?,?,?)`,
      [name, description || "", quantity || 0],
    );

    const productId = producutResult.insertId;

    const values = categories.map((categoryId) => [productId, categoryId]);

    await pool.query(
      `INSERT INTO product_categories (product_id, category_id)
       VALUES ?`,
      [values],
    );

    const [categoryRows] = await pool.query(
      `SELECT id, name
       FROM categories
       WHERE id IN (?)`,
      [categories],
    );

    res.status(201).json({
      message: "Product added successfully",
      product: {
        id: productId,
        name,
        description: description || "",
        quantity: quantity || 0,
        categories: categoryRows,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    // 2️⃣ Check if product exists
    const [productRows] = await pool.query(
      `SELECT * FROM products WHERE id = ?`,
      [id],
    );

    if (productRows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 3️⃣ Delete from pivot table first
    await pool.query(`DELETE FROM product_categories WHERE product_id = ?`, [
      id,
    ]);

    // 4️⃣ Delete from products table
    await pool.query(`DELETE FROM products WHERE id = ?`, [id]);

    // ✅ Send success response
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
