import React, { useState } from 'react'

function ProductCard(props) {
  const { title, image, category, price, onAddToCart } = props;
  const [isFavourite, setIsFavourite] = useState(false);
  const [quantity, setQuantity] = useState(0);
  // console.log(props);

  function handleFavourite() {

    setIsFavourite(!isFavourite)
  }

  function handleDecrement() {
    if (quantity == 0) return;
    setQuantity(quantity - 1);
  }
  function handleIncrement() {
    setQuantity(quantity + 1);
  }

  function handleATC(){
    if(quantity ==0){
      alert("please select atleast 1 item");
      return;
    }
    onAddToCart(quantity, {title, price});
    setQuantity(0);
  }


  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "10px", width: "250px" }}>
      <img src={image} alt={title} style={{ width: "100%" }} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h2>{title}</h2>
        <button onClick={handleFavourite}>{isFavourite ? "❤️" : "♡"}</button>
      </div>
      <p>Category: {category}</p>
      <p>Price: ₹{price}</p>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "10px" }}>
        <button onClick={handleDecrement}>-</button>
        <span>{quantity}</span>
        <button onClick={handleIncrement}>+</button>
      </div>
      <button style={{ marginTop: "10px", padding: "8px 16px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", width: "100%" }} onClick={handleATC}>Add To Cart</button>
    </div>
  )
}

export default ProductCard
