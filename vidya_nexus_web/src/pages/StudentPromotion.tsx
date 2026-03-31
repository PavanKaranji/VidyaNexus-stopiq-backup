import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import {
  ArrowLeft,
  Search,
  Filter,
  CheckSquare,
  Square,
  UserCheck,
  UserX,
  Download,
  Mail,
  X,
  AlertTriangle,
  CheckCircle,
  Award,
} from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Card from '../components/Card';
import Toast, { ToastType } from '../components/Toast';
import { studentService, promotionService, StudentRecord, Promotion } from '../lib/mockApi';
import { getPromotionActionColor, downloadCSV, classNames } from '../lib/utils';
import { useAuth } from '../auth/useAuth';

interface PromotionColumn {
  id: string;
  title: string;
  color: string;
  action: string;
}

interface StudentCard extends StudentRecord {
  cumulative_gpa?: number;
  attendance_percentage?: number;
  fee_clear_status?: boolean;
}

const defaultColumns: PromotionColumn[] = [
  { id: 'current', title: 'Current Year', color: 'bg-blue-100 border-blue-300', action: 'current' },
  { id: 'promoted', title: 'Promoted', color: 'bg-teal-100 border-teal-300', action: 'promoted' },
  { id: 'held_back', title: 'Held Back', color: 'bg-red-100 border-red-300', action: 'held_back' },
];

export default function StudentPromotion() {
  const navigate = useNavigate();
  const { hasPermission, user } = useAuth();
  const [columns, setColumns] = useState<PromotionColumn[]>(defaultColumns);
  const [students, setStudents] = useState<Record<string, StudentCard[]>>({
    current: [],
    promoted: [],
    held_back: [],
  });
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [filterGPA, setFilterGPA] = useState({ min: 0, max: 10 });
  const [selectedStudent, setSelectedStudent] = useState<StudentCard | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const canEdit = hasPermission('manageFaculty');
  const currentYear = '2024-2025';
  const nextYear = '2025-2026';

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const allStudents = await studentService.getAll();
      const mockStudentsWithGrades = allStudents.map((s) => ({
        ...s,
        cumulative_gpa: Math.random() * 4 + 6,
        attendance_percentage: Math.random() * 20 + 75,
        fee_clear_status: Math.random() > 0.3,
      }));

      setStudents({
        current: mockStudentsWithGrades,
        promoted: [],
        held_back: [],
      });
    } catch (error) {
      setToast({ message: 'Failed to load students', type: 'error' });
    }
  };

  const handleDragEnd = (result: DropResult) => {
    if (!canEdit) return;
    if (!result.destination) return;

    const { source, destination, draggableId } = result;

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const sourceColumn = students[source.droppableId];
    const destColumn = students[destination.droppableId];
    const draggedStudent = sourceColumn.find((s) => s.id === draggableId);

    if (!draggedStudent) return;

    if (destination.droppableId === 'promoted') {
      const issues = validatePromotion(draggedStudent);
      if (issues.length > 0) {
        setToast({
          message: `Cannot promote: ${issues.join(', ')}`,
          type: 'warning',
        });
        return;
      }
    }

    const newSourceColumn = [...sourceColumn];
    newSourceColumn.splice(source.index, 1);

    const newDestColumn = [...destColumn];
    newDestColumn.splice(destination.index, 0, draggedStudent);

    setStudents({
      ...students,
      [source.droppableId]: newSourceColumn,
      [destination.droppableId]: newDestColumn,
    });

    setToast({ message: `Student moved to ${destination.droppableId}`, type: 'success' });
  };

  const validatePromotion = (student: StudentCard): string[] => {
    const issues: string[] = [];

    if ((student.cumulative_gpa || 0) < 4.0) {
      issues.push('GPA below 4.0');
    }

    if ((student.attendance_percentage || 0) < 75) {
      issues.push('Attendance below 75%');
    }

    if (!student.fee_clear_status) {
      issues.push('Fees not cleared');
    }

    return issues;
  };

  const toggleStudentSelection = (studentId: string) => {
    const newSelection = new Set(selectedStudents);
    if (newSelection.has(studentId)) {
      newSelection.delete(studentId);
    } else {
      newSelection.add(studentId);
    }
    setSelectedStudents(newSelection);
  };

  const selectAllInColumn = (columnId: string) => {
    const columnStudents = students[columnId];
    const newSelection = new Set(selectedStudents);

    const allSelected = columnStudents.every((s) => selectedStudents.has(s.id!));

    if (allSelected) {
      columnStudents.forEach((s) => newSelection.delete(s.id!));
    } else {
      columnStudents.forEach((s) => newSelection.add(s.id!));
    }

    setSelectedStudents(newSelection);
  };

  const handleBulkPromotion = () => {
    if (selectedStudents.size === 0) {
      setToast({ message: 'No students selected', type: 'warning' });
      return;
    }
    setShowConfirmation(true);
  };

  const confirmBulkPromotion = async () => {
    setIsProcessing(true);
    setShowConfirmation(false);

    try {
      const selectedIds = Array.from(selectedStudents);
      const studentsToPromote = selectedIds
        .map((id) => {
          for (const columnStudents of Object.values(students)) {
            const found = columnStudents.find((s) => s.id === id);
            if (found) return found;
          }
          return null;
        })
        .filter(Boolean) as StudentCard[];

      const promotions: Promotion[] = studentsToPromote.map((s) => ({
        student_id: s.id!,
        from_class: s.class,
        from_section: s.section,
        to_class: getNextClass(s.class),
        to_section: s.section,
        from_year: currentYear,
        to_year: nextYear,
        action: 'promoted',
        cumulative_gpa: s.cumulative_gpa,
        attendance_percentage: s.attendance_percentage,
        passing_status: true,
        fee_clear_status: s.fee_clear_status,
        processed_by: user?.id ?? 'local-user',
        audit_log: {
          timestamp: new Date().toISOString(),
          user: user?.role,
          bulk_action: true,
        },
      }));

      await promotionService.bulkCreate(promotions);

      const newCurrentColumn = students.current.filter((s) => !selectedIds.includes(s.id!));
      const newPromotedColumn = [
        ...students.promoted,
        ...studentsToPromote.map((s) => ({ ...s, class: getNextClass(s.class) })),
      ];

      setStudents({
        ...students,
        current: newCurrentColumn,
        promoted: newPromotedColumn,
      });

      setSelectedStudents(new Set());
      setShowConfetti(true);
      setToast({ message: `${promotions.length} students promoted successfully!`, type: 'success' });

      setTimeout(() => setShowConfetti(false), 5000);
    } catch (error) {
      setToast({ message: 'Failed to process promotions', type: 'error' });
    } finally {
      setIsProcessing(false);
    }
  };

  const getNextClass = (currentClass: string): string => {
    const classNum = parseInt(currentClass);
    if (isNaN(classNum)) return currentClass;
    return classNum < 12 ? String(classNum + 1) : 'Alumni';
  };

  const exportPromotions = () => {
    const allPromotions = [
      ...students.promoted.map((s) => ({
        student_id: s.student_id,
        name: s.full_name,
        from_class: s.class,
        to_class: getNextClass(s.class),
        action: 'Promoted',
        gpa: s.cumulative_gpa?.toFixed(2),
        attendance: `${s.attendance_percentage?.toFixed(1)}%`,
        fees_cleared: s.fee_clear_status ? 'Yes' : 'No',
      })),
      ...students.held_back.map((s) => ({
        student_id: s.student_id,
        name: s.full_name,
        from_class: s.class,
        to_class: s.class,
        action: 'Held Back',
        gpa: s.cumulative_gpa?.toFixed(2),
        attendance: `${s.attendance_percentage?.toFixed(1)}%`,
        fees_cleared: s.fee_clear_status ? 'Yes' : 'No',
      })),
    ];

    downloadCSV(allPromotions, `promotions_${currentYear}_${Date.now()}.csv`);
    setToast({ message: 'Promotions exported successfully', type: 'success' });
  };

  const filteredStudents = Object.entries(students).reduce((acc, [columnId, columnStudents]) => {
    acc[columnId] = columnStudents.filter((student) => {
      const matchesSearch =
        !searchQuery ||
        student.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.student_id?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesClass = !filterClass || student.class === filterClass;

      const matchesGPA =
        !student.cumulative_gpa ||
        (student.cumulative_gpa >= filterGPA.min && student.cumulative_gpa <= filterGPA.max);

      return matchesSearch && matchesClass && matchesGPA;
    });
    return acc;
  }, {} as Record<string, StudentCard[]>);

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-6">
      <div className="max-w-[1800px] mx-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>

        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '#' },
            { label: 'Students', href: '#' },
            { label: 'Promotion Management' },
          ]}
        />

        <div className="flex items-center justify-between mt-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Student Promotion Management</h1>
            <p className="text-gray-600 mt-1">
              Academic Year: {currentYear} → {nextYear}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={exportPromotions}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </button>

            <button
              onClick={handleBulkPromotion}
              disabled={selectedStudents.size === 0 || !canEdit}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#FD7E14] to-[#FF9F3F] px-6 py-2 text-white shadow-sm transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <UserCheck className="w-4 h-4" />
              Promote Selected ({selectedStudents.size})
            </button>
          </div>
        </div>

        <Card className="mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search students by name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={classNames(
                'flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors',
                showFilters
                  ? 'bg-[#E7F1FF] border-[#0B62FF33] text-[#0B62FF] shadow-sm'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              )}
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                <select
                  value={filterClass}
                  onChange={(e) => setFilterClass(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Classes</option>
                  {[...Array(12)].map((_, i) => (
                    <option key={i + 1} value={String(i + 1)}>
                      Class {i + 1}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min GPA</label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  value={filterGPA.min}
                  onChange={(e) => setFilterGPA({ ...filterGPA, min: parseFloat(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max GPA</label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  value={filterGPA.max}
                  onChange={(e) => setFilterGPA({ ...filterGPA, max: parseFloat(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}
        </Card>

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {columns.map((column) => (
              <div key={column.id} className="flex flex-col">
                <div className={classNames('p-4 rounded-t-lg border-2', column.color)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-gray-800">{column.title}</h3>
                      <span className="px-2 py-1 bg-white rounded-full text-sm font-semibold">
                        {filteredStudents[column.id]?.length || 0}
                      </span>
                    </div>

                    <button
                      onClick={() => selectAllInColumn(column.id)}
                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      Select All
                    </button>
                  </div>
                </div>

                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={classNames(
                        'flex-1 p-4 bg-gray-100 rounded-b-lg border-2 border-t-0 min-h-[600px] transition-colors',
                        snapshot.isDraggingOver ? 'bg-blue-50 border-blue-300' : 'border-gray-200'
                      )}
                    >
                      <div className="space-y-3">
                        {filteredStudents[column.id]?.map((student, index) => (
                          <Draggable
                            key={student.id}
                            draggableId={student.id!}
                            index={index}
                            isDragDisabled={!canEdit}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={classNames(
                                  'bg-white rounded-lg p-4 border-2 shadow-sm transition-all cursor-pointer',
                                  snapshot.isDragging
                                    ? 'border-blue-400 shadow-lg rotate-2'
                                    : 'border-gray-200 hover:border-blue-300 hover:shadow-md',
                                  selectedStudents.has(student.id!) ? 'ring-2 ring-orange-400' : ''
                                )}
                                onClick={() => setSelectedStudent(student)}
                              >
                                <div className="flex items-start gap-3">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleStudentSelection(student.id!);
                                    }}
                                    className="mt-1"
                                  >
                                    {selectedStudents.has(student.id!) ? (
                                      <CheckSquare className="w-5 h-5 text-orange-500" />
                                    ) : (
                                      <Square className="w-5 h-5 text-gray-400" />
                                    )}
                                  </button>

                                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                                    {student.photo_url ? (
                                      <img
                                        src={student.photo_url}
                                        alt={student.full_name}
                                        className="w-full h-full object-cover"
                                      />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold">
                                        {student.full_name.charAt(0)}
                                      </div>
                                    )}
                                  </div>

                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-gray-800 truncate">{student.full_name}</h4>
                                    <p className="text-sm text-gray-600">
                                      Class {student.class}
                                      {student.section && `-${student.section}`}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                      <span
                                        className={classNames(
                                          'text-xs font-medium px-2 py-1 rounded',
                                          (student.cumulative_gpa || 0) >= 7
                                            ? 'bg-teal-100 text-teal-800'
                                            : (student.cumulative_gpa || 0) >= 4
                                            ? 'bg-amber-100 text-amber-800'
                                            : 'bg-red-100 text-red-800'
                                        )}
                                      >
                                        GPA: {student.cumulative_gpa?.toFixed(1)}
                                      </span>

                                      {student.fee_clear_status ? (
                                        <CheckCircle className="w-4 h-4 text-teal-500" title="Fees Cleared" />
                                      ) : (
                                        <AlertTriangle className="w-4 h-4 text-red-500" title="Fees Pending" />
                                      )}

                                      {student.scholarship_type && (
                                        <Award className="w-4 h-4 text-amber-500" title="Scholarship" />
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>

                      {filteredStudents[column.id]?.length === 0 && (
                        <div className="text-center py-12 text-gray-400">
                          <p>No students in this category</p>
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>

        {selectedStudent && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
            <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
                    {selectedStudent.photo_url ? (
                      <img
                        src={selectedStudent.photo_url}
                        alt={selectedStudent.full_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-500 text-2xl font-bold">
                        {selectedStudent.full_name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedStudent.full_name}</h2>
                    <p className="text-gray-600">
                      {selectedStudent.student_id} • Class {selectedStudent.class}
                      {selectedStudent.section && `-${selectedStudent.section}`}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Academic Performance</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cumulative GPA:</span>
                      <span className="font-semibold">{selectedStudent.cumulative_gpa?.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Attendance:</span>
                      <span className="font-semibold">{selectedStudent.attendance_percentage?.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Fee Status</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span
                        className={classNames(
                          'font-semibold',
                          selectedStudent.fee_clear_status ? 'text-teal-600' : 'text-red-600'
                        )}
                      >
                        {selectedStudent.fee_clear_status ? 'Cleared' : 'Pending'}
                      </span>
                    </div>
                    {selectedStudent.scholarship_type && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Scholarship:</span>
                        <span className="font-semibold">{selectedStudent.scholarship_type}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="col-span-2">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Contact Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Parent:</span>
                      <span className="font-semibold">{selectedStudent.parent_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-semibold">{selectedStudent.parent_phone}</span>
                    </div>
                    {selectedStudent.parent_email && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Email:</span>
                        <span className="font-semibold">{selectedStudent.parent_email}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Promotion Checks</h3>
                <div className="space-y-2">
                  {validatePromotion(selectedStudent).length === 0 ? (
                    <div className="flex items-center gap-2 text-teal-600">
                      <CheckCircle className="w-5 h-5" />
                      <span>Eligible for promotion</span>
                    </div>
                  ) : (
                    validatePromotion(selectedStudent).map((issue, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-red-600">
                        <AlertTriangle className="w-5 h-5" />
                        <span>{issue}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {canEdit && (
                <div className="mt-6 flex gap-3">
                  <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Mail className="w-4 h-4" />
                    Message Parent
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    View History
                  </button>
                </div>
              )}
            </Card>
          </div>
        )}

        {showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
            <Card className="max-w-lg w-full">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Confirm Bulk Promotion</h2>
              <p className="text-gray-600 mb-6">
                You are about to promote <span className="font-bold">{selectedStudents.size} students</span> from{' '}
                {currentYear} to {nextYear}.
              </p>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-800 mb-2">Summary:</h3>
                <ul className="space-y-1 text-sm text-blue-700">
                  <li>• Students will be moved to promoted category</li>
                  <li>• Parent notification emails will be sent</li>
                  <li>• Audit log will be created</li>
                  <li>• This action can be reverted if needed</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmation(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmBulkPromotion}
                  disabled={isProcessing}
                  className="flex-1 rounded-lg bg-gradient-to-r from-[#FD7E14] to-[#FF9F3F] px-4 py-2 text-white shadow-sm transition-transform hover:scale-105 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    'Confirm Promotion'
                  )}
                </button>
              </div>
            </Card>
          </div>
        )}

        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
            <div className="text-6xl animate-bounce">🎉</div>
          </div>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
