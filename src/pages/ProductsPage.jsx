import { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useLang } from '../context/LangContext';
import { ApiError } from '../api/client';
import { searchProducts, createProduct, updateProduct, deleteProduct } from '../services/products';
import { getCategories } from '../services/categories';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

export default function ProductsPage() {
  const { t, getErrorMessage } = useLang();
  const [products, setProducts] = useState([]);
  const [cats, setCats]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(null); // null | 'create' | { type: 'edit', id }
  const [toast, setToast]       = useState(null);
  const [search, setSearch]     = useState('');
  const [page, setPage]         = useState(0);
  const [total, setTotal]       = useState(0);
  const pageSize = 10;

  // ─── react-hook-form สำหรับ modal form ─────────────────
  const {
    register,
    handleSubmit,
    reset: resetForm,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({ defaultValues: { name: '', categoryId: '', price: '', stock: '' } });

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const handleError = (e) => {
    const msg = e instanceof ApiError ? getErrorMessage(e.data) : e.message;
    showToast(msg, 'error');
  };

  // ─── Load data ─────────────────────────────────────────
  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const r = await searchProducts({
        page,
        pageSize,
        ...(search ? { name: search } : {}),
      });
      setProducts(r.data?.data || []);
      setTotal(r.data?.totalElements || 0);
    } catch (e) { handleError(e); }
    setLoading(false);
  }, [page, search]);

  useEffect(() => {
    getCategories().then(r => setCats(r.data || [])).catch(() => {});
  }, []);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  // ─── Modal open ────────────────────────────────────────
  const openCreate = () => {
    resetForm({ name: '', categoryId: cats[0]?.id || '', price: '', stock: '' });
    setModal('create');
  };

  const openEdit = (p) => {
    resetForm({ name: p.name, categoryId: p.categoryId, price: p.price, stock: p.stock });
    setModal({ type: 'edit', id: p.id });
  };

  // ─── Submit ────────────────────────────────────────────
  const onSubmit = async (values) => {
    try {
      if (modal === 'create') {
        await createProduct({
          name:       values.name,
          categoryId: Number(values.categoryId),
          price:      Number(values.price),
          stock:      Number(values.stock),
        });
        showToast(t('created'));
      } else {
        await updateProduct(modal.id, {
          price: Number(values.price),
          stock: Number(values.stock),
        });
        showToast(t('updated'));
      }
      setModal(null);
      loadProducts();
    } catch (e) {
      const msg = e instanceof ApiError ? getErrorMessage(e.data) : e.message;
      setError('root', { message: msg });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('deleteConfirm'))) return;
    try {
      await deleteProduct(id);
      showToast(t('deleted'));
      loadProducts();
    } catch (e) { handleError(e); }
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: 18, fontWeight: 500 }}>
          {t('products')}{' '}
          <span style={{ fontSize: 13, fontWeight: 400, color: '#888', marginLeft: 6 }}>{total} items</span>
        </h2>
        <button className="btn btn-primary" onClick={openCreate}>
          <i className="ti ti-plus" style={{ marginRight: 6 }} />{t('addProduct')}
        </button>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div style={{ position: 'relative', maxWidth: 320 }}>
          <i className="ti ti-search" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#888', fontSize: 16 }} />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(0); }}
            style={{ paddingLeft: 34 }}
          />
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading
          ? <div style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>{t('loading')}</div>
          : (
            <table>
              <thead>
                <tr><th>#</th><th>{t('name')}</th><th>{t('category')}</th><th>{t('price')}</th><th>{t('stock')}</th><th>{t('createdBy')}</th><th></th></tr>
              </thead>
              <tbody>
                {products.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>{t('noProducts')}</td></tr>
                )}
                {products.map(p => (
                  <tr key={p.id}>
                    <td style={{ color: '#888' }}>{p.id}</td>
                    <td style={{ fontWeight: 500 }}>{p.name}</td>
                    <td><span className="badge badge-blue">{p.categoryName}</span></td>
                    <td>฿{Number(p.price).toLocaleString()}</td>
                    <td><span className={`badge ${p.stock > 0 ? 'badge-green' : 'badge-red'}`}>{p.stock}</span></td>
                    <td style={{ color: '#888', fontSize: 13 }}>{p.createdBy}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-sm" onClick={() => openEdit(p)}><i className="ti ti-edit" /></button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}><i className="ti ti-trash" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
      </div>

      {totalPages > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: '1rem' }}>
          <button className="btn btn-sm" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
            <i className="ti ti-chevron-left" />
          </button>
          <span style={{ padding: '5px 12px', fontSize: 13, color: '#888' }}>
            {t('page')} {page + 1} / {totalPages}
          </span>
          <button className="btn btn-sm" disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>
            <i className="ti ti-chevron-right" />
          </button>
        </div>
      )}

      {modal && (
        <Modal title={modal === 'create' ? t('addProductTitle') : t('editProductTitle')} onClose={() => setModal(null)}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label">{t('name')}</label>
              <input
                type="text"
                disabled={modal !== 'create'}
                {...register('name', { required: t('name') + ' is required' })}
              />
              {errors.name && <p style={{ color: '#A32D2D', fontSize: 12, marginTop: 4 }}>{errors.name.message}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">{t('category')}</label>
              <select
                disabled={modal !== 'create'}
                {...register('categoryId', { required: true })}
              >
                <option value="">{t('selectCategory')}</option>
                {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">{t('price')} (฿)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  {...register('price', { required: true, min: 0.01 })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t('stock')}</label>
                <input
                  type="number"
                  min="0"
                  {...register('stock', { required: true, min: 0 })}
                />
              </div>
            </div>
            {errors.root && (
              <p style={{ color: '#A32D2D', fontSize: 13, marginBottom: '0.5rem' }}>
                <i className="ti ti-alert-circle" style={{ marginRight: 4 }} />
                {errors.root.message}
              </p>
            )}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <button type="button" className="btn" onClick={() => setModal(null)}>{t('cancel')}</button>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {modal === 'create' ? t('create') : t('saveChanges')}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </div>
  );
}
