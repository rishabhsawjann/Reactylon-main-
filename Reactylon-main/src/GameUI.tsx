import React from 'react';

interface GameUIProps {
  score: number;
}

const GameUI: React.FC<GameUIProps> = ({ score }) => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 1000,
    }}>
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        fontSize: '32px',
        fontWeight: 'bold',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        fontFamily: 'Arial, sans-serif',
      }}>
        Score: {score}
      </div>
      <div style={{
        position: 'absolute',
        top: '70px',
        left: '20px',
        color: 'white',
        fontSize: '18px',
        textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        fontFamily: 'Arial, sans-serif',
      }}>
        Use WASD or Arrow Keys to move
      </div>
    </div>
  );
};

export default GameUI;
