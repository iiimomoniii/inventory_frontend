import { useEffect } from 'react';

export default function Toast({ msg, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className={`toast toast-${type}`}>
      <i className={`ti ti-${type === 'success' ? 'check' : 'x'}`} style={{ marginRight: 6 }} />
      {msg}
    </div>
  );
}
