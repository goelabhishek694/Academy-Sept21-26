import React from 'react'

function UserCard({ name, role }) {
  const isActive = true;
  const bio = "Love BUilding UIs with React";

  // before return statement you can write JS as u want. u can use while ,for , if 
  let statusMessage; 
if (isActive) { 
statusMessage = "Active"; 
} else {
 statusMessage = "Inactive"; 
}

  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      margin: '12px',
      maxWidth: '300px'
    }}
    >
      <h3>{name}</h3>
      <p>{role}</p>
      <p>Status: {isActive ? "ACTIVE" : "INACTIVE"}</p>
      <p> Status: {statusMessage} </p>
      {/* //this does not work  */}
      {/* <div>
        {if (isActive) {
      "Active"
    } else {
      "Inactive"
    }} */}
      {bio && <p>Bio: {bio}</p>}
    </div>
  )
}

export default UserCard
