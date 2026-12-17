import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Search, Filter, Plus, Eye, Pencil, Trash2,
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useEmployees } from '../hooks/useEmployees';
import { Spinner, ErrorState, EmptyState, ConfirmModal } from '../components/ui/Common';
import { formatDate, getInitials, getAvatarColor, getDepartmentColor, extractDepartments } from '../utils/helpers';
import { useToast } from '../components/ui/Toast';
import employeeApi from '../api/employeeApi';

const PAGE_SIZE = 10;

const SortIcon = ({ field, sortField, sortDir }) => {
  if (sortField !== field) return <ChevronUp size={12} style={{ opacity: 0.3 }} />;
  return sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
};

const EmployeeList = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { employees, loading, error, refresh } = useEmployees();
  const { addToast } = useToast();

  const [search,     setSearch]     = useState(searchParams.get('search') || '');
  const [deptFilter, setDeptFilter] = useState('');
  const [sortField,  setSortField]  = useState('name');
  const [sortDir,    setSortDir]    = useState('asc');
  const [page,       setPage]       = useState(1);
  const [deleteId,   setDeleteId]   = useState(null);
  const [deleting,   setDeleting]   = useState(false);

  // Sync search param from URL (topbar search)
  useEffect(() => {
    const q = searchParams.get('search');
    if (q) setSearch(q);
  }, [searchParams]);

  const departments = useMemo(() => extractDepartments(employees), [employees]);

  const filtered = useMemo(() => {
    let list = [...employees];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(e =>
        e.name?.toLowerCase().includes(q) ||
        e.email?.toLowerCase().includes(q) ||
        e.department?.toLowerCase().includes(q) ||
        e.role?.toLowerCase().includes(q) ||
        String(e.id).includes(q)
      );
    }
    if (deptFilter) list = list.filter(e => e.department === deptFilter);

    list.sort((a, b) => {
      let va = a[sortField] ?? '';
      let vb = b[sortField] ?? '';
      if (sortField === 'joinedOn') { va = new Date(va); vb = new Date(vb); }
      else { va = String(va).toLowerCase(); vb = String(vb).toLowerCase(); }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return list;
  }, [employees, search, deptFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
    setPage(1);
  };

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
    if (val) setSearchParams({ search: val }); else setSearchParams({});
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await employeeApi.remove(deleteId);
      addToast('Employee deleted successfully.', 'success');
      setDeleteId(null);
      refresh();
    } catch (err) {
      addToast(err.friendlyMessage || 'Failed to delete.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const thStyle = (field) => ({
    padding: '0.75rem 1rem',
    textAlign: 'left',
    fontSize: '0.75rem',
    fontWeight: 600,
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    cursor: 'pointer',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    background: '#F9FAFB',
  });

  if (loading) return <Spinner center />;
  if (error)   return <ErrorState message={error} onRetry={refresh} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 700, color: '#111827' }}>Employee Directory</h2>
          <p style={{ margin: '0.2rem 0 0', color: '#6B7280', fontSize: '0.875rem' }}>
            {filtered.length} of {employees.length} employee{employees.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => navigate('/add')}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.625rem 1.25rem', borderRadius: '0.625rem',
            background: '#4F46E5', color: '#fff', border: 'none',
            cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600,
            boxShadow: '0 2px 8px rgba(79,70,229,0.35)',
            transition: 'background 0.2s, transform 0.1s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#4338CA'}
          onMouseLeave={e => e.currentTarget.style.background = '#4F46E5'}
        >
          <Plus size={16} /> Add Employee
        </button>
      </div>

      {/* Filters */}
      <div style={{
        background: '#fff', borderRadius: '0.875rem',
        padding: '1rem 1.25rem', boxShadow: '0 1px 6px rgba(0,0,0,0.05)',
        display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center',
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 220px', minWidth: 180 }}>
          <Search size={15} style={{
            position: 'absolute', left: '0.75rem', top: '50%',
            transform: 'translateY(-50%)', color: '#9CA3AF', pointerEvents: 'none',
          }} />
          <input
            value={search}
            onChange={e => handleSearch(e.target.value)}
            placeholder="Search by name, email, department…"
            style={{
              width: '100%', padding: '0.5rem 0.75rem 0.5rem 2.25rem',
              borderRadius: '0.5rem', border: '1px solid #E5E7EB',
              fontSize: '0.875rem', color: '#374151', background: '#F9FAFB',
              outline: 'none', boxSizing: 'border-box',
            }}
            onFocus={e => { e.target.style.borderColor = '#4F46E5'; e.target.style.boxShadow = '0 0 0 3px rgba(79,70,229,0.1)'; }}
            onBlur={e =>  { e.target.style.borderColor = '#E5E7EB';  e.target.style.boxShadow = 'none'; }}
          />
        </div>

        {/* Department filter */}
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <Filter size={14} style={{
            position: 'absolute', left: '0.75rem', top: '50%',
            transform: 'translateY(-50%)', color: '#9CA3AF', pointerEvents: 'none',
          }} />
          <select
            value={deptFilter}
            onChange={e => { setDeptFilter(e.target.value); setPage(1); }}
            style={{
              padding: '0.5rem 0.75rem 0.5rem 2.25rem',
              borderRadius: '0.5rem', border: '1px solid #E5E7EB',
              fontSize: '0.875rem', color: '#374151', background: '#F9FAFB',
              outline: 'none', cursor: 'pointer', appearance: 'none',
              paddingRight: '2rem',
            }}
            onFocus={e => { e.target.style.borderColor = '#4F46E5'; }}
            onBlur={e =>  { e.target.style.borderColor = '#E5E7EB'; }}
          >
            <option value="">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        {(search || deptFilter) && (
          <button
            onClick={() => { setSearch(''); setDeptFilter(''); setSearchParams({}); setPage(1); }}
            style={{
              padding: '0.5rem 0.875rem', borderRadius: '0.5rem',
              border: '1px solid #E5E7EB', background: '#fff',
              color: '#6B7280', cursor: 'pointer', fontSize: '0.8rem',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#F3F4F6'}
            onMouseLeave={e => e.currentTarget.style.background = '#fff'}
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Table */}
      <div style={{
        background: '#fff', borderRadius: '0.875rem',
        boxShadow: '0 1px 6px rgba(0,0,0,0.05)', overflow: 'hidden',
      }}>
        {paginated.length === 0 ? (
          <EmptyState
            title={employees.length === 0 ? 'No employees yet' : 'No results found'}
            description={
              employees.length === 0
                ? 'Start by adding your first employee to the directory.'
                : 'Try adjusting your search or filter criteria.'
            }
            action={
              employees.length === 0 && (
                <button onClick={() => navigate('/add')} style={{
                  padding: '0.625rem 1.25rem', borderRadius: '0.625rem',
                  background: '#4F46E5', color: '#fff', border: 'none',
                  cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600,
                }}>
                  Add First Employee
                </button>
              )
            }
          />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {[
                    { field: 'id',         label: 'ID'          },
                    { field: 'name',       label: 'Employee'    },
                    { field: 'email',      label: 'Email'       },
                    { field: 'department', label: 'Department'  },
                    { field: 'role',       label: 'Designation' },
                    { field: 'joinedOn',   label: 'Joining Date'},
                    { field: null,         label: 'Actions'     },
                  ].map(({ field, label }) => (
                    <th
                      key={label}
                      style={thStyle(field)}
                      onClick={field ? () => handleSort(field) : undefined}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        {label}
                        {field && <SortIcon field={field} sortField={sortField} sortDir={sortDir} />}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((emp, i) => {
                  const avatarBg = getAvatarColor(emp.name);
                  const deptColor = getDepartmentColor(emp.department);
                  return (
                    <tr
                      key={emp.id}
                      style={{
                        borderTop: '1px solid #F3F4F6',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#FAFAFA'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '0.875rem 1rem', color: '#9CA3AF', fontSize: '0.8rem', fontWeight: 500 }}>
                        #{String(emp.id).padStart(4, '0')}
                      </td>
                      <td style={{ padding: '0.875rem 1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{
                            width: 36, height: 36, borderRadius: '50%',
                            background: avatarBg, color: '#fff',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 700, fontSize: '0.8rem', flexShrink: 0,
                          }}>
                            {getInitials(emp.name)}
                          </div>
                          <span style={{ fontWeight: 600, color: '#111827', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
                            {emp.name}
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: '0.875rem 1rem', color: '#6B7280', fontSize: '0.875rem' }}>
                        {emp.email}
                      </td>
                      <td style={{ padding: '0.875rem 1rem' }}>
                        <span style={{
                          padding: '0.25rem 0.75rem', borderRadius: '999px',
                          fontSize: '0.75rem', fontWeight: 600,
                          background: deptColor.bg, color: deptColor.text,
                          whiteSpace: 'nowrap',
                        }}>
                          {emp.department}
                        </span>
                      </td>
                      <td style={{ padding: '0.875rem 1rem', color: '#374151', fontSize: '0.875rem' }}>
                        {emp.role || <span style={{ color: '#D1D5DB' }}>—</span>}
                      </td>
                      <td style={{ padding: '0.875rem 1rem', color: '#6B7280', fontSize: '0.875rem', whiteSpace: 'nowrap' }}>
                        {formatDate(emp.joinedOn)}
                      </td>
                      <td style={{ padding: '0.875rem 1rem' }}>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <ActionBtn icon={Eye}    color="#4F46E5" title="View"   onClick={() => navigate(`/employees/${emp.id}`)} />
                          <ActionBtn icon={Pencil} color="#10B981" title="Edit"   onClick={() => navigate(`/employees/${emp.id}/edit`)} />
                          <ActionBtn icon={Trash2} color="#EF4444" title="Delete" onClick={() => setDeleteId(emp.id)} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{
            padding: '0.875rem 1.25rem',
            borderTop: '1px solid #F3F4F6',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            gap: '0.5rem', flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: '0.8rem', color: '#6B7280' }}>
              Page {page} of {totalPages} · {filtered.length} results
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <PaginationBtn onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
                <ChevronLeft size={15} />
              </PaginationBtn>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(n => n === 1 || n === totalPages || Math.abs(n - page) <= 1)
                .reduce((acc, n, i, arr) => {
                  if (i > 0 && n - arr[i - 1] > 1) acc.push('…');
                  acc.push(n); return acc;
                }, [])
                .map((n, i) =>
                  n === '…' ? (
                    <span key={`ellipsis-${i}`} style={{ padding: '0.375rem 0.5rem', color: '#9CA3AF', fontSize: '0.8rem' }}>…</span>
                  ) : (
                    <PaginationBtn key={n} onClick={() => setPage(n)} active={page === n}>{n}</PaginationBtn>
                  )
                )}
              <PaginationBtn onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                <ChevronRight size={15} />
              </PaginationBtn>
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Employee"
        message="Are you sure you want to permanently delete this employee? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />
    </div>
  );
};

const ActionBtn = ({ icon: Icon, color, title, onClick }) => (
  <button
    onClick={onClick} title={title}
    style={{
      width: 30, height: 30, borderRadius: '0.375rem',
      background: color + '14', border: 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', transition: 'background 0.15s',
    }}
    onMouseEnter={e => e.currentTarget.style.background = color + '28'}
    onMouseLeave={e => e.currentTarget.style.background = color + '14'}
  >
    <Icon size={14} color={color} />
  </button>
);

const PaginationBtn = ({ children, onClick, disabled, active }) => (
  <button onClick={onClick} disabled={disabled} style={{
    minWidth: 32, height: 32,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '0 0.5rem', borderRadius: '0.375rem',
    border: active ? '2px solid #4F46E5' : '1px solid #E5E7EB',
    background: active ? '#EEF2FF' : disabled ? '#F9FAFB' : '#fff',
    color: active ? '#4F46E5' : disabled ? '#D1D5DB' : '#374151',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontSize: '0.8rem', fontWeight: active ? 600 : 400,
    transition: 'all 0.15s',
  }}>
    {children}
  </button>
);

export default EmployeeList;
