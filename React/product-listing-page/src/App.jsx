import './App.css'
import ProductCard from './components/ProductCard'

function App() {
  const product1 = {
        name : "Wireless Mouse",
        image : "https://static1.industrybuying.com/products/it-electronics/computer-accessories/mouse/ITE.MOU.15610287_1667959806007.webp",
        // category = "Electronics"
        price : 599
  }

  const product2 = {
        name : "Wireless Keyboard",
        image : "https://m.media-amazon.com/images/I/418H+QlCuLL._SL1000_.jpg",
        category = "Electronics",
        price : 599
  }
  return (
    <div>
      <h1>Our Products</h1>
      <ProductCard product = {product1}></ProductCard>
      <ProductCard product = {product2}></ProductCard>
    </div>
  )
}

export default App
