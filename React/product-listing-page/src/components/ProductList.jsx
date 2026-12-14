import React, { useState } from 'react'
import ProductCard from './ProductCard'

function ProductList({products, onAddToCart}) {
  // const [count, setCount] = useState(0);

  // function handleIncrement(){
  //   setCount(function(prev){
  //     return prev+1
  //   });
  //   setCount(function(prev){
  //     return prev+1
  //   });
  //   setCount(function(prev){
  //     return prev+1
  //   });
  //   setCount(count+1);
  //   setCount(count+1);
  // }


  return (
    <>
      {products.map(product => <ProductCard key={product.id} {...product} onAddToCart={onAddToCart} />)}
      
    </>
  )
}

export default ProductList
