import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader } from 'lucide-react';
import { useToast } from '../components/ui/Toast';
import { useEmployee } from '../hooks/useEmployees';
import { Spinner, ErrorState } from '../components/ui/Common';
import employeeApi from '../api/employeeApi';

const DEPARTMENTS = [
  'Engineering', 'Product', 'Design', 'Marketing',
  'Sales', 'Human Resources', 'Finance', 'Operations',
  'Customer Support', 'Legal', 'IT', 'Administration',
];

const FIELD_CONFIG = [
  { name: 'name',       label: 'Full Name',       type: 'text',   required: true,  placeholder: 'e.g. John Smith',               colSpan: 2, hint: '2–80 characters' },
  { name: 'email',      label: 'Email Address',   type: 'email',  required: true,  placeholder: 'e.g. john@company.com',          colSpan: 2 },
  { name: 'department', label: 'Department',       type: 'select', required: true,  placeholder: 'Select department',              colSpan: 1 },
  { name: 'role',       label: 'Designation',      type: 'text',   required: false, placeholder: 'e.g. Senior Software Engineer',  colSpan: 1, hint: 'Optional · max 50 chars' },
  { name: 'joinedOn',   label: 'Date of Joining',  type: 'date',   required: true,  placeholder: '',                               colSpan: 2 },
];

const validate = (data, isEdit) => {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'Full name is required.';
  else if (data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (data.name.trim().length > 80) errors.name = 'Name must not exceed 80 characters.';

  if (!data.email?.trim()) errors.email = 'Email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = 'Please enter a valid email address.';

  if (!data.department) errors.department = 'Please select a department.';

  if (data.role && data.role.length > 50) errors.role = 'Designation must not exceed 50 characters.';

  if (!data.joinedOn) errors.joinedOn = 'Date of joining is required.';
  else {
    const d = new Date(data.joinedOn);
    if (d > new Date()) errors.joinedOn = 'Joining date cannot be in the future.';
  }
  return errors;
};

const FormField = ({ config, value, onChange, error, touched, disabled }) => {
  const isError = touched && error;
  const baseInput = {
    width: '100%', padding: '0.625rem 0.875rem',
    borderRadius: '0.5rem',
    border: `1px solid ${isError ? '#EF4444' : '#E5E7EB'}`,
    fontSize: '0.875rem', color: '#111827',
    background: disabled ? '#F9FAFB' : '#fff',
    outline: 'none', boxSizing: 'border-box',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  };

  const focusStyle = isError
    ? { borderColor: '#EF4444', boxShadow: '0 0 0 3px rgba(239,68,68,0.1)' }
    : { borderColor: '#4F46E5', boxShadow: '0 0 0 3px rgba(79,70,229,0.1)' };

  const common = {
    id: config.name,
    value: value || '',
    onChange: e => onChange(config.name, e.target.value),
    disabled,
    style: baseInput,
    onFocus: e => Object.assign(e.target.style, focusStyle),
    onBlur:  e => {
      e.target.style.borderColor = isError ? '#EF4444' : '#E5E7EB';
      e.target.style.boxShadow = isError ? '0 0 0 3px rgba(239,68,68,0.1)' : 'none';
    },
  };

  return (
    <div style={{ gridColumn: `span ${config.colSpan}` }}>
      <label htmlFor={config.name} style={{
        display: 'block', fontSize: '0.8rem', fontWeight: 600,
        color: '#374151', marginBottom: '0.4rem',
      }}>
        {config.label}
        {config.required && <span style={{ color: '#EF4444', marginLeft: 2 }}>*</span>}
      </label>

      {config.type === 'select' ? (
        <select {...common} style={{ ...baseInput, appearance: 'none', cursor: 'pointer' }}>
          <option value="">— Select department —</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      ) : (
        <input
          type={config.type}
          placeholder={config.placeholder}
          max={config.type === 'date' ? new Date().toISOString().split('T')[0] : undefined}
          {...common}
        />
      )}

      {config.hint && !isError && (
        <p style={{ margin: '0.3rem 0 0', fontSize: '0.75rem', color: '#9CA3AF' }}>{config.hint}</p>
      )}
      {isError && (
        <p style={{ margin: '0.3rem 0 0', fontSize: '0.75rem', color: '#EF4444' }}>{error}</p>
      )}
    </div>
  );
};

const EmployeeForm = () => {
  const navigate  = useNavigate();
  const { id }    = useParams();
  const isEdit    = Boolean(id);
  const { addToast } = useToast();
  const { employee, loading: loadingEmp, error: loadError } = useEmployee(isEdit ? id : null);

  const [formData, setFormData] = useState({
    name: '', email: '', department: '', role: '', joinedOn: '',
  });
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});
  const [saving,  setSaving]  = useState(false);
  const [submitErr, setSubmitErr] = useState('');

  useEffect(() => {
    if (isEdit && employee) {
      setFormData({
        name:       employee.name       || '',
        email:      employee.email      || '',
        department: employee.department || '',
        role:       employee.role       || '',
        joinedOn:   employee.joinedOn   || '',
      });
    }
  }, [isEdit, employee]);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setTouched(prev => ({ ...prev, [name]: true }));
    const err = validate({ ...formData, [name]: value }, isEdit);
    setErrors(err);
    setSubmitErr('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(FIELD_CONFIG.map(f => [f.name, true]));
    setTouched(allTouched);
    const err = validate(formData, isEdit);
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    setSaving(true);
    setSubmitErr('');
    try {
      const payload = {
        name:       formData.name.trim(),
        email:      formData.email.trim().toLowerCase(),
        department: formData.department,
        role:       formData.role?.trim() || null,
        joinedOn:   formData.joinedOn,
      };
      if (isEdit) {
        await employeeApi.update(id, payload);
        addToast('Employee updated successfully!', 'success');
      } else {
        await employeeApi.create(payload);
        addToast('Employee added successfully!', 'success');
      }
      navigate('/employees');
    } catch (err) {
      const msg = err.friendlyMessage || 'Failed to save. Please try again.';
      setSubmitErr(msg);
      addToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (isEdit && loadingEmp) return <Spinner center />;
  if (isEdit && loadError)  return <ErrorState message={loadError} onRetry={() => navigate('/employees')} />;

  return (
    <div style={{ maxWidth: 740, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Back button + heading */}
      <div>
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#6B7280', fontSize: '0.875rem', marginBottom: '0.5rem',
            padding: 0,
          }}
        >
          <ArrowLeft size={15} /> Back
        </button>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>
          {isEdit ? 'Edit Employee' : 'Add New Employee'}
        </h2>
        <p style={{ margin: '0.2rem 0 0', color: '#6B7280', fontSize: '0.875rem' }}>
          {isEdit ? 'Update the employee information below.' : 'Fill in the details to add a new employee.'}
        </p>
      </div>

      {/* Form card */}
      <div style={{
        background: '#fff', borderRadius: '1rem',
        padding: '2rem', boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
      }}>
        {submitErr && (
          <div style={{
            padding: '0.875rem 1rem', borderRadius: '0.625rem',
            background: '#FEF2F2', border: '1px solid #FECACA',
            color: '#B91C1C', fontSize: '0.875rem', marginBottom: '1.5rem',
          }}>
            {submitErr}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.25rem',
          }}>
            {FIELD_CONFIG.map(cfg => (
              <FormField
                key={cfg.name}
                config={cfg}
                value={formData[cfg.name]}
                onChange={handleChange}
                error={errors[cfg.name]}
                touched={touched[cfg.name]}
                disabled={saving}
              />
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '2rem', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={saving}
              style={{
                padding: '0.625rem 1.25rem', borderRadius: '0.5rem',
                border: '1px solid #E5E7EB', background: '#fff',
                color: '#374151', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.625rem 1.5rem', borderRadius: '0.5rem',
                background: saving ? '#6366F1' : '#4F46E5', color: '#fff',
                border: 'none', cursor: saving ? 'not-allowed' : 'pointer',
                fontSize: '0.875rem', fontWeight: 600,
                boxShadow: '0 2px 8px rgba(79,70,229,0.3)',
                transition: 'background 0.2s',
                opacity: saving ? 0.85 : 1,
              }}
              onMouseEnter={e => { if (!saving) e.currentTarget.style.background = '#4338CA'; }}
              onMouseLeave={e => { if (!saving) e.currentTarget.style.background = '#4F46E5'; }}
            >
              {saving ? <><Loader size={15} style={{ animation: 'spin 0.7s linear infinite' }} /> Saving…</> : <><Save size={15} /> {isEdit ? 'Save Changes' : 'Add Employee'}</>}
            </button>
          </div>
        </form>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default EmployeeForm;
