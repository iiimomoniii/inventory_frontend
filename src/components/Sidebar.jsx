import { useLang } from '../context/LangContext';
import { isAdmin } from '../auth/auth';
import LangSelector from './LangSelector';

export default function Sidebar({ page, setPage, onLogout }) {
  const { t } = useLang();
  const admin = isAdmin();

  const nav = [
    { id: 'products',   label: t('products'),   icon: 'ti-box',   show: true },
    { id: 'categories', label: t('categories'), icon: 'ti-tag',   show: true },
    { id: 'users',      label: t('users'),       icon: 'ti-users', show: admin },
  ].filter(n => n.show);

  return (
    <div className="sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '2rem', paddingLeft: 4 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: '#185FA5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <i className="ti ti-package" style={{ fontSize: 16, color: '#E6F1FB' }} />
        </div>
        <span style={{ fontWeight: 500, fontSize: 15 }}>inventory</span>
      </div>

      {nav.map(n => (
        <div key={n.id} className={`nav-item ${page === n.id ? 'active' : ''}`} onClick={() => setPage(n.id)}>
          <i className={`ti ${n.icon}`} />
          {n.label}
        </div>
      ))}

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <LangSelector />
        <div className="nav-item" onClick={onLogout}>
          <i className="ti ti-logout" />{t('signOut')}
        </div>
      </div>
    </div>
  );
}
