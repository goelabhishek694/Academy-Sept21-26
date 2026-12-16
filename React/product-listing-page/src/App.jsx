import { useEffect, useState } from 'react';
import './App.css'
import ProductList from './components/ProductList';
import Section from './components/Section';
import OrderForm from './components/OrderForm';
import CartSumary from './components/CartSumary';

function App() {

  const [searchTerm, setSearchTerm] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);

  function handleAddToCart(quantity, product) {
    //hw -> check for duplicate entries. if yes , update the existing product's quantity .
    const updatedCart = [...cartItems, { quantity, price: product.price, title: product.title }];
    console.log(updatedCart);

    setCartItems(updatedCart);
  }

  useEffect(() => {
    console.log("variation 1");
    console.log("i will be called only once, when component is mounted");
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data)
        console.log(data)
      });

  }, []) //empty -> this function is going to be called only once in it's lifetime . 

  useEffect(function () {
    console.log("variation 2");
    console.log("This runs when component is mounted plus after EVERY render");
  });

  useEffect(function () {
    console.log("variation 3");
    console.log("This runs when component is mounted plus after cartItems state is updated");
    console.log("Cart updated! Items in cart:", cartItems.length);
    console.log(cartItems);
  }, [cartItems]);

  // const products = [
  //   {
  //     id: 1,
  //     name: "Wireless Mouse",
  //     price: 599,
  //     category: "Electronics",
  //     image: "https://m.media-amazon.com/images/I/21f1f7tpNpL._SY300_SX300_QL70_FMwebp_.jpg",
  //   },
  //   {
  //     id: 2,
  //     name: "Bluetooth Keyboard",
  //     price: 1299,
  //     category: "Electronics",
  //     image: "https://m.media-amazon.com/images/I/31smQlkEzyL._SX300_SY300_QL70_FMwebp_.jpg",
  //   },
  //   {
  //     id: 3,
  //     name: "USB-C Hub",
  //     price: 899,
  //     category: "Accessories",
  //     image: "https://m.media-amazon.com/images/I/615HRY2dnML._SL1500_.jpg",
  //   },
  //   {
  //     id: 4,
  //     name: "Laptop Stand",
  //     price: 1499,
  //     category: "Accessories",
  //     image: "https://m.media-amazon.com/images/I/51tmSHBx7PL._SY300_SX300_QL70_FMwebp_.jpg",
  //   },
  // ];

  function handleSearch(e) {
    const nextSearchTerm = e.target.value
    setSearchTerm(nextSearchTerm);
    // The log shows the value from the currently running render, not the value requested for the next render. 
    console.log("Typed value: ", nextSearchTerm);
    // foo(nextSearchTerm)
  }
  // Mouse -> mouse . MOuse -> mouse MOUSE -> mouse
  const filteredProducts = products.filter(product => product.title.toLowerCase().includes(searchTerm.toLowerCase()));
  const cartCount = cartItems.reduce((acc, currVal) => {
    return acc + currVal.quantity;
  }, 0)
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Our Products</h1>
        <h2>Cart: {cartCount}</h2>

      </div>
      <input
        type="search"
        placeholder='Search Products...'
        onChange={handleSearch}
        style={{
          padding: "10px",
          fontSize: "16px",
          width: "40vw",
          marginBottom: "20px"
        }}
      />
      <Section title="Featured Items">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
          <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
        </div>
      </Section>
      <Section title="About Us">
        <p>We sell the best tech accessories at affordable prices.</p>
      </Section>
      <OrderForm />
      <CartSumary cartItems={cartItems} />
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


// From State Update to Screen Update
// Trigger: setSearchTerm("mouse") requests an update.
// Render: React calls the component again to calculate the next UI.
// Reconciliation: React compares the new UI tree(vdom2) with the previous UI tree(vdom1) and determines what changed.
// Commit: React applies the required changes to the DOM.
// Browser paint: The browser displays the updated result.


//destructuring -> pick data -> {} , or assign a variable to value -> []

const obj = {
  price: 456,
  name:"iphone 17",
  specifications : {
    ram: "4gb",
    ssd: "128gb"
  }
}

const arr = [10,20,30];
const [a,b,c] = arr;
console.log(a);
console.log(b);
console.log(c);


function getData(obj){
  //log price and name

  // const name = obj.name;
  // const price = obj.price;

  
  const {name,price, random} = obj;
  
  console.log(name, price, random);
}

getData(obj);