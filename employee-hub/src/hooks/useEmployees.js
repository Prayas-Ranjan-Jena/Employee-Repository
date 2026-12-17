import { useState, useEffect, useCallback } from 'react';
import employeeApi from '../api/employeeApi';

/**
 * Hook to fetch and manage the full employee list.
 * Returns { employees, loading, error, refresh }
 */
export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await employeeApi.getAll();
      setEmployees(res.data);
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to load employees.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return { employees, loading, error, refresh };
};

/**
 * Hook to fetch a single employee by ID.
 */
export const useEmployee = (id) => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  const refresh = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await employeeApi.getById(id);
      setEmployee(res.data);
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to load employee.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { refresh(); }, [refresh]);

  return { employee, loading, error, refresh };
};
