import React, { useState } from 'react'

function ProductCard(props) {
    const {name, image, category, price} = props;
    const [isFavourite, setIsFavourite] = useState(false);
    const [quantity, setQuantity] = useState(0);
    // console.log(props);

    function handleFavourite(){
      
      setIsFavourite(!isFavourite)
    }

    function handleDecrement(){
      if(quantity==0) return;
      setQuantity(quantity-1);
    }
    function handleIncrement(){
      setQuantity(quantity+1);
    }
    

  return (
    <div style={{border:"1px solid #ccc", padding: "16px", borderRadius: "10px", width: "250px"}}>
      <img src={image} alt = {name} style={{width:"100%"}}/>
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
      <h2>{name}</h2>
      <button onClick={handleFavourite}>{isFavourite ? "❤️" : "♡"}</button>
      </div>
      <p>Category: {category}</p>
      <p>Price: ₹{price}</p>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "10px" }}>
        <button onClick={handleDecrement}>-</button>
        <span>{quantity}</span>
        <button onClick={handleIncrement}>+</button>
      </div>
    </div>
  )
}

export default ProductCard
