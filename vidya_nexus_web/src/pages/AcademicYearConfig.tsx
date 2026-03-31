import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Calendar, TrendingUp, Save } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Card from '../components/Card';
import Toast, { ToastType } from '../components/Toast';
import { AcademicYear } from '../types';
import { useAuth } from '../auth/useAuth';

const currentYear: AcademicYear = {
  id: '1',
  year: '2024-2025',
  phase: 'Mid-Term',
  progress: 55,
  startDate: '2024-09-01',
  endDate: '2025-06-30',
  minAttendance: 75,
  passingMarks: 40,
  autoPromote: true,
  classMapping: {
    'Class 10': 'Class 11',
    'Class 11': 'Class 12'
  }
};

export default function AcademicYearConfig() {
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [year, setYear] = useState<AcademicYear>(currentYear);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [showSimulation, setShowSimulation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canEdit = hasPermission('manageFaculty');

  const handleUpdate = (field: keyof AcademicYear, value: any) => {
    setYear({ ...year, [field]: value });
  };

  const handleSimulate = () => {
    setShowSimulation(true);
    setToast({ message: 'Simulating promotion...', type: 'info' });
  };

  const handleApply = async () => {
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setToast({ message: 'Academic year configuration saved successfully!', type: 'success' });

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error) {
      console.error('Error saving academic year:', error);
      setToast({ message: 'Failed to save configuration', type: 'error' });
    } finally {
      setIsSubmitting(false);
      setShowSimulation(false);
    }
  };

  const phases = [
    { name: 'Enrollment', progress: year.phase === 'Enrollment' ? 100 : year.phase === 'Mid-Term' || year.phase === 'Promotion' ? 100 : year.progress },
    { name: 'Mid-Term', progress: year.phase === 'Mid-Term' ? year.progress : year.phase === 'Promotion' ? 100 : 0 },
    { name: 'Promotion', progress: year.phase === 'Promotion' ? year.progress : 0 }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-6">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        <Breadcrumb items={[
          { label: 'Dashboard', href: '#' },
          { label: 'Academic', href: '#' },
          { label: 'Configure Year' }
        ]} />

        <div className="flex items-center justify-between mt-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Academic Year Configuration</h1>
          {canEdit && (
            <button
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              New Year
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-blue-600" />
                Stage 1: Year Details
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year</label>
                    <input
                      type="text"
                      value={year.year}
                      onChange={(e) => handleUpdate('year', e.target.value)}
                      disabled={!canEdit}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Phase</label>
                    <select
                      value={year.phase}
                      onChange={(e) => handleUpdate('phase', e.target.value)}
                      disabled={!canEdit}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    >
                      <option>Enrollment</option>
                      <option>Mid-Term</option>
                      <option>Promotion</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    <input
                      type="date"
                      value={year.startDate}
                      onChange={(e) => handleUpdate('startDate', e.target.value)}
                      disabled={!canEdit}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                    <input
                      type="date"
                      value={year.endDate}
                      onChange={(e) => handleUpdate('endDate', e.target.value)}
                      disabled={!canEdit}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
                Stage 2: Promotion Rules
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Attendance %
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={year.minAttendance || 75}
                    onChange={(e) => handleUpdate('minAttendance', Number(e.target.value))}
                    disabled={!canEdit}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>0%</span>
                    <span className="font-semibold text-blue-600">{year.minAttendance}%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Passing Marks</label>
                    <input
                      type="number"
                      value={year.passingMarks || 40}
                      onChange={(e) => handleUpdate('passingMarks', Number(e.target.value))}
                      disabled={!canEdit}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                    />
                  </div>

                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={year.autoPromote || false}
                        onChange={(e) => handleUpdate('autoPromote', e.target.checked)}
                        disabled={!canEdit}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm font-medium text-gray-700">Auto-Promote Students</span>
                    </label>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-800">
                    ⚠️ Retention Rules: Students below {year.passingMarks}% marks or below {year.minAttendance}% attendance will be held back.
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Stage 3: Class Mapping</h2>

              <div className="space-y-3">
                {Object.entries(year.classMapping || {}).map(([fromClass, toClass]) => (
                  <div key={fromClass} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <span className="flex-1 font-medium text-gray-700">{fromClass}</span>
                    <span className="text-gray-400">→</span>
                    <span className="flex-1 font-medium text-green-600">{toClass}</span>
                  </div>
                ))}
              </div>

              {canEdit && (
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={handleSimulate}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    Simulate Promotion
                  </button>
                  <button
                    onClick={handleApply}
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Applying...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        Apply Config
                      </>
                    )}
                  </button>
                </div>
              )}
            </Card>

            {showSimulation && (
              <Card className="bg-green-50 border-l-4 border-green-500">
                <h3 className="font-semibold text-green-800 mb-4">Simulation Results</h3>
                <div className="space-y-2 text-sm text-green-700">
                  <p>✓ Estimated promotions: ~200 students</p>
                  <p>✓ Students requiring review: 15</p>
                  <p>✓ Holdbacks: 5 students</p>
                  <p className="mt-4 font-medium">Proceed with applying configuration?</p>
                </div>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Year Progress</h3>

              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-gray-700">Overall Progress</span>
                    <span className="font-bold text-blue-600">{year.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${year.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-4">
                  {phases.map((phase, index) => (
                    <div key={phase.name}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className={`font-medium ${year.phase === phase.name ? 'text-blue-700' : 'text-gray-600'}`}>
                          {phase.name}
                        </span>
                        <span className={`font-semibold ${year.phase === phase.name ? 'text-blue-600' : 'text-gray-500'}`}>
                          {Math.round(phase.progress)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            year.phase === phase.name ? 'bg-blue-600' : 'bg-gray-400'
                          }`}
                          style={{ width: `${phase.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Start Date:</span>
                    <span className="font-medium text-gray-800">
                      {new Date(year.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">End Date:</span>
                    <span className="font-medium text-gray-800">
                      {new Date(year.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Days Remaining:</span>
                    <span className="font-medium text-gray-800">
                      {Math.ceil((new Date(year.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="mt-6 bg-blue-50">
              <h4 className="font-semibold text-blue-800 mb-3 text-sm">Historical Years</h4>
              <div className="space-y-2">
                <button className="w-full text-left p-2 text-sm text-gray-700 hover:bg-white rounded transition-colors">
                  2023-2024
                </button>
                <button className="w-full text-left p-2 text-sm text-gray-700 hover:bg-white rounded transition-colors">
                  2022-2023
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
