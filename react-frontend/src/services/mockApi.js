const STORAGE_KEY = 'ai_ecommerce_mock_db_v1';

const initialState = {
  users: [
    { id: 1, username: 'seller1', password: 'pass123', role: 'seller' },
    { id: 2, username: 'buyer1', password: 'pass123', role: 'buyer' },
    { id: 3, username: 'delivery1', password: 'pass123', role: 'delivery' }
  ],
  products: [
    { id: 1, name: 'Running Shoes', category: 'Shoes', price: 1500, quantity: 10, description: 'Comfortable running shoes', seller_id: 1 },
    { id: 2, name: 'Laptop', category: 'Electronics', price: 45000, quantity: 5, description: 'High performance laptop', seller_id: 1 },
    { id: 3, name: 'T-Shirt', category: 'Clothing', price: 500, quantity: 20, description: 'Cotton t-shirt', seller_id: 1 }
  ],
  orders: [],
  nextProductId: 4,
  nextOrderId: 1
};

function readDb() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
    return structuredClone(initialState);
  }
  return JSON.parse(raw);
}

function writeDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function ok(data) {
  return Promise.resolve({ data });
}

const api = {
  async get(url) {
    const db = readDb();

    if (url === '/api/products') {
      return ok({ products: db.products.filter((p) => p.quantity > 0) });
    }

    if (url === '/api/orders/pending') {
      return ok({ orders: db.orders.filter((o) => o.status !== 'Delivered') });
    }

    if (url.startsWith('/api/products/seller/')) {
      const sellerId = parseInt(url.split('/').pop(), 10);
      return ok({ products: db.products.filter((p) => p.seller_id === sellerId) });
    }

    if (url.startsWith('/api/orders/buyer/')) {
      const buyerId = parseInt(url.split('/').pop(), 10);
      return ok({ orders: db.orders.filter((o) => o.buyer_id === buyerId) });
    }

    throw new Error(`Unsupported GET endpoint: ${url}`);
  },

  async post(url, body) {
    const db = readDb();

    if (url === '/api/login') {
      const user = db.users.find((u) => u.username === body.username && u.password === body.password);
      if (!user) return ok({ success: false, message: 'Invalid credentials' });
      return ok({ success: true, user: { id: user.id, username: user.username, role: user.role } });
    }

    if (url === '/api/ai/generate-description') {
      const description = `Premium ${body.name} in ${body.category} category. Great quality product at Rs${body.price}. Perfect for daily use. Highly recommended! Features include durability, style, and excellent value for money.`;
      return ok({ success: true, description });
    }

    if (url === '/api/ai/search') {
      const query = (body.query || '').toLowerCase();
      const products = db.products.filter((p) => {
        const matchName = p.name.toLowerCase().includes(query);
        const matchCategory = p.category.toLowerCase().includes(query);
        if (query.includes('under') || query.includes('cheap')) {
          const priceMatch = query.match(/\d+/);
          if (priceMatch) return p.price < parseInt(priceMatch[0], 10);
        }
        return matchName || matchCategory;
      });
      return ok({ success: true, products });
    }

    if (url === '/api/products') {
      const newProduct = {
        id: db.nextProductId++,
        name: body.name,
        category: body.category,
        price: parseFloat(body.price),
        quantity: parseInt(body.quantity, 10),
        description: body.description,
        seller_id: body.seller_id
      };
      db.products.push(newProduct);
      writeDb(db);
      return ok({ success: true, productId: newProduct.id, product: newProduct });
    }

    if (url === '/api/orders') {
      const product = db.products.find((p) => p.id === body.product_id);
      if (!product) return ok({ success: false, message: 'Product not found' });
      if (product.quantity <= 0) return ok({ success: false, message: 'Product out of stock' });

      product.quantity -= 1;
      const newOrder = {
        id: db.nextOrderId++,
        product_id: body.product_id,
        product_name: product.name,
        price: product.price,
        category: product.category,
        buyer_id: body.buyer_id,
        delivery_id: null,
        status: 'Payment Successful',
        created_at: new Date().toISOString()
      };

      db.orders.push(newOrder);
      writeDb(db);
      return ok({ success: true, orderId: newOrder.id, order: newOrder });
    }

    throw new Error(`Unsupported POST endpoint: ${url}`);
  },

  async put(url, body) {
    const db = readDb();

    if (url.startsWith('/api/products/')) {
      const productId = parseInt(url.split('/').pop(), 10);
      const product = db.products.find((p) => p.id === productId);
      if (!product) return ok({ success: false, message: 'Product not found' });

      product.name = body.name;
      product.category = body.category;
      product.price = parseFloat(body.price);
      product.quantity = parseInt(body.quantity, 10);
      product.description = body.description;
      writeDb(db);
      return ok({ success: true, product });
    }

    if (url.startsWith('/api/orders/')) {
      const orderId = parseInt(url.split('/').pop(), 10);
      const order = db.orders.find((o) => o.id === orderId);
      if (!order) return ok({ success: false, message: 'Order not found' });

      order.status = body.status;
      if (body.delivery_id) order.delivery_id = body.delivery_id;
      writeDb(db);
      return ok({ success: true, order });
    }

    throw new Error(`Unsupported PUT endpoint: ${url}`);
  },

  async delete(url) {
    const db = readDb();
    if (url.startsWith('/api/products/')) {
      const productId = parseInt(url.split('/').pop(), 10);
      const index = db.products.findIndex((p) => p.id === productId);
      if (index === -1) return ok({ success: false, message: 'Product not found' });
      db.products.splice(index, 1);
      writeDb(db);
      return ok({ success: true, message: 'Product deleted' });
    }

    throw new Error(`Unsupported DELETE endpoint: ${url}`);
  }
};

export default api;
