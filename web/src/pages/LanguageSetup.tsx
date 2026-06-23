import { useNavigate } from 'react-router-dom';

const cardStyle = {
  background: 'rgba(255,255,255,0.96)',
  borderRadius: 24,
  border: '1px solid rgba(148,163,184,0.18)',
  boxShadow: '0 20px 48px rgba(15,23,42,0.08)',
  padding: 28,
};

const buttonStyle = {
  border: 'none',
  borderRadius: 14,
  padding: '12px 18px',
  fontSize: 14,
  fontWeight: 700,
  color: '#fff',
  cursor: 'pointer',
  background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
  boxShadow: '0 14px 26px rgba(79,70,229,0.24)',
};

const secondaryButtonStyle = {
  ...buttonStyle,
  background: '#0f172a',
  boxShadow: 'none',
};

export default function LanguageSetup() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <section
        style={{
          ...cardStyle,
          background:
            'linear-gradient(135deg, rgba(30,58,138,0.98) 0%, rgba(59,91,219,0.96) 55%, rgba(79,109,255,0.92) 100%)',
          color: '#fff',
        }}
      >
        <p style={{ margin: 0, opacity: 0.78, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Simplified Flow
        </p>
        <h1 style={{ margin: '10px 0 12px', fontSize: 30, lineHeight: 1.1 }}>
          Subjects are managed in one simple flow
        </h1>
        <p style={{ margin: 0, opacity: 0.92, fontSize: 14, lineHeight: 1.8, maxWidth: 760 }}>
          There is no separate language setup to maintain anymore. Add the subjects a class teaches inside syllabus and
          timetable, including custom subjects when needed, and let that same subject list flow into marks and other
          subject-based screens for the current organization and branch.
        </p>
      </section>

      <section style={cardStyle}>
        <div style={{ display: 'grid', gap: 18 }}>
          <div>
            <h2 style={{ margin: 0, color: '#0f172a', fontSize: 20 }}>Keep it simple</h2>
            <p style={{ margin: '8px 0 0', color: '#475569', fontSize: 14, lineHeight: 1.7 }}>
              Subject setup and timetable are the only places staff should manage what is taught. There is no student-wise
              language assignment step in this simplified flow.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" style={buttonStyle} onClick={() => navigate('/subjects')}>
              Open Subject Setup
            </button>
            <button type="button" style={secondaryButtonStyle} onClick={() => navigate('/timetable')}>
              Open Timetable
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
