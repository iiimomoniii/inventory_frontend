import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useLang } from '../context/LangContext';
import { ApiError } from '../api/client';
import { createUser } from '../services/users';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

const ROLES = ['admin', 'user'];

export default function UsersPage() {
  const { t, getErrorMessage } = useLang();
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal]     = useState(false);
  const [toast, setToast]     = useState(null);

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const {
    register,
    handleSubmit,
    reset: resetForm,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({ defaultValues: { username: '', password: '', name: '', role: 'user' } });

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      // TODO: เพิ่ม GET /v1/users endpoint ใน backend
      setUsers([]);
    } catch { setUsers([]); }
    setLoading(false);
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const onSubmit = async (values) => {
    try {
      await createUser(values);
      showToast(t('userCreated'));
      setModal(false);
      resetForm({ username: '', password: '', name: '', role: 'user' });
      loadUsers();
    } catch (e) {
      const msg = e instanceof ApiError ? getErrorMessage(e.data) : e.message;
      setError('root', { message: msg });
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>{t('usersTitle')}</h2>
        <button className="btn btn-primary" onClick={() => { resetForm(); setModal(true); }}>
          <i className="ti ti-plus" style={{ marginRight: 6 }} />{t('addUser')}
        </button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading
          ? <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>{t('loading')}</div>
          : (
            <table>
              <thead>
                <tr><th>#</th><th>{t('username')}</th><th>{t('name')}</th><th>{t('role')}</th></tr>
              </thead>
              <tbody>
                {users.length === 0 && (
                  <tr><td colSpan={4} style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>{t('noUsers')}</td></tr>
                )}
                {users.map(u => (
                  <tr key={u.id}>
                    <td style={{ color: '#888' }}>{u.id}</td>
                    <td style={{ fontWeight: 500 }}>{u.username}</td>
                    <td>{u.name}</td>
                    <td><span className={`badge ${u.role === 'admin' ? 'badge-blue' : 'badge-green'}`}>{u.role}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
      </div>

      {modal && (
        <Modal title={t('addUserTitle')} onClose={() => setModal(false)}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label">{t('username')}</label>
              <input type="text" {...register('username', { required: true })} />
            </div>
            <div className="form-group">
              <label className="form-label">{t('password')}</label>
              <input type="password" placeholder={t('passwordPlaceholder')}
                {...register('password', { required: true, minLength: 6 })} />
            </div>
            <div className="form-group">
              <label className="form-label">{t('name')}</label>
              <input type="text" {...register('name', { required: true })} />
            </div>
            <div className="form-group">
              <label className="form-label">{t('role')}</label>
              <select {...register('role')}>
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            {errors.root && (
              <p style={{ color: '#A32D2D', fontSize: 13, marginBottom: '0.5rem' }}>
                <i className="ti ti-alert-circle" style={{ marginRight: 4 }} />
                {errors.root.message}
              </p>
            )}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <button type="button" className="btn" onClick={() => setModal(false)}>{t('cancel')}</button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>{t('create')}</button>
            </div>
          </form>
        </Modal>
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
