import { useLang } from '../context/LangContext';

export default function LangSelector() {
  const { lang, changeLang } = useLang();

  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {['en', 'th'].map(l => (
        <button
          key={l}
          onClick={() => changeLang(l)}
          style={{
            padding: '4px 10px',
            fontSize: 12,
            fontWeight: 500,
            borderRadius: 6,
            border: '0.5px solid',
            cursor: 'pointer',
            transition: 'all .15s',
            borderColor: lang === l ? '#185FA5' : '#ddd',
            background:  lang === l ? '#E6F1FB' : '#fff',
            color:       lang === l ? '#185FA5' : '#888',
          }}
        >
          {l === 'en' ? '🇺🇸 EN' : '🇹🇭 TH'}
        </button>
      ))}
    </div>
  );
}
