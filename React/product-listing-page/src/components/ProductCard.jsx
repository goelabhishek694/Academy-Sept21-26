import React from 'react'

function ProductCard({name, image, category="General", price}) {
    // const {name, image, category, price} = props;

  return (
    <div style={{border:"1px solid #ccc", padding: "16px", borderRadius: "10px", width: "250px"}}>
      <img src={image} alt = {name} style={{width:"100%"}}/>
      <h2>{name}</h2>
      <p>Category: {category}</p>
      <p>Price: ₹{price}</p>
    </div>
  )
}

export default ProductCard
