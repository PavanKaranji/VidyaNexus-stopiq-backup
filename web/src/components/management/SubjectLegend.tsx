const SUBJECT_COLORS = [
  { label: 'Mathematics', color: '#4E7CA6' },
  { label: 'Science', color: '#5A8F7B' },
  { label: 'Social', color: '#A67E5B' },
  { label: 'English', color: '#6C5B7B' },
  { label: 'Language-1', color: '#B27C66' },
  { label: 'Language-2', color: '#6E8B74' }
];

export default function SubjectLegend() {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 space-y-3">
      <div>
        <h4 className="text-sm font-semibold text-gray-700">Timetable Subject Palette</h4>
        <p className="text-xs text-gray-500">Consistent color codes applied across student and staff profiles.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {SUBJECT_COLORS.map((subject) => (
          <div key={subject.label} className="flex items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: subject.color }}
            />
            <span className="text-sm text-gray-600">{subject.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
