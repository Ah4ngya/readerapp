import React, { useState } from 'react';

const Dropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ maxWidth: '100%', border: '1px solid #ddd', borderRadius: '8px' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%',
          padding: '15px',
          display: 'flex',
          justifyContent: 'space-between',
          background: '#000000',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 'bold',
          color: 'white',
          fontSize: '20px'
        }}
      >
        Do you collect user data?
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div style={{ padding: '15px', borderTop: '1px solid #ffffff', backgroundColor: 'black' }}>
          <p>
            No. The website does not contain any tracking scripts or cookies, like almost all websites, our hosting provider may temporarily log your IP address for security purposes and to prevent abuse. We do not use this data to identify you.
          </p>
        </div>
      )}
      
    </div>
    
  );
};
export default Dropdown