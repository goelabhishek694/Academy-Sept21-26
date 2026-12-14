import React, { useState } from 'react'

function OrderForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    function handleNameChange(e) {
        setName(e.target.value);
    }
    function handleEmailChange(e) {
        setEmail(e.target.value);
    }
    function handleAddressChange(e) {
        setAddress(e.target.value);
    }

    //form validation
    function handleSubmit(e) {
        e.preventDefault();
        if (name === "" || email === "" || address === "") {
            alert("Please fill in all the fields")
            return;
        }
        console.log("order submitted: ", { name, email, address });
        setIsSubmitted(true);
    }

    if (isSubmitted) {
        return (
            <div style={{ padding: "20px", backgroundColor: "#e8f5e9", borderRadius: "8px" }}>
                <h3>Order Confirmed!</h3>
                <p>Thank you, {name}!</p>
                <p>Confirmation will be sent to {email}.</p>
                <p>Shipping to: {address}</p>
            </div>
        );
    }
    
    return (
        <form onSubmit={handleSubmit}>
            <h3>Place Your Order</h3>
            <div style={{ marginBottom: "10px" }}>
                <label>Name: </label>
                <input type="text" value={name} onChange={handleNameChange} placeholder="Enter your name" />
            </div>
            <div style={{ marginBottom: "10px" }}>
                <label>Email: </label>
                <input type="email" value={email} onChange={handleEmailChange} placeholder="Enter your email" />
            </div>
            <div style={{ marginBottom: "10px" }}>
                <label>Address: </label>
                <input type="text" value={address} onChange={handleAddressChange} placeholder="Enter your address" />
            </div>
            <button type="submit" style={{ padding: "10px 20px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Place Order</button>
        </form>
    )
}

export default OrderForm
