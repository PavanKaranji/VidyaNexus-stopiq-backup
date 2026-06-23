import { type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';

const panelStyle: CSSProperties = {
  background: 'rgba(255, 255, 255, 0.96)',
  borderRadius: 24,
  border: '1px solid rgba(148, 163, 184, 0.18)',
  boxShadow: '0 20px 48px rgba(15, 23, 42, 0.08)',
};

const buttonStyle: CSSProperties = {
  border: 'none',
  borderRadius: 14,
  padding: '12px 18px',
  fontSize: 14,
  fontWeight: 700,
  color: '#fff',
  cursor: 'pointer',
};

export default function StudentSubjectConfiguration() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <section
        style={{
          ...panelStyle,
          padding: 28,
          background:
            'linear-gradient(135deg, rgba(30,58,138,0.98) 0%, rgba(59,91,219,0.96) 55%, rgba(79,109,255,0.92) 100%)',
          color: '#fff',
        }}
      >
        <div style={{ display: 'grid', gap: 10, maxWidth: 820 }}>
          <p style={{ margin: 0, opacity: 0.78, fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Simplified Subject Flow
          </p>
          <h1 style={{ margin: 0, fontSize: 30, lineHeight: 1.1 }}>Student-wise language setup is turned off</h1>
          <p style={{ margin: 0, opacity: 0.92, fontSize: 14, lineHeight: 1.8 }}>
            For this MVP, subjects should be managed only through syllabus and timetable. Custom subjects added for a
            class can continue into marks and other subject-based workflows without maintaining separate student-level
            language assignments.
          </p>
        </div>
      </section>

      <section style={{ ...panelStyle, padding: 24, display: 'grid', gap: 18 }}>
        <div>
          <h2 style={{ margin: 0, color: '#0f172a', fontSize: 22 }}>What to use now</h2>
          <p style={{ margin: '8px 0 0', color: '#475569', fontSize: 14, lineHeight: 1.8, maxWidth: 820 }}>
            Keep all subject planning branch-safe at the class level. Add standard or custom subjects in syllabus,
            place them into timetable periods, and the same subject pool can be reused by marks and other academic
            screens without extra per-student configuration.
          </p>
        </div>

        <div
          style={{
            borderRadius: 20,
            border: '1px solid rgba(148, 163, 184, 0.18)',
            background: 'rgba(248,250,252,0.92)',
            padding: 18,
            display: 'grid',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>This screen is intentionally simplified</div>
          <div style={{ color: '#475569', fontSize: 14, lineHeight: 1.8 }}>
            Existing data stays untouched, but new operations should use class subjects only. That keeps branch and
            organization separation cleaner and avoids duplicate subject rules in multiple screens.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            style={{ ...buttonStyle, background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)' }}
            onClick={() => navigate('/subjects')}
          >
            Open Subject Setup
          </button>
          <button
            type="button"
            style={{ ...buttonStyle, background: '#0f172a' }}
            onClick={() => navigate('/timetable')}
          >
            Open Timetable
          </button>
        </div>
      </section>
    </div>
  );
}
