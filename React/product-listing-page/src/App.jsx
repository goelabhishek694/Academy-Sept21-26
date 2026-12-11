import './App.css'
import ProductList from './components/ProductList';
import Section from './components/Section';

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
    <>
      <h1>Our Products</h1>
      <input 
      type="search"
      placeholder='Search Products...'
      style={{
        padding:"10px",
        fontSize: "16px",
        width: "40vw",
        marginBottom: "20px"
      }}
      />
      <Section title="Featured Items">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          <ProductList products={products} />
        </div>
      </Section>
      <Section title="About Us">
        <p>We sell the best tech accessories at affordable prices.</p>
      </Section>
    </>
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


//respond when input chnages  -> event lsitener
//latest text should be remebered -> state
// re-render the products