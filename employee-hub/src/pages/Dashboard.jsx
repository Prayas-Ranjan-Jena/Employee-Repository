import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, UserCheck, Building2, UserPlus, ArrowRight, TrendingUp } from 'lucide-react';
import { useEmployees } from '../hooks/useEmployees';
import { Spinner, ErrorState } from '../components/ui/Common';
import { formatDate, getDepartmentColor, getInitials, getAvatarColor } from '../utils/helpers';

const StatCard = ({ icon: Icon, label, value, color, sub }) => (
  <div style={{
    background: '#fff', borderRadius: '1rem',
    padding: '1.5rem', boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
    display: 'flex', alignItems: 'flex-start', gap: '1rem',
    transition: 'box-shadow 0.2s, transform 0.2s',
    cursor: 'default',
  }}
    onMouseEnter={e => {
      e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.1)';
      e.currentTarget.style.transform = 'translateY(-2px)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.06)';
      e.currentTarget.style.transform = 'translateY(0)';
    }}
  >
    <div style={{
      width: 52, height: 52, borderRadius: '0.875rem',
      background: color + '1A',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <Icon size={24} color={color} />
    </div>
    <div>
      <p style={{ margin: 0, fontSize: '0.8rem', color: '#6B7280', fontWeight: 500 }}>{label}</p>
      <h2 style={{ margin: '0.25rem 0 0', fontSize: '1.875rem', fontWeight: 700, color: '#111827', lineHeight: 1 }}>
        {value}
      </h2>
      {sub && <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: '#9CA3AF' }}>{sub}</p>}
    </div>
  </div>
);

const Dashboard = () => {
  const { employees, loading, error, refresh } = useEmployees();
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const depts = new Set(employees.map(e => e.department));
    const sortedByDate = [...employees].sort((a, b) =>
      new Date(b.joinedOn) - new Date(a.joinedOn)
    );
    const thisMonth = employees.filter(e => {
      const d = new Date(e.joinedOn);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
    return {
      total:    employees.length,
      active:   employees.length,
      depts:    depts.size,
      recent:   sortedByDate.slice(0, 5),
      thisMonth,
    };
  }, [employees]);

  if (loading) return <Spinner center />;
  if (error)   return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Welcome */}
      <div style={{
        background: 'linear-gradient(135deg, #1E1B4B 0%, #3730A3 100%)',
        borderRadius: '1rem', padding: '1.75rem 2rem',
        color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '1rem',
      }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.375rem', fontWeight: 700 }}>Welcome back, Admin 👋</h2>
          <p style={{ margin: '0.35rem 0 0', color: '#C7D2FE', fontSize: '0.9rem' }}>
            Here's what's happening with your team today.
          </p>
        </div>
        <button
          onClick={() => navigate('/add')}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.625rem 1.25rem', borderRadius: '0.625rem',
            background: 'rgba(255,255,255,0.15)', color: '#fff',
            border: '1px solid rgba(255,255,255,0.25)',
            cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500,
            backdropFilter: 'blur(4px)', transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
        >
          <UserPlus size={16} /> Add Employee
        </button>
      </div>

      {/* Stat cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
      }}>
        <StatCard icon={Users}      label="Total Employees"  value={stats.total}    color="#4F46E5" sub="All registered" />
        <StatCard icon={UserCheck}  label="Active Employees" value={stats.active}   color="#10B981" sub="Currently active" />
        <StatCard icon={Building2}  label="Departments"      value={stats.depts}    color="#F59E0B" sub="Unique departments" />
        <StatCard icon={TrendingUp} label="Joined This Month" value={stats.thisMonth} color="#EC4899" sub="New this month" />
      </div>

      {/* Recent additions */}
      <div style={{
        background: '#fff', borderRadius: '1rem',
        boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
        overflow: 'hidden',
      }}>
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #F3F4F6',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#111827' }}>
            Recently Added Employees
          </h3>
          <button
            onClick={() => navigate('/employees')}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.35rem',
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#4F46E5', fontSize: '0.825rem', fontWeight: 500,
            }}
          >
            View all <ArrowRight size={14} />
          </button>
        </div>

        {stats.recent.length === 0 ? (
          <p style={{ padding: '2rem', textAlign: 'center', color: '#9CA3AF', margin: 0 }}>
            No employees yet. <button onClick={() => navigate('/add')} style={{ color: '#4F46E5', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Add one!</button>
          </p>
        ) : (
          <div>
            {stats.recent.map((emp, i) => {
              const color = getDepartmentColor(emp.department);
              const avatarBg = getAvatarColor(emp.name);
              return (
                <div
                  key={emp.id}
                  onClick={() => navigate(`/employees/${emp.id}`)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '1rem',
                    padding: '1rem 1.5rem',
                    borderBottom: i < stats.recent.length - 1 ? '1px solid #F9FAFB' : 'none',
                    cursor: 'pointer', transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F9FAFB'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: avatarBg, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '0.875rem', flexShrink: 0,
                  }}>
                    {getInitials(emp.name)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontWeight: 600, color: '#111827', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {emp.name}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#6B7280', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {emp.email}
                    </p>
                  </div>
                  <span style={{
                    padding: '0.25rem 0.75rem', borderRadius: '999px',
                    fontSize: '0.75rem', fontWeight: 600,
                    background: color.bg, color: color.text,
                    flexShrink: 0,
                  }}>
                    {emp.department}
                  </span>
                  <span style={{ color: '#9CA3AF', fontSize: '0.78rem', flexShrink: 0 }}>
                    {formatDate(emp.joinedOn)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
