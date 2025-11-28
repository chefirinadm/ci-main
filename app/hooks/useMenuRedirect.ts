import { useState, useCallback } from 'react';

export default function useMenuRedirect() {
  const [showRedirectModal, setShowRedirectModal] = useState(false);

  const handleMenuClick = useCallback((e: React.MouseEvent) => {
    if (e) e.preventDefault();
    setShowRedirectModal(true);
    setTimeout(() => {
      window.location.href = 'https://order.chefirina.kitchen/';
    }, 2000);
  }, []);

  return {
    showRedirectModal,
    setShowRedirectModal,
    handleMenuClick,
  };
} 