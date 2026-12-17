import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserPlus, Settings,
  ChevronLeft, ChevronRight, Building2,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard'     },
  { to: '/employees', icon: Users,           label: 'All Employees' },
  { to: '/add',       icon: UserPlus,        label: 'Add Employee'  },
  { to: '/settings',  icon: Settings,        label: 'Settings'      },
];

const Sidebar = ({ collapsed, onToggle }) => {
  const location = useLocation();

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <aside style={{
      width: collapsed ? 70 : 240,
      minHeight: '100vh',
      background: '#1E1B4B',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
      flexShrink: 0,
      position: 'relative',
      zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{
        padding: collapsed ? '1.5rem 0' : '1.5rem 1.25rem',
        display: 'flex', alignItems: 'center',
        gap: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.08)',
        justifyContent: collapsed ? 'center' : 'flex-start',
        overflow: 'hidden',
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: '0.75rem',
          background: 'linear-gradient(135deg, #818CF8, #4F46E5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Building2 size={20} color="#fff" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>
              EmployeeHub
            </div>
            <div style={{ color: '#A5B4FC', fontSize: '0.7rem', fontWeight: 400 }}>
              HR Management
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => {
          const active = isActive(to);
          return (
            <NavLink
              key={to} to={to}
              title={collapsed ? label : undefined}
              style={{
                display: 'flex', alignItems: 'center',
                gap: '0.75rem',
                padding: collapsed ? '0.75rem 0' : '0.75rem 1rem',
                borderRadius: '0.625rem',
                textDecoration: 'none',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: active ? 'rgba(99,102,241,0.25)' : 'transparent',
                color: active ? '#A5B4FC' : '#94A3B8',
                fontWeight: active ? 600 : 400,
                fontSize: '0.875rem',
                transition: 'all 0.2s',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                borderLeft: active ? '3px solid #818CF8' : '3px solid transparent',
              }}
              onMouseEnter={e => {
                if (!active) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.color = '#C7D2FE';
                }
              }}
              onMouseLeave={e => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#94A3B8';
                }
              }}
            >
              <Icon size={18} style={{ flexShrink: 0 }} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        style={{
          margin: '1rem 0.75rem',
          padding: '0.625rem',
          borderRadius: '0.5rem',
          background: 'rgba(255,255,255,0.07)',
          border: 'none',
          cursor: 'pointer',
          color: '#94A3B8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        {!collapsed && <span style={{ marginLeft: '0.5rem', fontSize: '0.8rem' }}>Collapse</span>}
      </button>
    </aside>
  );
};

export default Sidebar;
