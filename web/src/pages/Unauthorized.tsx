import { ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

export default function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center animate-fade-in">
      <Card className="max-w-lg w-full text-center p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--vn-color-error-50)] text-[var(--vn-color-error-500)]">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-[var(--vn-text-strong)]">Access Restricted</h1>
        <p className="mt-3 text-[var(--vn-text-muted)] text-sm leading-relaxed">
          You do not have the required permissions to view this section. Please switch to a role with higher access or contact
          your administrator.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="vn-btn vn-btn-primary"
          >
            Back to Dashboard
          </button>
        </div>
      </Card>
    </div>
  );
}
