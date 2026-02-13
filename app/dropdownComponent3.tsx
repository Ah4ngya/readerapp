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
          background: '#000000',
          border: 'none',
          cursor: 'pointer',
          fontWeight: 'bold',
          color: 'white',
          fontSize: '20px'
        }}
      >
        Is it free?
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div style={{ padding: '15px', borderTop: '1px solid #ffffff', backgroundColor: 'black' }}>
          <p>
            Yes. The description encapsulates the core message of why it's free.
          </p>
        </div>
      )}
      
    </div>
    
  );
};
export default Dropdown