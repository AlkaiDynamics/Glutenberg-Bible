import React from 'react';

const TestComponent = () => {
  return (
    <div style={{
      background: 'red',
      border: '5px solid blue',
      padding: '20px',
      margin: '20px',
      fontSize: '24px',
      fontFamily: 'Georgia, serif'
    }}>
      <h1 style={{ color: 'white', textAlign: 'center' }}>TEST COMPONENT</h1>
      <p style={{ color: 'yellow' }}>If you see this with red background and blue border, inline styles work!</p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '10px',
        marginTop: '20px'
      }}>
        <div style={{ background: 'yellow', padding: '10px' }}>Column 1</div>
        <div style={{ background: 'green', padding: '10px' }}>Column 2</div>
        <div style={{ background: 'blue', padding: '10px' }}>Column 3</div>
      </div>
    </div>
  );
};

export default TestComponent;
