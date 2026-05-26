import { useState, useEffect } from 'react';
import { useLang } from '../context/LangContext';
import { getCategories } from '../services/categories';

export default function CategoriesPage() {
  const { t } = useLang();
  const [cats, setCats]       = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then(r => setCats(r.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>{t('categoriesTitle')}</h2>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading
          ? <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>{t('loading')}</div>
          : (
            <table>
              <thead><tr><th>#</th><th>{t('name')}</th></tr></thead>
              <tbody>
                {cats.map(c => (
                  <tr key={c.id}>
                    <td style={{ color: '#888' }}>{c.id}</td>
                    <td><span className="tag"><i className="ti ti-tag" style={{ fontSize: 12 }} />{c.name}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
      </div>
    </div>
  );
}
