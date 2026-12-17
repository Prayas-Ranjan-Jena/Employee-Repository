import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, Pencil, Trash2, Mail, Calendar,
  Briefcase, Hash, Building2,
} from 'lucide-react';
import { useEmployee } from '../hooks/useEmployees';
import { Spinner, ErrorState, ConfirmModal } from '../components/ui/Common';
import { formatDate, getInitials, getAvatarColor, getDepartmentColor } from '../utils/helpers';
import { useToast } from '../components/ui/Toast';
import employeeApi from '../api/employeeApi';

const InfoRow = ({ icon: Icon, label, value }) => (
  <div style={{
    display: 'flex', alignItems: 'flex-start', gap: '0.875rem',
    padding: '1rem 0', borderBottom: '1px solid #F3F4F6',
  }}>
    <div style={{
      width: 36, height: 36, borderRadius: '0.5rem',
      background: '#EEF2FF', display: 'flex', alignItems: 'center',
      justifyContent: 'center', flexShrink: 0,
    }}>
      <Icon size={16} color="#4F46E5" />
    </div>
    <div>
      <p style={{ margin: 0, fontSize: '0.75rem', fontWeight: 500, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </p>
      <p style={{ margin: '0.2rem 0 0', fontSize: '0.9rem', color: '#111827', fontWeight: 500, wordBreak: 'break-all' }}>
        {value || <span style={{ color: '#D1D5DB' }}>Not specified</span>}
      </p>
    </div>
  </div>
);

const EmployeeDetail = () => {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { addToast } = useToast();
  const { employee, loading, error, refresh } = useEmployee(id);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting,   setDeleting]   = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await employeeApi.remove(id);
      addToast('Employee deleted successfully.', 'success');
      navigate('/employees');
    } catch (err) {
      addToast(err.friendlyMessage || 'Failed to delete.', 'error');
      setDeleting(false);
    }
  };

  if (loading) return <Spinner center />;
  if (error)   return <ErrorState message={error} onRetry={refresh} />;
  if (!employee) return null;

  const avatarBg  = getAvatarColor(employee.name);
  const deptColor = getDepartmentColor(employee.department);

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Back */}
      <button
        onClick={() => navigate('/employees')}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#6B7280', fontSize: '0.875rem', padding: 0, alignSelf: 'flex-start',
        }}
      >
        <ArrowLeft size={15} /> Back to Directory
      </button>

      {/* Profile header card */}
      <div style={{
        background: '#fff', borderRadius: '1rem',
        boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}>
        {/* Header banner */}
        <div style={{
          height: 100,
          background: 'linear-gradient(135deg, #1E1B4B 0%, #3730A3 100%)',
        }} />

        {/* Avatar + name */}
        <div style={{ padding: '0 1.75rem 1.75rem', marginTop: -40 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: avatarBg, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: '1.75rem',
                border: '4px solid #fff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}>
                {getInitials(employee.name)}
              </div>
              <div style={{ paddingBottom: '0.25rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.375rem', fontWeight: 700, color: '#111827' }}>
                  {employee.name}
                </h2>
                <span style={{
                  display: 'inline-block', marginTop: '0.25rem',
                  padding: '0.2rem 0.75rem', borderRadius: '999px',
                  fontSize: '0.75rem', fontWeight: 600,
                  background: deptColor.bg, color: deptColor.text,
                }}>
                  {employee.department}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '0.625rem', paddingBottom: '0.25rem' }}>
              <button
                onClick={() => navigate(`/employees/${id}/edit`)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.5rem 1rem', borderRadius: '0.5rem',
                  background: '#4F46E5', color: '#fff', border: 'none',
                  cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#4338CA'}
                onMouseLeave={e => e.currentTarget.style.background = '#4F46E5'}
              >
                <Pencil size={13} /> Edit
              </button>
              <button
                onClick={() => setShowDelete(true)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.5rem 1rem', borderRadius: '0.5rem',
                  background: '#FEF2F2', color: '#EF4444',
                  border: '1px solid #FECACA',
                  cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#FEE2E2'}
                onMouseLeave={e => e.currentTarget.style.background = '#FEF2F2'}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details card */}
      <div style={{
        background: '#fff', borderRadius: '1rem',
        padding: '1.5rem 1.75rem',
        boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
      }}>
        <h3 style={{ margin: '0 0 0.25rem', fontSize: '0.875rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Employee Information
        </h3>
        <div>
          <InfoRow icon={Hash}      label="Employee ID"   value={`#${String(employee.id).padStart(4, '0')}`} />
          <InfoRow icon={Mail}      label="Email Address" value={employee.email} />
          <InfoRow icon={Building2} label="Department"    value={employee.department} />
          <InfoRow icon={Briefcase} label="Designation"   value={employee.role} />
          <InfoRow icon={Calendar}  label="Date of Joining" value={formatDate(employee.joinedOn)} />
        </div>
      </div>

      <ConfirmModal
        isOpen={showDelete}
        title="Delete Employee"
        message={`Are you sure you want to permanently delete ${employee.name}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        loading={deleting}
      />
    </div>
  );
};

export default EmployeeDetail;
