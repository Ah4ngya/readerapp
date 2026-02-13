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
        How does this tool work?
        <span>{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div style={{ padding: '15px', borderTop: '1px solid #ffffff', backgroundColor: 'black' }}>
          <p>
            This tool uses client-side processing. Your images are never 
            uploaded to a server, ensuring 100% privacy.
          </p>
        </div>
      )}
      
    </div>
    
  );
};
export default Dropdown