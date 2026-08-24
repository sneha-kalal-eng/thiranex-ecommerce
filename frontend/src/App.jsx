import React, { useState, useEffect } from 'react';

function App() {
  const [status, setStatus] = useState('Connecting to backend...');

  useEffect(() => {
    fetch('http://localhost:5000/')
      .then((res) => res.text())
      .then((data) => setStatus('Connected to Backend Successfully!'))
      .catch((err) => setStatus('Backend check failed.'));
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', textAlign: 'center', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
      <h1 style={{ color: '#333', fontSize: '2.5rem' }}>Thiranex E-Commerce Store</h1>
      <p style={{ color: '#666', fontSize: '1.2rem' }}>Full-Stack MERN Application is live!</p>

      <div style={{ marginTop: '30px', padding: '15px 25px', display: 'inline-block', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h3 style={{ margin: 0, color: '#007bff' }}>Backend Status:</h3>
        <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#28a745' }}>{status}</p>
      </div>
    </div>
  );
}

export default App;