import { ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';

export default function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Card className="max-w-lg w-full text-center p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-2xl font-semibold text-gray-900">Access Restricted</h1>
        <p className="mt-3 text-gray-600">
          You do not have the required permissions to view this section. Please switch to a role with higher access or contact
          your administrator.
        </p>
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="rounded-lg bg-blue-600 px-6 py-2 text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Back to Dashboard
          </button>
        </div>
      </Card>
    </div>
  );
}
