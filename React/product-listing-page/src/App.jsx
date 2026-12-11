import './App.css'
import ProductCard from './components/ProductCard'

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Mouse",
      price: 599,
      category: "Electronics",
      image: "https://m.media-amazon.com/images/I/21f1f7tpNpL._SY300_SX300_QL70_FMwebp_.jpg",
    },
    {
      id: 2,
      name: "Bluetooth Keyboard",
      price: 1299,
      category: "Electronics",
      image: "https://m.media-amazon.com/images/I/31smQlkEzyL._SX300_SY300_QL70_FMwebp_.jpg",
    },
    {
      id: 3,
      name: "USB-C Hub",
      price: 899,
      category: "Accessories",
      image: "https://m.media-amazon.com/images/I/615HRY2dnML._SL1500_.jpg",
    },
    {
      id: 4,
      name: "Laptop Stand",
      price: 1499,
      category: "Accessories",
      image: "https://m.media-amazon.com/images/I/51tmSHBx7PL._SY300_SX300_QL70_FMwebp_.jpg",
    },
  ];
  return (
    <div>
      <h1>Our Products</h1>
      <div style={{display:"flex", flexWrap:"wrap", gap:"16px"}}>
        {products.map(product => {
          return <ProductCard key={product.id} product={product} />
        })}
        {/* [<ProductCard key={products[0].id} product={products[0]} />, <ProductCard key={products[1].id} product={products[1]} />, <ProductCard key={products[2].id} product={products[2]} />, <ProductCard key={products[3].id} product={products[3]} />] */}
      </div>
      {/* <div>
        {["hello", "world"].map(str => <h1>{str}</h1>)}
        {[<h1>hello</h1>, <h1>world</h1>]}
      </div> */}
    </div>
  )
}

// props = {
//   name: "scaler",
//   product: {
//         name : "Wireless Mouse",
//         image : "https://static1.industrybuying.com/products/it-electronics/computer-accessories/mouse/ITE.MOU.15610287_1667959806007.webp",
//         category : "Electronics",
//         price : 599
//   }
// }

export default App
