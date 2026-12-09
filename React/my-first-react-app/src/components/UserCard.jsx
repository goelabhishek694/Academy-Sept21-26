import React from 'react'

function UserCard({ name, role }) {
  const isActive = true;
  const bio = "Love BUilding UIs with React";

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
      {bio && <p>Bio: {bio}</p>}
    </div>
  )
}

export default UserCard
