const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const products = [
  { name: 'Royal Kanchipuram Pure Silk Saree', description: 'Exquisite handwoven Kanchipuram silk saree with traditional mango motif border and rich pallu.', price: 12999, original_price: 18999, category_id: 1, fabric: 'Pure Silk', color: 'Maroon', border_type: 'Mango Motif', blouse_color: 'Gold', length: '6.3 meters', weight: '800g', stock: 15, is_featured: true, is_best_seller: true, is_new_arrival: false },
  { name: 'Bridal Kanchipuram Gold Zari Saree', description: 'Magnificent bridal saree with heavy gold zari work, perfect for wedding ceremonies.', price: 24999, original_price: 35999, category_id: 2, fabric: 'Pure Silk', color: 'Red', border_type: 'Gold Zari', blouse_color: 'Red', length: '6.3 meters', weight: '950g', stock: 8, is_featured: true, is_best_seller: true, is_new_arrival: false },
  { name: 'Soft Silk Pastel Elegance Saree', description: 'Lightweight soft silk saree in beautiful pastel shade, perfect for daily wear and small occasions.', price: 4999, original_price: 7999, category_id: 3, fabric: 'Soft Silk', color: 'Lavender', border_type: 'Temple', blouse_color: 'Lavender', length: '6.3 meters', weight: '450g', stock: 25, is_featured: false, is_best_seller: true, is_new_arrival: true },
  { name: 'Temple Border Kanchipuram Silk', description: 'Classic temple border design with intricate peacock motifs, a timeless piece of art.', price: 15999, original_price: 22999, category_id: 4, fabric: 'Pure Silk', color: 'Green', border_type: 'Temple Border', blouse_color: 'Green', length: '6.3 meters', weight: '850g', stock: 12, is_featured: true, is_best_seller: false, is_new_arrival: false },
  { name: 'Party Wear Designer Silk Saree', description: 'Contemporary designer silk saree with modern patterns, perfect for parties and celebrations.', price: 8999, original_price: 12999, category_id: 5, fabric: 'Art Silk', color: 'Navy Blue', border_type: 'Contrast', blouse_color: 'Silver', length: '6.3 meters', weight: '600g', stock: 20, is_featured: false, is_best_seller: false, is_new_arrival: true },
  { name: 'Festival Special Pure Silk Saree', description: 'Limited edition festival collection saree with vibrant colors and traditional motifs.', price: 11999, original_price: 16999, category_id: 6, fabric: 'Pure Silk', color: 'Orange', border_type: 'Peacock', blouse_color: 'Orange', length: '6.3 meters', weight: '750g', stock: 10, is_featured: true, is_best_seller: false, is_new_arrival: true },
  { name: 'Bridal Temple Border Saree', description: 'Stunning bridal saree with elaborate temple border and intricate handwoven patterns.', price: 29999, original_price: 42999, category_id: 2, fabric: 'Pure Silk', color: 'Deep Red', border_type: 'Grand Temple', blouse_color: 'Deep Red', length: '6.3 meters', weight: '1100g', stock: 5, is_featured: true, is_best_seller: true, is_new_arrival: false },
  { name: 'Soft Silk Daily Wear Saree', description: 'Comfortable and elegant soft silk saree for everyday luxury, easy to maintain.', price: 3499, original_price: 5999, category_id: 3, fabric: 'Soft Silk', color: 'Teal', border_type: 'Simple', blouse_color: 'Teal', length: '6.3 meters', weight: '400g', stock: 30, is_featured: false, is_best_seller: true, is_new_arrival: false },
]

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  for (const p of products) {
    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const sku = `DT${Date.now()}${Math.random().toString(36).substr(2, 4)}`;
    await connection.query(
      `INSERT INTO products (name, slug, description, price, original_price, category_id, fabric, color, border_type, blouse_color, length, weight, stock, sku, is_featured, is_best_seller, is_new_arrival, rating, review_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [p.name, slug, p.description, p.price, p.original_price, p.category_id, p.fabric, p.color, p.border_type, p.blouse_color, p.length, p.weight, p.stock, sku, p.is_featured, p.is_best_seller, p.is_new_arrival, 4.5 + Math.random() * 0.5, Math.floor(Math.random() * 50)]
    );
  }

  console.log('Seed data inserted!');
  await connection.end();
}

seed().catch(err => { console.error('Seed failed:', err); process.exit(1); });
