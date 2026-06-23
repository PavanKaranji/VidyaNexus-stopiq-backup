import { useEffect, useState } from 'react';

type LoadingOverlayProps = {
  /** Whether to show the overlay */
  visible: boolean;
  /** Primary message, e.g. "Loading timetable…" */
  message?: string;
  /** Secondary hint, e.g. "Please wait while we fetch your data." */
  hint?: string;
};

/**
 * Full-screen blocking loading overlay with animated spinner.
 * Blocks all interactions until loading completes.
 */
export default function LoadingOverlay({
  visible,
  message = 'Loading…',
  hint,
}: LoadingOverlayProps) {
  const [show, setShow] = useState(false);

  // Small delay to avoid flash on fast loads
  useEffect(() => {
    if (!visible) {
      setShow(false);
      return;
    }
    const timer = setTimeout(() => setShow(true), 120);
    return () => clearTimeout(timer);
  }, [visible]);

  if (!show) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255, 255, 255, 0.82)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        animation: 'vn-overlay-fade-in 0.25s ease-out',
      }}
    >
      {/* Spinner */}
      <div
        style={{
          width: 52,
          height: 52,
          border: '4px solid #E5E7EB',
          borderTopColor: '#1E3A8A',
          borderRadius: '50%',
          animation: 'vn-overlay-spin 0.9s linear infinite',
          marginBottom: 20,
        }}
      />

      {/* Message */}
      <p
        style={{
          margin: 0,
          fontSize: 17,
          fontWeight: 700,
          color: '#1F2937',
          textAlign: 'center',
          letterSpacing: '-0.01em',
        }}
      >
        {message}
      </p>

      {/* Hint */}
      {hint && (
        <p
          style={{
            margin: '6px 0 0',
            fontSize: 13,
            fontWeight: 500,
            color: '#6B7280',
            textAlign: 'center',
          }}
        >
          {hint}
        </p>
      )}

      {/* Inline keyframes – only rendered once per mount */}
      <style>{`
        @keyframes vn-overlay-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes vn-overlay-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
