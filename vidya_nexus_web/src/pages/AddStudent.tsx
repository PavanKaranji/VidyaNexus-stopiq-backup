import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import Stepper, { Step } from '../components/Stepper';
import FormField, { Input, Select, Textarea } from '../components/FormField';
import FileUpload from '../components/FileUpload';
import Card from '../components/Card';
import Toast, { ToastType } from '../components/Toast';
import { StudentFormData } from '../types';
import { studentStep1ValidationSchema, studentStep2ValidationSchema, studentStep3ValidationSchema, studentValidationSchema } from '../lib/validationSchemas';
import { studentService, uploadFile } from '../lib/mockApi';
import { generateStudentId, saveDraft, loadDraft, clearDraft, compressImage } from '../lib/utils';
import { useAuth } from '../auth/useAuth';

const steps: Step[] = [
  { label: 'Personal Info', description: 'Basic details' },
  { label: 'Academic Details', description: 'Class & admission' },
  { label: 'Contact', description: 'Parent & address' }
];


export default function AddStudent() {
  const navigate = useNavigate();
  const { hasPermission, user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<StudentFormData>>({
    isGuardianSameAsParent: true,
    photoConsent: false,
    dataConsent: false
  });
  const [photo, setPhoto] = useState<File | string | null>(null);
  const [documents, setDocuments] = useState<File[]>([]);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const canEdit = hasPermission('manageFaculty');
  const draftKey = user?.id ?? 'guest';


  const { register, handleSubmit, formState: { errors }, watch, setValue, clearErrors } = useForm({
    defaultValues: {
      isGuardianSameAsParent: true,
      photoConsent: false,
      dataConsent: false
    },
    mode: 'onChange'
  });

  const watchedValues = watch();
  const isGuardianSameAsParent = watch('isGuardianSameAsParent');
  const feeCategory = watch('feeCategory');

  useEffect(() => {
    const draft = loadDraft(draftKey, 'add_student');
    if (draft) {
      setFormData(draft.data as Partial<StudentFormData>);
      setLastSaved(new Date(draft.timestamp));
      setToast({ message: 'Draft restored', type: 'info' });
    }
  }, [draftKey]);

  useEffect(() => {
    const interval = setInterval(() => {
      const merged = { ...formData, ...watchedValues };
      setFormData(merged);
      saveDraft(draftKey, 'add_student', merged);
      setLastSaved(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, [watchedValues, formData, draftKey]);


  const handleNext = async () => {
    const currentData = watch();

    // Validate only fields for current step
    let fieldsToValidate: { field: string; label: string }[] = [];

    switch (currentStep) {
      case 0:
        fieldsToValidate = [
          { field: 'fullName', label: 'Full Name' },
          { field: 'dob', label: 'Date of Birth' },
          { field: 'gender', label: 'Gender' },
          { field: 'bloodGroup', label: 'Blood Group' },
          { field: 'category', label: 'Category' }
        ];
        break;
      case 1:
        fieldsToValidate = [
          { field: 'class', label: 'Class' },
          { field: 'section', label: 'Section' },
          { field: 'rollNo', label: 'Roll Number' },
          { field: 'admissionDate', label: 'Admission Date' },
          { field: 'admissionType', label: 'Admission Type' }
        ];
        break;
      case 2:
        fieldsToValidate = [
          { field: 'parentName', label: 'Parent Name' },
          { field: 'parentPhone', label: 'Parent Phone' },
          { field: 'emergencyContactName', label: 'Emergency Contact Name' },
          { field: 'emergencyContactPhone', label: 'Emergency Contact Phone' },
          { field: 'emergencyContactRelation', label: 'Emergency Contact Relation' },
          { field: 'addressLine1', label: 'Address' },
          { field: 'city', label: 'City' },
          { field: 'state', label: 'State' },
          { field: 'pincode', label: 'Pincode' }
        ];
        break;
    }

    // Check if required fields are filled
    const missingFields = fieldsToValidate.filter(({ field }) => {
      const value = currentData[field as keyof typeof currentData];

      // For all fields, check if they have a value
      if (value === undefined || value === null || value === '') {
        return true;
      }

      // Check for empty strings after trimming
      if (typeof value === 'string' && value.trim() === '') {
        return true;
      }

      return false;
    });

    if (missingFields.length > 0) {
      setToast({
        message: `Please fill all required fields: ${missingFields.map(f => f.label).join(', ')}`,
        type: 'error'
      });
      return;
    }

    // Merge current data with form data
    setFormData(prev => ({ ...prev, ...currentData }));

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setToast({ message: 'Progress saved! Moving to next step', type: 'success' });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinalSubmit = handleSubmit(async (data) => {
    setIsSubmitting(true);
    setUploadProgress(10);

    try {
      let photoUrl = '';
      let documentUrls: string[] = [];

      if (photo && typeof photo !== 'string') {
        setUploadProgress(30);
        const compressed = await compressImage(photo);
        const uploadResult = await uploadFile(
          'student-photos',
          `${Date.now()}_${compressed.name}`,
          compressed
        );
        photoUrl = uploadResult.url;
      }

      setUploadProgress(50);

      if (documents.length > 0) {
        const uploads = documents.map((doc, idx) =>
          uploadFile('student-documents', `${Date.now()}_${idx}_${doc.name}`, doc)
        );
        const results = await Promise.all(uploads);
        documentUrls = results.map(r => r.url);
      }

      setUploadProgress(70);

      const studentData = {
        full_name: data.fullName,
        class: data.class,
        section: data.section,
        email: data.parentEmail,
        guardian_name: data.parentName,
        admission_no: generateStudentId(),
        enrollment_date: data.admissionDate,
        photo_url: photoUrl || undefined,
        document_urls: documentUrls,
      };

      setUploadProgress(90);

      await studentService.create(studentData);

      setUploadProgress(100);
      clearDraft(draftKey, 'add_student');
      setToast({ message: 'Student added successfully!', type: 'success' });

      setTimeout(() => {
        navigate('/students');
      }, 1500);
    } catch (error) {
      console.error('Error adding student:', error);
      setToast({
        message: error instanceof Error ? error.message : 'Failed to add student',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  });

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
              <p className="text-gray-600">You don't have permission to add students.</p>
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
          { label: 'Students', href: '#' },
          { label: 'Add Student' }
        ]} />

        <div className="flex items-center justify-between mt-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Add New Student</h1>
          {lastSaved && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Save className="w-4 h-4" />
              <span>Last saved: {lastSaved.toLocaleTimeString()}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <Stepper steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

              <form className="mt-8">
                {currentStep === 0 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-800 mb-6">Personal Information</h2>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Student Photo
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

                    <FormField label="Full Name" required>
                      <Input {...register('fullName')} placeholder="Enter full name" />
                    </FormField>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField label="Date of Birth" required>
                        <Input {...register('dob')} type="date" />
                      </FormField>

                      <FormField label="Gender" required>
                        <Select
                          {...register('gender')}
                          options={[
                            { value: 'male', label: 'Male' },
                            { value: 'female', label: 'Female' },
                            { value: 'other', label: 'Other' }
                          ]}
                        />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField label="Blood Group" required>
                        <Select
                          {...register('bloodGroup')}
                          options={[
                            { value: 'A+', label: 'A+' },
                            { value: 'A-', label: 'A-' },
                            { value: 'B+', label: 'B+' },
                            { value: 'B-', label: 'B-' },
                            { value: 'O+', label: 'O+' },
                            { value: 'O-', label: 'O-' },
                            { value: 'AB+', label: 'AB+' },
                            { value: 'AB-', label: 'AB-' }
                          ]}
                        />
                      </FormField>

                      <FormField label="Category" required>
                        <Select
                          {...register('category')}
                          options={[
                            { value: 'general', label: 'General' },
                            { value: 'obc', label: 'OBC' },
                            { value: 'sc', label: 'SC' },
                            { value: 'st', label: 'ST' }
                          ]}
                        />
                      </FormField>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <h3 className="text-sm font-semibold text-blue-800 mb-3">
                        Aadhaar Details (Optional)
                      </h3>
                      <p className="text-xs text-blue-600 mb-4">
                        🔒 All Aadhaar information is encrypted and handled securely
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          label="Student Aadhaar"
                          tooltip="12-digit Aadhaar number"
                         
                        >
                          <Input
                            {...register('studentAadhaar')}
                           
                            placeholder="XXXX-XXXX-XXXX"
                            maxLength={12}
                          />
                        </FormField>

                        <FormField
                          label="Father's Aadhaar"
                          tooltip="12-digit Aadhaar number"
                         
                        >
                          <Input
                            {...register('fatherAadhaar')}
                           
                            placeholder="XXXX-XXXX-XXXX"
                            maxLength={12}
                          />
                        </FormField>

                        <FormField
                          label="Mother's Aadhaar"
                          tooltip="12-digit Aadhaar number"
                         
                        >
                          <Input
                            {...register('motherAadhaar')}
                           
                            placeholder="XXXX-XXXX-XXXX"
                            maxLength={12}
                          />
                        </FormField>

                        <FormField
                          label="Guardian's Aadhaar"
                          tooltip="12-digit Aadhaar number"
                         
                        >
                          <Input
                            {...register('guardianAadhaar')}
                           
                            placeholder="XXXX-XXXX-XXXX"
                            maxLength={12}
                          />
                        </FormField>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-800 mb-6">Academic Details</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField label="Class" required>
                        <Select
                          {...register('class')}
                         
                          options={[
                            { value: '1', label: 'Class 1' },
                            { value: '2', label: 'Class 2' },
                            { value: '10', label: 'Class 10' },
                            { value: '11', label: 'Class 11' },
                            { value: '12', label: 'Class 12' }
                          ]}
                        />
                      </FormField>

                      <FormField label="Section" required>
                        <Select
                          {...register('section')}
                         
                          options={[
                            { value: 'A', label: 'A' },
                            { value: 'B', label: 'B' },
                            { value: 'C', label: 'C' }
                          ]}
                        />
                      </FormField>

                      <FormField label="Roll Number" required>
                        <Input {...register('rollNo')} placeholder="001" />
                      </FormField>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField label="Admission Date" required>
                        <Input {...register('admissionDate')} type="date" />
                      </FormField>

                      <FormField label="Admission Type" required>
                        <Select
                          {...register('admissionType')}
                         
                          options={[
                            { value: 'regular', label: 'Regular' },
                            { value: 'transfer', label: 'Transfer' }
                          ]}
                        />
                      </FormField>
                    </div>

                    <FormField label="Previous School">
                      <Textarea {...register('previousSchool')} placeholder="Enter previous school details..." />
                    </FormField>

                    <FormField label="Fee Category" required>
                      <Select
                        {...register('feeCategory')}
                       
                        options={[
                          { value: 'standard', label: 'Standard' },
                          { value: 'scholarship', label: 'Scholarship' },
                          { value: 'concession', label: 'Concession' }
                        ]}
                      />
                    </FormField>

                    {feeCategory === 'scholarship' && (
                      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                        <h3 className="text-sm font-semibold text-green-800 mb-3">Scholarship Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField label="Scholarship Amount">
                            <Input
                              {...register('scholarshipAmount')}
                              type="number"
                             
                              placeholder="0.00"
                            />
                          </FormField>
                          <FormField label="Scholarship Type">
                            <Input
                              {...register('scholarshipType')}
                             
                              placeholder="Merit/Sports/etc."
                            />
                          </FormField>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-gray-800 mb-6">Contact Information</h2>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-700">Parent Details</h3>

                      <FormField label="Parent Name" required>
                        <Input {...register('parentName')} placeholder="Enter parent name" />
                      </FormField>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField label="Parent Email" required>
                          <Input {...register('parentEmail')} type="email" placeholder="parent@email.com" />
                        </FormField>

                        <FormField label="Parent Phone" required>
                          <Input {...register('parentPhone')} />
                        </FormField>
                      </div>

                      <FormField label="Alternate Phone">
                        <Input {...register('alternatePhone')} />
                      </FormField>

                      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                        <input
                          {...register('isGuardianSameAsParent')}
                          type="checkbox"
                          className="w-4 h-4 text-blue-600"
                        />
                        <label className="text-sm font-medium text-gray-700">
                          Guardian is same as parent
                        </label>
                      </div>

                      {!isGuardianSameAsParent && (
                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <h4 className="text-sm font-semibold text-yellow-800 mb-3">Guardian Details</h4>
                          <div className="space-y-4">
                            <FormField label="Guardian Name">
                              <Input {...register('guardianName')} placeholder="Enter guardian name" />
                            </FormField>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <FormField label="Guardian Phone">
                                <Input {...register('guardianPhone')} placeholder="10-digit number" maxLength={10} />
                              </FormField>
                              <FormField label="Guardian Email">
                                <Input {...register('guardianEmail')} type="email" placeholder="guardian@email.com" />
                              </FormField>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4 mt-6">
                      <h3 className="text-lg font-semibold text-gray-700">Address</h3>

                      <FormField label="Address Line" required>
                        <Textarea {...register('addressLine1')} placeholder="Street address" />
                      </FormField>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField label="City" required>
                          <Input {...register('city')} placeholder="City" />
                        </FormField>

                        <FormField label="State" required>
                          <Input {...register('state')} placeholder="State" />
                        </FormField>

                        <FormField label="Pincode" required>
                          <Input {...register('pincode')} />
                        </FormField>
                      </div>
                    </div>

                    <div className="space-y-4 mt-6">
                      <h3 className="text-lg font-semibold text-gray-700">Emergency Contact</h3>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField label="Name" required>
                          <Input {...register('emergencyContactName')} placeholder="Contact name" />
                        </FormField>

                        <FormField label="Phone" required>
                          <Input {...register('emergencyContactPhone')} />
                        </FormField>

                        <FormField label="Relation" required>
                          <Input {...register('emergencyContactRelation')} placeholder="Relation" />
                        </FormField>
                      </div>
                    </div>

                    <div className="space-y-3 mt-6 p-4 bg-gray-50 rounded-lg">
                      <h3 className="text-sm font-semibold text-gray-700">Consent & Permissions</h3>

                      <div className="flex items-start gap-2">
                        <input
                          {...register('photoConsent')}
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 mt-1"
                        />
                        <label className="text-sm text-gray-700">
                          I consent to the use of the student's photograph for school publications and website
                          {errors.photoConsent && <span className="text-red-600 ml-2">*</span>}
                        </label>
                      </div>

                      <div className="flex items-start gap-2">
                        <input
                          {...register('dataConsent')}
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 mt-1"
                        />
                        <label className="text-sm text-gray-700">
                          I consent to the school collecting and processing the provided data as per the privacy policy
                          {errors.dataConsent && <span className="text-red-600 ml-2">*</span>}
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>

                  {currentStep < steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#0B62FF] to-[#3694FF] text-white shadow-sm transition-transform hover:scale-105"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinalSubmit}
                      disabled={isSubmitting}
                      className="px-8 py-2 rounded-lg bg-gradient-to-r from-[#1F9E3D] to-[#28A745] text-white shadow-sm transition-transform hover:scale-105 disabled:opacity-50 flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Submitting...
                        </>
                      ) : (
                        'Submit'
                      )}
                    </button>
                  )}
                </div>
              </form>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Student Preview</h3>

              <div className="space-y-4">
                {photo && (
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gray-100">
                    <img
                      src={typeof photo === 'string' ? photo : URL.createObjectURL(photo)}
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="text-center">
                  <h4 className="text-xl font-bold text-gray-800">
                    {watchedValues.fullName || 'Student Name'}
                  </h4>
                  {watchedValues.class && watchedValues.section && (
                    <p className="text-sm text-gray-600 mt-1">
                      Class {watchedValues.class} - {watchedValues.section}
                    </p>
                  )}
                  {watchedValues.rollNo && (
                    <p className="text-sm text-gray-500">Roll No: {watchedValues.rollNo}</p>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-3">
                  {watchedValues.dob && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">DOB:</span>
                      <span className="font-medium text-gray-800">
                        {new Date(watchedValues.dob).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  {watchedValues.gender && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Gender:</span>
                      <span className="font-medium text-gray-800 capitalize">{watchedValues.gender}</span>
                    </div>
                  )}

                  {watchedValues.bloodGroup && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Blood Group:</span>
                      <span className="font-medium text-gray-800">{watchedValues.bloodGroup}</span>
                    </div>
                  )}

                  {watchedValues.parentName && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Parent:</span>
                      <span className="font-medium text-gray-800">{watchedValues.parentName}</span>
                    </div>
                  )}

                  {watchedValues.parentPhone && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Contact:</span>
                      <span className="font-medium text-gray-800">{watchedValues.parentPhone}</span>
                    </div>
                  )}

                  {(watchedValues.studentAadhaar || watchedValues.fatherAadhaar || watchedValues.motherAadhaar) && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">🔒 Aadhaar Details:</span>
                        <span className="text-green-600 font-medium">Secured</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-800">
                    ℹ️ All information is encrypted and stored securely. Review the preview before submitting.
                  </p>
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
