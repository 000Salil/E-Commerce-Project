const db = require('./config/database');

const sampleProducts = [
  {
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system',
    price: 999.99,
    image_url: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400',
    category: 'Smartphones',
    stock: 50
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium Android phone with S Pen, 200MP camera, and Snapdragon 8 Gen 3',
    price: 1199.99,
    image_url: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
    category: 'Smartphones',
    stock: 35
  },
  {
    name: 'Google Pixel 8 Pro',
    description: 'Google flagship with Tensor G3 chip, AI features, and best-in-class camera',
    price: 899.99,
    image_url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
    category: 'Smartphones',
    stock: 40
  },
  {
    name: 'OnePlus 12',
    description: 'Fast charging, Hasselblad camera, and smooth OxygenOS experience',
    price: 799.99,
    image_url: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400',
    category: 'Smartphones',
    stock: 60
  },
  {
    name: 'Xiaomi 14 Pro',
    description: 'Leica camera partnership, powerful Snapdragon processor, premium build',
    price: 849.99,
    image_url: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400',
    category: 'Smartphones',
    stock: 45
  },
  {
    name: 'iPhone 14',
    description: 'Previous generation iPhone with A15 Bionic chip and great battery life',
    price: 699.99,
    image_url: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400',
    category: 'Smartphones',
    stock: 30
  },
  {
    name: 'Samsung Galaxy Z Flip 5',
    description: 'Compact foldable phone with flexible screen and stylish design',
    price: 999.99,
    image_url: 'https://images.unsplash.com/photo-1632661674596-618e45e56c53?w=400',
    category: 'Foldables',
    stock: 25
  },
  {
    name: 'Google Pixel 7a',
    description: 'Mid-range Pixel with excellent camera and clean Android experience',
    price: 499.99,
    image_url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
    category: 'Smartphones',
    stock: 55
  },
  {
    name: 'Nothing Phone (2)',
    description: 'Unique glyph interface, transparent design, and smooth performance',
    price: 599.99,
    image_url: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400',
    category: 'Smartphones',
    stock: 40
  },
  {
    name: 'Motorola Edge 40',
    description: 'Great value phone with premium features and clean software',
    price: 449.99,
    image_url: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400',
    category: 'Smartphones',
    stock: 65
  }
];

function addSampleProducts() {
  sampleProducts.forEach(product => {
    db.run(
      `INSERT INTO products (name, description, price, image_url, category, stock) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [product.name, product.description, product.price, product.image_url, product.category, product.stock],
      function(err) {
        if (err) {
          console.error('Error adding product:', err.message);
        } else {
          console.log(`Added product: ${product.name} (ID: ${this.lastID})`);
        }
      }
    );
  });
}

if (require.main === module) {
  addSampleProducts();
}

module.exports = { addSampleProducts, sampleProducts };