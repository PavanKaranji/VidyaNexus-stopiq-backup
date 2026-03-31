import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ArrowLeft, Save, QrCode, User, Briefcase, Shield } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import FormField, { Input, Select, Textarea } from '../components/FormField';
import FileUpload from '../components/FileUpload';
import Card from '../components/Card';
import Toast, { ToastType } from '../components/Toast';
import { StaffFormData } from '../types';
import { staffService } from '../lib/mockApi';
import { useAuth } from '../auth/useAuth';

const staffRoleOptions = [
  { value: 'lab-instructor', label: 'Lab Instructor' },
  { value: 'non-teaching', label: 'Non-Teaching' },
  { value: 'accountant', label: 'Accountant' },
  { value: 'management-head', label: 'Management Head' },
  { value: 'principal', label: 'Principal' }
];

const schema = yup.object({
  name: yup.string().required('Name is required'),
  dob: yup.string().required('Date of birth is required'),
  gender: yup.string().required('Gender is required'),
  role: yup
    .string()
    .oneOf(staffRoleOptions.map((option) => option.value), 'Select a valid role')
    .required('Role is required'),
  department: yup.string().required('Department is required'),
  joiningDate: yup.string().required('Joining date is required'),
  designation: yup.string().required('Designation is required'),
  employeeCode: yup.string().required('Employee code is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().matches(/^\d{10}$/, 'Phone must be 10 digits').required('Phone is required'),
  address: yup.string().required('Address is required')
});

const permissions = [
  'Add Students',
  'Edit Students',
  'Manage Fees',
  'View Reports',
  'Manage Timetable',
  'Manage Holidays',
  'Add Staff',
  'System Administration'
];

export default function AddStaff() {
  const navigate = useNavigate();
  const { hasPermission } = useAuth();
  const [currentTab, setCurrentTab] = useState<'personal' | 'professional' | 'access'>('personal');
  const [photo, setPhoto] = useState<File | string | null>(null);
  const [qualifications, setQualifications] = useState<string[]>([]);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [staffId, setStaffId] = useState<string>('');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canEdit = hasPermission('manageFaculty');
  const isPrincipal = canEdit;

  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      role: staffRoleOptions[0]?.value ?? 'lab-instructor'
    }
  });

  const watchedValues = watch();
  const selectedRoleLabel = staffRoleOptions.find((option) => option.value === watchedValues.role)?.label;

  useEffect(() => {
    const generatedId = `STF${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;
    setStaffId(generatedId);
    generateQRCode(generatedId);
  }, []);

  const generateQRCode = (id: string) => {
    const qrData = `STAFF:${id}:${watchedValues.name || 'New Staff'}`;
    setQrCodeUrl(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`);
  };

  const handleAddQualification = (qual: string) => {
    if (qual && !qualifications.includes(qual)) {
      setQualifications([...qualifications, qual]);
    }
  };

  const handleRemoveQualification = (qual: string) => {
    setQualifications(qualifications.filter(q => q !== qual));
  };

  const togglePermission = (permission: string) => {
    if (selectedPermissions.includes(permission)) {
      setSelectedPermissions(selectedPermissions.filter(p => p !== permission));
    } else {
      setSelectedPermissions([...selectedPermissions, permission]);
    }
  };

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);

    try {
      await staffService.create({
        full_name: data.name,
        department: data.department,
        role: mapToSystemRole(data.role),
        email: data.email,
        staff_id: staffId,
      });

      setToast({ message: 'Staff member added successfully!', type: 'success' });

      setTimeout(() => {
        navigate('/staff');
      }, 2000);
    } catch (error) {
      console.error('Error adding staff:', error);
      setToast({
        message: error instanceof Error ? error.message : 'Failed to add staff member. Please try again.',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    { id: 'personal', label: 'Personal', icon: User },
    { id: 'professional', label: 'Professional', icon: Briefcase },
    { id: 'access', label: 'Access', icon: Shield }
  ];

  const mapToSystemRole = (roleValue: StaffFormData['role']) => {
    switch (roleValue) {
      case 'lab-instructor':
        return 'LabInstructor';
      case 'non-teaching':
        return 'NonTeachingStaff';
      case 'accountant':
        return 'Accountant';
      case 'management-head':
        return 'ManagementHead';
      case 'principal':
        return 'Principal';
      default:
        return 'NonTeachingStaff';
    }
  };

  if (!canEdit) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] p-6">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>
          <Card>
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Restricted</h2>
              <p className="text-gray-600">You don't have permission to add staff members.</p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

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
          { label: 'Staff', href: '#' },
          { label: 'Add Staff' }
        ]} />

        <div className="flex items-center justify-between mt-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Add New Staff Member</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <div className="flex border-b border-gray-200 mb-6">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setCurrentTab(tab.id as any)}
                      className={`
                        flex items-center gap-2 px-6 py-3 font-medium transition-all
                        ${currentTab === tab.id
                          ? 'text-purple-600 border-b-2 border-purple-600'
                          : 'text-gray-600 hover:text-purple-600'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {currentTab === 'personal' && (
                  <div className="space-y-4 animate-fade-in">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h2>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Staff Photo
                      </label>
                      <FileUpload
                        accept="image/*"
                        maxSize={2}
                        preview
                        onFileSelect={setPhoto}
                        currentFile={photo}
                        label="Upload Photo"
                      />
                    </div>

                    <FormField label="Full Name" required error={errors.name?.message}>
                      <Input {...register('name')} error={!!errors.name} placeholder="Enter full name" />
                    </FormField>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField label="Date of Birth" required error={errors.dob?.message}>
                        <Input {...register('dob')} type="date" error={!!errors.dob} />
                      </FormField>

                      <FormField label="Gender" required error={errors.gender?.message}>
                        <Select
                          {...register('gender')}
                          error={!!errors.gender}
                          options={[
                            { value: 'male', label: 'Male' },
                            { value: 'female', label: 'Female' },
                            { value: 'other', label: 'Other' }
                          ]}
                        />
                      </FormField>
                    </div>
                  </div>
                )}

                {currentTab === 'professional' && (
                  <div className="space-y-4 animate-fade-in">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Professional Details</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField label="Role" required error={errors.role?.message}>
                        <Select
                          {...register('role')}
                          error={!!errors.role}
                          options={staffRoleOptions}
                        />
                      </FormField>

                      <FormField label="Department" required error={errors.department?.message}>
                        <Select
                          {...register('department')}
                          error={!!errors.department}
                          options={[
                            { value: 'mathematics', label: 'Mathematics' },
                            { value: 'science', label: 'Science' },
                            { value: 'english', label: 'English' },
                            { value: 'administration', label: 'Administration' },
                            { value: 'sports', label: 'Sports' }
                          ]}
                        />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField label="Joining Date" required error={errors.joiningDate?.message}>
                        <Input {...register('joiningDate')} type="date" error={!!errors.joiningDate} />
                      </FormField>

                      <FormField label="Designation" required error={errors.designation?.message}>
                        <Input {...register('designation')} error={!!errors.designation} placeholder="e.g., Senior Lab Instructor" />
                      </FormField>
                    </div>

                    <FormField label="Employee Code" required error={errors.employeeCode?.message}>
                      <Input {...register('employeeCode')} error={!!errors.employeeCode} placeholder="e.g., EMP2025001" />
                    </FormField>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Qualifications
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          type="text"
                          placeholder="Add qualification"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddQualification((e.target as HTMLInputElement).value);
                              (e.target as HTMLInputElement).value = '';
                            }
                          }}
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {qualifications.map((qual, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                          >
                            <span>{qual}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveQualification(qual)}
                              className="hover:text-purple-900"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {currentTab === 'access' && (
                  <div className="space-y-4 animate-fade-in">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact & Access</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField label="Email" required error={errors.email?.message}>
                        <Input {...register('email')} type="email" error={!!errors.email} placeholder="email@example.com" />
                      </FormField>

                      <FormField label="Phone" required error={errors.phone?.message}>
                        <Input {...register('phone')} error={!!errors.phone} placeholder="10-digit number" maxLength={10} />
                      </FormField>
                    </div>

                    <FormField label="Address" required error={errors.address?.message}>
                      <Textarea {...register('address')} error={!!errors.address} placeholder="Enter complete address" />
                    </FormField>

                    <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <h3 className="text-sm font-semibold text-purple-800 mb-3 flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        System Permissions
                        {!isPrincipal && (
                          <span className="text-xs font-normal text-purple-600">(Contact Principal for higher permissions)</span>
                        )}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {permissions.map((permission) => (
                          <div key={permission} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={permission}
                              checked={selectedPermissions.includes(permission)}
                              onChange={() => togglePermission(permission)}
                              disabled={!isPrincipal && ['System Administration', 'Add Staff'].includes(permission)}
                              className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 disabled:opacity-50"
                            />
                            <label
                              htmlFor={permission}
                              className={`text-sm ${selectedPermissions.includes(permission) ? 'text-purple-800 font-medium' : 'text-gray-700'}`}
                            >
                              {permission}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-2 rounded-lg bg-gradient-to-r from-[#6F42C1] to-[#8A5FD9] text-white shadow-sm transition-transform hover:scale-105 disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        Save Staff Member
                      </>
                    )}
                  </button>
                </div>
              </form>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-6 bg-gradient-to-br from-purple-50 to-white">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-purple-600" />
                Staff Summary
              </h3>

              <div className="space-y-4">
                {photo && (
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gray-100 ring-4 ring-purple-100">
                    <img
                      src={typeof photo === 'string' ? photo : URL.createObjectURL(photo)}
                      alt="Staff"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="text-center">
                  <h4 className="text-xl font-bold text-gray-800">
                    {watchedValues.name || 'Staff Name'}
                  </h4>
                  {watchedValues.designation && (
                    <p className="text-sm text-gray-600 mt-1">{watchedValues.designation}</p>
                  )}
                  {watchedValues.department && (
                    <p className="text-sm text-purple-600 font-medium mt-1 capitalize">{watchedValues.department}</p>
                  )}
                  {selectedRoleLabel && (
                    <p className="text-xs text-purple-500 font-semibold mt-1">{selectedRoleLabel}</p>
                  )}
                </div>

                <div className="p-3 bg-white rounded-lg border border-purple-200">
                  <p className="text-xs text-gray-600 mb-1">Staff ID</p>
                  <p className="text-lg font-bold text-purple-600">{staffId}</p>
                </div>

                {qrCodeUrl && (
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-700 mb-2 flex items-center justify-center gap-2">
                      <QrCode className="w-4 h-4 text-purple-600" />
                      Staff Badge QR Code
                    </p>
                    <div className="p-4 bg-white rounded-lg border-2 border-purple-200 inline-block">
                      <img src={qrCodeUrl} alt="QR Code" className="w-40 h-40" />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Scan for quick access</p>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
                  {watchedValues.email && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="font-medium text-gray-800 truncate ml-2">{watchedValues.email}</span>
                    </div>
                  )}
                  {watchedValues.phone && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="font-medium text-gray-800">{watchedValues.phone}</span>
                    </div>
                  )}
                  {qualifications.length > 0 && (
                    <div>
                      <span className="text-gray-600">Qualifications:</span>
                      <p className="text-xs text-gray-700 mt-1">{qualifications.join(', ')}</p>
                    </div>
                  )}
                  {selectedPermissions.length > 0 && (
                    <div>
                      <span className="text-gray-600">Permissions:</span>
                      <p className="text-xs text-purple-700 mt-1">{selectedPermissions.length} assigned</p>
                    </div>
                  )}
                </div>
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
