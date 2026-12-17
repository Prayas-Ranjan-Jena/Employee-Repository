import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Bell, Menu, X } from 'lucide-react';

const PAGE_TITLES = {
  '/':           'Dashboard',
  '/employees':  'All Employees',
  '/add':        'Add Employee',
  '/settings':   'Settings',
};

const Topbar = ({ onMenuToggle, sidebarCollapsed }) => {
  const location = useLocation();
  const navigate  = useNavigate();
  const [searchVal, setSearchVal] = useState('');

  const pageTitle = Object.entries(PAGE_TITLES).find(([path]) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)
  )?.[1] ?? 'EmployeeHub';

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/employees?search=${encodeURIComponent(searchVal.trim())}`);
    }
  };

  return (
    <header style={{
      height: 64,
      background: '#fff',
      borderBottom: '1px solid #E5E7EB',
      display: 'flex', alignItems: 'center',
      padding: '0 1.5rem', gap: '1rem',
      position: 'sticky', top: 0, zIndex: 9,
      boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
    }}>
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuToggle}
        style={{
          padding: '0.5rem', borderRadius: '0.5rem',
          background: 'transparent', border: 'none',
          cursor: 'pointer', color: '#6B7280',
          display: 'flex', alignItems: 'center',
        }}
        title="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <h1 style={{
        margin: 0, fontSize: '1.125rem', fontWeight: 600,
        color: '#111827', flexShrink: 0,
      }}>
        {pageTitle}
      </h1>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Search */}
      <form onSubmit={handleSearch} style={{ position: 'relative', maxWidth: 280, width: '100%' }}>
        <Search size={16} style={{
          position: 'absolute', left: '0.75rem',
          top: '50%', transform: 'translateY(-50%)',
          color: '#9CA3AF', pointerEvents: 'none',
        }} />
        <input
          value={searchVal}
          onChange={e => setSearchVal(e.target.value)}
          placeholder="Search employees…"
          style={{
            width: '100%', padding: '0.5rem 0.75rem 0.5rem 2.25rem',
            borderRadius: '0.5rem', border: '1px solid #E5E7EB',
            fontSize: '0.85rem', color: '#374151',
            background: '#F9FAFB', outline: 'none',
            boxSizing: 'border-box',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={e => {
            e.target.style.borderColor = '#4F46E5';
            e.target.style.boxShadow = '0 0 0 3px rgba(79,70,229,0.1)';
          }}
          onBlur={e => {
            e.target.style.borderColor = '#E5E7EB';
            e.target.style.boxShadow = 'none';
          }}
        />
      </form>

      {/* Notification */}
      <button style={{
        position: 'relative', padding: '0.5rem',
        borderRadius: '0.5rem', background: '#F3F4F6',
        border: 'none', cursor: 'pointer', color: '#6B7280',
        display: 'flex', alignItems: 'center',
        transition: 'background 0.2s',
      }}
        onMouseEnter={e => e.currentTarget.style.background = '#E5E7EB'}
        onMouseLeave={e => e.currentTarget.style.background = '#F3F4F6'}
        title="Notifications"
      >
        <Bell size={18} />
        <span style={{
          position: 'absolute', top: 6, right: 6,
          width: 7, height: 7, borderRadius: '50%',
          background: '#EF4444', border: '2px solid #fff',
        }} />
      </button>

      {/* Avatar */}
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        background: 'linear-gradient(135deg, #818CF8, #4F46E5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontWeight: 700, fontSize: '0.875rem',
        cursor: 'pointer', flexShrink: 0,
        boxShadow: '0 2px 8px rgba(79,70,229,0.4)',
      }} title="Admin User">
        A
      </div>
    </header>
  );
};

export default Topbar;
