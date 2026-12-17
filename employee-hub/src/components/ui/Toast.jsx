import React, { createContext, useContext, useState } from 'react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={{
        position: 'fixed', bottom: '1.5rem', right: '1.5rem',
        zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '0.5rem',
      }}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            onClick={() => removeToast(toast.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.875rem 1.25rem',
              borderRadius: '0.75rem',
              boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
              cursor: 'pointer',
              minWidth: '280px', maxWidth: '400px',
              animation: 'slideInRight 0.3s ease',
              backgroundColor:
                toast.type === 'success' ? '#10B981' :
                toast.type === 'error'   ? '#EF4444' :
                toast.type === 'warning' ? '#F59E0B' : '#3B82F6',
              color: '#fff',
              fontSize: '0.875rem',
              fontWeight: '500',
            }}
          >
            <span style={{ flex: 1 }}>{toast.message}</span>
            <span style={{ opacity: 0.8, fontSize: '1rem' }}>✕</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(120%); opacity: 0; }
          to   { transform: translateX(0);   opacity: 1; }
        }
      `}</style>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};
