import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export const Spinner = ({ size = 40, center = false }) => (
  <div style={center ? { display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '4rem' } : {}}>
    <div style={{
      width: size, height: size,
      border: `3px solid #E5E7EB`,
      borderTopColor: '#4F46E5',
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
      display: 'inline-block',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', padding: '4rem 2rem', gap: '1rem', textAlign: 'center',
  }}>
    <div style={{
      width: 64, height: 64, borderRadius: '50%',
      background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <AlertTriangle size={28} color="#EF4444" />
    </div>
    <h3 style={{ margin: 0, color: '#111827', fontSize: '1.125rem', fontWeight: 600 }}>
      Something went wrong
    </h3>
    <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem', maxWidth: 360 }}>{message}</p>
    {onRetry && (
      <button onClick={onRetry} style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        padding: '0.5rem 1.25rem', borderRadius: '0.5rem',
        background: '#4F46E5', color: '#fff', border: 'none',
        cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
        transition: 'background 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.background = '#4338CA'}
        onMouseLeave={e => e.currentTarget.style.background = '#4F46E5'}
      >
        <RefreshCw size={14} /> Try Again
      </button>
    )}
  </div>
);

export const EmptyState = ({ title, description, action }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', padding: '5rem 2rem', gap: '1rem', textAlign: 'center',
  }}>
    <div style={{
      width: 80, height: 80, borderRadius: '50%',
      background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '2.5rem',
    }}>👥</div>
    <h3 style={{ margin: 0, color: '#111827', fontSize: '1.125rem', fontWeight: 600 }}>{title}</h3>
    <p style={{ margin: 0, color: '#6B7280', fontSize: '0.9rem', maxWidth: 360 }}>{description}</p>
    {action}
  </div>
);

export const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel, loading }) => {
  if (!isOpen) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }}>
      <div style={{
        background: '#fff', borderRadius: '1rem',
        padding: '2rem', maxWidth: 420, width: '100%',
        boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
        animation: 'modalIn 0.2s ease',
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: '50%',
          background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '1rem',
        }}>
          <AlertTriangle size={22} color="#EF4444" />
        </div>
        <h3 style={{ margin: '0 0 0.5rem', color: '#111827', fontSize: '1.1rem', fontWeight: 600 }}>{title}</h3>
        <p style={{ margin: '0 0 1.5rem', color: '#6B7280', fontSize: '0.9rem', lineHeight: 1.6 }}>{message}</p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button onClick={onCancel} disabled={loading} style={{
            padding: '0.5rem 1.25rem', borderRadius: '0.5rem',
            background: '#F3F4F6', color: '#374151', border: 'none',
            cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
          }}>Cancel</button>
          <button onClick={onConfirm} disabled={loading} style={{
            padding: '0.5rem 1.25rem', borderRadius: '0.5rem',
            background: '#EF4444', color: '#fff', border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '0.875rem', fontWeight: 500,
            opacity: loading ? 0.7 : 1,
            display: 'flex', alignItems: 'center', gap: '0.4rem',
          }}>
            {loading ? <><Spinner size={14} /> Deleting…</> : 'Delete'}
          </button>
        </div>
      </div>
      <style>{`@keyframes modalIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
    </div>
  );
};
