export const categories = [
  { id: 1, name: 'Women', count: 320 },
  { id: 2, name: 'Men', count: 290 },
  { id: 3, name: 'Kids', count: 180 },
  { id: 4, name: 'Beauty', count: 150 },
  { id: 5, name: 'Home', count: 110 },
]

export const products = [
  {
    id: 1,
    name: 'Velvet Sunrise Dress',
    brand: 'Aria',
    price: 1899,
    mrp: 2599,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    name: 'Midnight Street Jacket',
    brand: 'Northline',
    price: 3299,
    mrp: 4499,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    name: 'Aura Knit Set',
    brand: 'Lunae',
    price: 2499,
    mrp: 3199,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    name: 'Tempo Running Shoes',
    brand: 'Stride',
    price: 2199,
    mrp: 2899,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1528701800489-20be3c52a6e1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 5,
    name: 'Sage Travel Duffel',
    brand: 'Nomad',
    price: 2799,
    mrp: 3699,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    name: 'Bloom Skincare Kit',
    brand: 'Seren',
    price: 1599,
    mrp: 2199,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
  },
]

export const orders = [
  { id: 'MN-8841', date: '2026-02-12', total: 4898, status: 'Out for Delivery' },
  { id: 'MN-8829', date: '2026-02-09', total: 2199, status: 'Delivered' },
]

export const sellerOrders = [
  { id: 'ITM-447', product: 'Velvet Sunrise Dress', qty: 2, status: 'Packed' },
  { id: 'ITM-448', product: 'Tempo Running Shoes', qty: 1, status: 'Ready for Pickup' },
]

export const deliveryJobs = [
  { id: 'DL-2201', address: 'Banjara Hills, Hyderabad', status: 'Picked up' },
  { id: 'DL-2204', address: 'Kondapur, Hyderabad', status: 'Out for delivery' },
]
