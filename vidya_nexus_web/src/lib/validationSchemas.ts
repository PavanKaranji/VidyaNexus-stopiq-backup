import * as Yup from 'yup';

// Step 1: Personal Information Only
export const studentStep1ValidationSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .required('Full name is required'),

  dob: Yup.date()
    .max(new Date(Date.now() - 3 * 365 * 24 * 60 * 60 * 1000), 'Student must be at least 3 years old')
    .min(new Date(Date.now() - 25 * 365 * 24 * 60 * 60 * 1000), 'Student must be under 25 years old')
    .required('Date of birth is required'),

  gender: Yup.string()
    .oneOf(['Male', 'Female', 'Other', 'male', 'female', 'other'], 'Please select a valid gender')
    .required('Gender is required'),

  bloodGroup: Yup.string()
    .oneOf(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', ''], 'Invalid blood group')
    .required('Blood group is required'),

  category: Yup.string().required('Category is required'),

  studentAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),

  fatherAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),

  motherAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),

  guardianAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),
});

// Step 2: Academic Details Only
export const studentStep2ValidationSchema = Yup.object().shape({
  class: Yup.string().required('Class is required'),
  section: Yup.string().required('Section is required'),
  rollNo: Yup.string().required('Roll number is required'),
  admissionDate: Yup.date()
    .max(new Date(), 'Admission date cannot be in the future')
    .required('Admission date is required'),
  admissionType: Yup.string().required('Admission type is required'),
  feeCategory: Yup.string().required('Fee category is required'),
  previousSchool: Yup.string().nullable(),
  scholarshipType: Yup.string().nullable(),
  scholarshipAmount: Yup.number().min(0, 'Scholarship amount cannot be negative').nullable(),
});

// Step 3: Contact Information Only
export const studentStep3ValidationSchema = Yup.object().shape({
  parentName: Yup.string().required('Parent name is required'),
  parentEmail: Yup.string()
    .email('Must be a valid email')
    .required('Parent email is required'),
  parentPhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .required('Parent phone is required'),
  alternatePhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .nullable(),
  isGuardianSameAsParent: Yup.boolean(),
  guardianName: Yup.string().when('isGuardianSameAsParent', {
    is: false,
    then: (schema) => schema.required('Guardian name is required'),
    otherwise: (schema) => schema.nullable(),
  }),
  guardianPhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .when('isGuardianSameAsParent', {
      is: false,
      then: (schema) => schema.required('Guardian phone is required'),
      otherwise: (schema) => schema.nullable(),
    }),
  guardianEmail: Yup.string()
    .email('Must be a valid email')
    .nullable(),
  emergencyContactName: Yup.string().required('Emergency contact name is required'),
  emergencyContactPhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .required('Emergency contact phone is required'),
  emergencyContactRelation: Yup.string().required('Emergency contact relation is required'),
  addressLine1: Yup.string().required('Address is required'),
  city: Yup.string().required('City is required'),
  state: Yup.string().required('State is required'),
  pincode: Yup.string()
    .matches(/^[0-9]{6}$/, 'Pincode must be 6 digits')
    .required('Pincode is required'),
  photoConsent: Yup.boolean().oneOf([true], 'Photo consent is required'),
  dataConsent: Yup.boolean().oneOf([true], 'Data consent is required'),
});

// Full validation schema (for final submission)
export const studentValidationSchema = Yup.object().shape({
  // Step 1: Personal Information
  fullName: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .required('Full name is required'),

  dob: Yup.date()
    .max(new Date(Date.now() - 3 * 365 * 24 * 60 * 60 * 1000), 'Student must be at least 3 years old')
    .min(new Date(Date.now() - 25 * 365 * 24 * 60 * 60 * 1000), 'Student must be under 25 years old')
    .required('Date of birth is required'),

  gender: Yup.string()
    .oneOf(['Male', 'Female', 'Other', 'male', 'female', 'other'], 'Please select a valid gender')
    .required('Gender is required'),

  bloodGroup: Yup.string()
    .oneOf(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', ''], 'Invalid blood group')
    .nullable(),

  category: Yup.string().nullable(),

  photoUrl: Yup.string().url('Must be a valid URL').nullable(),

  studentAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),

  fatherAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),

  motherAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),

  guardianAadhaar: Yup.string()
    .matches(/^[0-9]{12}$/, 'Aadhaar must be exactly 12 digits')
    .nullable(),

  // Step 2: Academic Details (optional for step 1 validation)
  class: Yup.string().optional(),

  section: Yup.string().nullable().optional(),

  rollNo: Yup.string().nullable().optional(),

  admissionDate: Yup.date().max(new Date(), 'Admission date cannot be in the future').nullable().optional(),

  admissionNumber: Yup.string().nullable().optional(),

  admissionType: Yup.string().nullable().optional(),

  previousSchool: Yup.string().nullable().optional(),

  feeCategory: Yup.string().nullable().optional(),

  scholarshipType: Yup.string().nullable().optional(),

  scholarshipAmount: Yup.number().min(0, 'Scholarship amount cannot be negative').nullable().optional(),

  // Step 3: Contact Information (optional for step 1 & 2 validation)
  parentName: Yup.string().optional(),

  parentEmail: Yup.string()
    .email('Must be a valid email')
    .nullable().optional(),

  parentPhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .optional(),

  alternatePhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .nullable(),

  isGuardianSameAsParent: Yup.boolean(),

  guardianName: Yup.string().when('isGuardianSameAsParent', {
    is: false,
    then: (schema) => schema.required('Guardian name is required'),
    otherwise: (schema) => schema.nullable(),
  }),

  guardianPhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .when('isGuardianSameAsParent', {
      is: false,
      then: (schema) => schema.required('Guardian phone is required'),
      otherwise: (schema) => schema.nullable(),
    }),

  guardianEmail: Yup.string()
    .email('Must be a valid email')
    .nullable(),

  emergencyContactName: Yup.string().nullable(),

  emergencyContactPhone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .nullable(),

  addressLine1: Yup.string().nullable(),
  addressLine2: Yup.string().nullable(),
  city: Yup.string().nullable(),
  state: Yup.string().nullable(),
  pincode: Yup.string().matches(/^[0-9]{6}$/, 'Pincode must be 6 digits').nullable(),

  consentPhoto: Yup.boolean(),
});

export const staffValidationSchema = Yup.object().shape({
  // Personal Information
  full_name: Yup.string()
    .min(3, 'Name must be at least 3 characters')
    .required('Full name is required'),

  dob: Yup.date()
    .max(new Date(Date.now() - 18 * 365 * 24 * 60 * 60 * 1000), 'Staff must be at least 18 years old')
    .required('Date of birth is required'),

  gender: Yup.string()
    .oneOf(['Male', 'Female', 'Other'], 'Please select a valid gender')
    .required('Gender is required'),

  photo_url: Yup.string().url('Must be a valid URL').nullable(),

  contact_phone: Yup.string()
    .matches(/^[0-9]{10}$/, 'Phone must be exactly 10 digits')
    .required('Contact phone is required'),

  contact_email: Yup.string()
    .email('Must be a valid email')
    .required('Contact email is required'),

  address: Yup.object().shape({
    line1: Yup.string().nullable(),
    line2: Yup.string().nullable(),
    city: Yup.string().nullable(),
    state: Yup.string().nullable(),
    pincode: Yup.string().matches(/^[0-9]{6}$/, 'Pincode must be 6 digits').nullable(),
  }).nullable(),

  // Professional Information
  role: Yup.string()
    .oneOf(['Lab Instructor', 'Non-Teaching', 'Accountant', 'Principal', 'Management Head'], 'Please select a valid role')
    .required('Role is required'),

  department: Yup.string().nullable(),

  designation: Yup.string().nullable(),

  employee_code: Yup.string().nullable(),

  joining_date: Yup.date()
    .max(new Date(), 'Joining date cannot be in the future')
    .required('Joining date is required'),

  work_shift: Yup.string().nullable(),

  qualifications: Yup.array().of(Yup.string()).nullable(),

  // System Access
  system_email: Yup.string()
    .email('Must be a valid email')
    .nullable(),

  system_permissions: Yup.array().of(Yup.string()).nullable(),

  two_factor_enabled: Yup.boolean(),
});

export const invoiceValidationSchema = Yup.object().shape({
  recipient_type: Yup.string()
    .oneOf(['student', 'staff'], 'Invalid recipient type')
    .required('Recipient type is required'),

  recipient_id: Yup.string()
    .uuid('Invalid recipient ID')
    .required('Recipient is required'),

  items: Yup.array()
    .of(
      Yup.object().shape({
        description: Yup.string().required('Item description is required'),
        category: Yup.string().required('Category is required'),
        quantity: Yup.number().min(1, 'Quantity must be at least 1').required('Quantity is required'),
        unit_price: Yup.number().min(0, 'Price cannot be negative').required('Unit price is required'),
        discount_percentage: Yup.number().min(0).max(100, 'Discount cannot exceed 100%'),
      })
    )
    .min(1, 'At least one item is required'),

  due_date: Yup.date()
    .min(new Date(), 'Due date cannot be in the past')
    .required('Due date is required'),

  discount_percentage: Yup.number().min(0).max(100, 'Discount cannot exceed 100%'),

  notes: Yup.string().nullable(),

  payment_method: Yup.string()
    .oneOf(['Cash', 'UPI', 'Bank Transfer', 'Card', 'Cheque'], 'Invalid payment method')
    .nullable(),
});
