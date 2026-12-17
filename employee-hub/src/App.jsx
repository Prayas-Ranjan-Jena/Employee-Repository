import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout      from './components/layout/AppLayout';
import { ToastProvider } from './components/ui/Toast';
import Dashboard      from './pages/Dashboard';
import EmployeeList   from './pages/EmployeeList';
import EmployeeForm   from './pages/EmployeeForm';
import EmployeeDetail from './pages/EmployeeDetail';
import Settings       from './pages/Settings';

const NotFound = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '1rem', textAlign: 'center' }}>
    <div style={{ fontSize: '5rem' }}>🔍</div>
    <h2 style={{ margin: 0, color: '#111827', fontSize: '1.5rem', fontWeight: 700 }}>Page Not Found</h2>
    <p style={{ margin: 0, color: '#6B7280' }}>The page you're looking for doesn't exist.</p>
    <a href="/" style={{ color: '#4F46E5', fontWeight: 600, textDecoration: 'none' }}>← Go to Dashboard</a>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index                        element={<Dashboard />} />
            <Route path="employees"             element={<EmployeeList />} />
            <Route path="employees/:id"         element={<EmployeeDetail />} />
            <Route path="employees/:id/edit"    element={<EmployeeForm />} />
            <Route path="add"                   element={<EmployeeForm />} />
            <Route path="settings"              element={<Settings />} />
            <Route path="*"                     element={<NotFound />} />
          </Route>
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
