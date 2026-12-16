import React from 'react'

function CartSumary({cartItems}) {
    
    const total = cartItems.reduce((acc, currVal)=> {
        const itemTotal = currVal.price * currVal.quantity;
        return acc + itemTotal
    },0);

  return (
    <div style={{ padding: "16px", border: "1px solid #ccc", borderRadius: "8px", marginTop: "20px" }}>
      <h2>Cart Summary</h2>
      <ul>
        {
            cartItems.map((item,idx)=>{
                return (
                    <li key={idx}>
                        {item.name} X {item.quantity} - Rs. {item.price * item.quantity}
                    </li>
                )
            })
        }
      </ul>
      <p><strong>Total: Rs. {total}</strong></p>
    </div>
  )
}

export default CartSumary
