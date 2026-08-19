import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 450);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="btn-icon-round"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        zIndex: 1040,
        width: 46,
        height: 46,
        background: '#2C1810',
        color: '#FFFFFF',
        borderColor: '#2C1810',
        boxShadow: '0 8px 24px rgba(44, 24, 16, 0.3)'
      }}
      aria-label="Scroll to top of page"
    >
      <ChevronUp size={22} />
    </button>
  );
}
