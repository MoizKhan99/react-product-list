import ProductList from './Components/products';
import './App.css'

function App() {

  const products = [
    {
      id: 1,
      name: "Wireless Earbuds",
      price: 1999,
      quantity: 50,
      category: "Electronics",
      description: "Noise-cancelling wireless earbuds with long battery life and touch controls.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 2,
      name: "Smartwatch Pro",
      price: 4999,
      quantity: 30,
      category: "Wearables",
      description: "Fitness tracking smartwatch with heart rate monitor, GPS, and customizable watch faces.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 3,
      name: "Gaming Laptop",
      price: 89999,
      quantity: 15,
      category: "Computers",
      description: "High-performance gaming laptop with RTX GPU, 16GB RAM, and 1TB SSD.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 4,
      name: "Leather Wallet",
      price: 1299,
      quantity: 100,
      category: "Accessories",
      description: "Genuine leather slim wallet with multiple card slots and coin pocket.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      price: 2499,
      quantity: 60,
      category: "Audio",
      description: "Portable waterproof Bluetooth speaker with deep bass and 12-hour playback.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 6,
      name: "Yoga Mat",
      price: 899,
      quantity: 200,
      category: "Fitness",
      description: "Eco-friendly non-slip yoga mat with cushioning for joint support.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 7,
      name: "Organic Skincare Set",
      price: 3599,
      quantity: 80,
      category: "Beauty",
      description: "Daily skincare set with cleanser, toner, moisturizer made from natural ingredients.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 8,
      name: "Wireless Charger",
      price: 1499,
      quantity: 120,
      category: "Accessories",
      description: "Fast wireless charging pad compatible with all Qi-enabled phones.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 9,
      name: "Kids’ Backpack",
      price: 2199,
      quantity: 90,
      category: "Bags",
      description: "Durable and colorful backpack with multiple compartments for school kids.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    },
    {
      id: 10,
      name: "Stainless Steel Water Bottle",
      price: 799,
      quantity: 150,
      category: "Home & Kitchen",
      description: "Insulated water bottle keeps drinks cold for 24h or hot for 12h.",
      image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
    }
  ];

  return (
    <div className="app">
      <h1 className="title">Products List</h1>
      <div className="cards-container">
        {products.map((val) => <ProductList key={val.id} product={val} />)}
      </div>
    </div>
  )
}

export default App
