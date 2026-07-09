import { useState, useEffect } from 'react';

function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Vérifier si on est en plein écran
  useEffect(() => {
    const checkFullscreen = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', checkFullscreen);
    return () => document.removeEventListener('fullscreenchange', checkFullscreen);
  }, []);

  // Fonction pour activer/désactiver le plein écran
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <button
      onClick={toggleFullscreen}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        backgroundColor: '#2c3e2f',
        color: 'white',
        border: 'none',
        borderRadius: '50px',
        padding: '12px 20px',
        fontSize: '16px',
        cursor: 'pointer',
        zIndex: 9999,
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        fontFamily: 'Arial, sans-serif',
        transition: 'all 0.3s'
      }}
      onMouseEnter={(e) => {
        e.target.style.backgroundColor = '#4caf50';
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = '#2c3e2f';
      }}
    >
      {isFullscreen ? '⛶' : '⛶'}
    </button>
  );
}

export default FullscreenButton;