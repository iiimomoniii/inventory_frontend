import { useForm } from 'react-hook-form';
import { useLang } from '../context/LangContext';
import { loginService } from '../services/auth';
import { ApiError } from '../api/client';
import useAuthStore from '../store/authStore';
import LangSelector from '../components/LangSelector';

export default function LoginPage({ onLogin }) {
  const { t, getErrorMessage } = useLang();
  const { setTokens } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({ defaultValues: { username: '', password: '' } });

  const onSubmit = async (values) => {
    try {
      const data = await loginService(values.username, values.password);
      setTokens(data.accessToken, data.refreshToken);
      onLogin();
    } catch (e) {
      const msg = e instanceof ApiError ? getErrorMessage(e.data) : e.message;
      setError('root', { message: msg });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
      <div style={{ width: 380 }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
          <LangSelector />
        </div>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: '#185FA5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <i className="ti ti-package" style={{ fontSize: 24, color: '#E6F1FB' }} />
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 500 }}>{t('loginTitle')}</h1>
          <p style={{ color: '#888', fontSize: 14, marginTop: 4 }}>{t('loginSubtitle')}</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label">{t('username')}</label>
              <input
                type="text"
                placeholder="admin"
                {...register('username', { required: true })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">{t('password')}</label>
              <input
                type="password"
                placeholder="••••••••"
                {...register('password', { required: true })}
              />
            </div>
            {errors.root && (
              <p style={{ color: '#A32D2D', fontSize: 13, marginBottom: '1rem' }}>
                <i className="ti ti-alert-circle" style={{ marginRight: 4 }} />
                {errors.root.message}
              </p>
            )}
            <button className="btn btn-primary" style={{ width: '100%' }} type="submit" disabled={isSubmitting}>
              {isSubmitting ? t('signingIn') : t('signIn')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
