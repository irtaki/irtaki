import React from 'react';

interface TestSimpleProps {
  onStartApp: () => void;
}

const TestSimple: React.FC<TestSimpleProps> = ({ onStartApp }) => {
  return (
    <div style={{
      padding: '20px',
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      textAlign: 'center',
      margin: '20px'
    }}>
      <h1 style={{ color: '#1a365d', margin: '0 0 10px 0' }}>
        🕌 Test Irtaki
      </h1>
      <p style={{ color: '#2c3e50', margin: '10px 0' }}>
        Application fonctionne!
      </p>
      <button 
        onClick={() => alert('✅ React fonctionne!')}
        style={{
          background: '#d4af37',
          color: 'white',
          border: 'none',
          padding: '15px 30px',
          borderRadius: '8px',
          fontSize: '1.1rem',
          cursor: 'pointer',
          margin: '10px'
        }}
      >
        Test Click
      </button>
      <br />
      <button 
        onClick={onStartApp}
        style={{
          background: '#27ae60',
          color: 'white',
          border: 'none',
          padding: '15px 30px',
          borderRadius: '8px',
          fontSize: '1.1rem',
          cursor: 'pointer',
          margin: '10px'
        }}
      >
        Lancer Irtaki
      </button>
    </div>
  );
};

export default TestSimple;
