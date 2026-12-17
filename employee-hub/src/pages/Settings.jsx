import React from 'react';
import { Settings as SettingsIcon, Server, Database, Info } from 'lucide-react';

const Settings = () => {
  const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

  const InfoItem = ({ label, value }) => (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '0.875rem 0', borderBottom: '1px solid #F3F4F6',
      flexWrap: 'wrap', gap: '0.5rem',
    }}>
      <span style={{ fontSize: '0.875rem', color: '#6B7280', fontWeight: 500 }}>{label}</span>
      <span style={{
        fontSize: '0.8rem', color: '#374151', background: '#F3F4F6',
        padding: '0.25rem 0.75rem', borderRadius: '0.375rem',
        fontFamily: 'monospace', fontWeight: 500,
      }}>{value}</span>
    </div>
  );

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>Settings</h2>
        <p style={{ margin: '0.2rem 0 0', color: '#6B7280', fontSize: '0.875rem' }}>
          Application configuration and system information.
        </p>
      </div>

      {/* API Config */}
      <div style={{ background: '#fff', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
          <Server size={18} color="#4F46E5" />
          <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#111827' }}>API Configuration</h3>
        </div>
        <InfoItem label="Base URL"       value={apiBase} />
        <InfoItem label="Employees API"  value={`${apiBase}/api/people`} />
        <InfoItem label="HTTP Client"    value="Axios" />
        <InfoItem label="Timeout"        value="10 000 ms" />
      </div>

      {/* Backend */}
      <div style={{ background: '#fff', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
          <Database size={18} color="#10B981" />
          <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#111827' }}>Backend Stack</h3>
        </div>
        <InfoItem label="Framework"  value="Spring Boot" />
        <InfoItem label="Database"   value="MySQL (office_db)" />
        <InfoItem label="DB Host"    value="localhost:3306" />
        <InfoItem label="DDL Auto"   value="update" />
      </div>

      {/* App info */}
      <div style={{ background: '#fff', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '1rem' }}>
          <Info size={18} color="#F59E0B" />
          <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#111827' }}>Application Info</h3>
        </div>
        <InfoItem label="App Name"    value="EmployeeHub" />
        <InfoItem label="Frontend"    value="React + Vite" />
        <InfoItem label="Router"      value="React Router v6" />
        <InfoItem label="Icons"       value="Lucide React" />
      </div>

      <div style={{
        background: '#EEF2FF', borderRadius: '0.875rem',
        padding: '1rem 1.25rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
      }}>
        <Info size={16} color="#4F46E5" style={{ flexShrink: 0, marginTop: 2 }} />
        <p style={{ margin: 0, fontSize: '0.825rem', color: '#3730A3', lineHeight: 1.6 }}>
          To change the backend URL, set the <code style={{ background: '#C7D2FE', padding: '0 4px', borderRadius: 3 }}>VITE_API_BASE_URL</code> environment variable in a <code style={{ background: '#C7D2FE', padding: '0 4px', borderRadius: 3 }}>.env</code> file at the project root before building.
        </p>
      </div>
    </div>
  );
};

export default Settings;
