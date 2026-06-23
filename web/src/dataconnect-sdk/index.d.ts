import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AcademicFeeEntry_Key {
  id: UUIDString;
  __typename?: 'AcademicFeeEntry_Key';
}

export interface AcademicYear_Key {
  id: UUIDString;
  __typename?: 'AcademicYear_Key';
}

export interface Activity_Key {
  id: UUIDString;
  __typename?: 'Activity_Key';
}

export interface AddHolidayData {
  holiday_insert: Holiday_Key;
}

export interface AddHolidayVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  date: DateString;
  description?: string | null;
}

export interface AssignClassSubjectTeacherData {
  classSubject_update?: ClassSubject_Key | null;
}

export interface AssignClassSubjectTeacherVariables {
  classSubjectId: UUIDString;
  teacherId?: UUIDString | null;
}

export interface AssignClassTeacherData {
  class_update?: SchoolClass_Key | null;
}

export interface AssignClassTeacherVariables {
  classId: UUIDString;
  classTeacherId?: UUIDString | null;
}

export interface AssignTeacherClassData {
  teacherClassAssignment_insert: TeacherClassAssignment_Key;
}

export interface AssignTeacherClassVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  teacherId: UUIDString;
  classId: UUIDString;
}

export interface AssignTeacherSubjectData {
  teacherSubjectAssignment_insert: TeacherSubjectAssignment_Key;
}

export interface AssignTeacherSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  teacherId: UUIDString;
  subjectId: UUIDString;
}

export interface Assignment_Key {
  id: UUIDString;
  __typename?: 'Assignment_Key';
}

export interface Attendance_Key {
  id: UUIDString;
  __typename?: 'Attendance_Key';
}

export interface BranchFeeSetting_Key {
  id: UUIDString;
  __typename?: 'BranchFeeSetting_Key';
}

export interface Branch_Key {
  id: UUIDString;
  __typename?: 'Branch_Key';
}

export interface ClassSubject_Key {
  id: UUIDString;
  __typename?: 'ClassSubject_Key';
}

export interface ClassWindowEntry_Key {
  id: UUIDString;
  __typename?: 'ClassWindowEntry_Key';
}

export interface CreateAcademicFeeEntryData {
  academicFeeEntry_insert: AcademicFeeEntry_Key;
}

export interface CreateAcademicFeeEntryVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  studentId: UUIDString;
  classId?: UUIDString | null;
  name: string;
  amount: number;
  dueDate: DateString;
  createdBy: UUIDString;
}

export interface CreateAcademicYearData {
  academicYear_insert: AcademicYear_Key;
}

export interface CreateAcademicYearVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  startDate: DateString;
  endDate: DateString;
  isActive: boolean;
}

export interface CreateActivityData {
  activity_insert: Activity_Key;
}

export interface CreateActivityVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  activityDate?: DateString | null;
  createdBy: UUIDString;
}

export interface CreateAssignmentData {
  assignment_insert: Assignment_Key;
}

export interface CreateAssignmentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl?: string | null;
  dueDate?: DateString | null;
  createdBy: UUIDString;
}

export interface CreateBranchData {
  branch_insert: Branch_Key;
}

export interface CreateBranchFeeSettingData {
  branchFeeSetting_insert: BranchFeeSetting_Key;
}

export interface CreateBranchFeeSettingVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  reminderOnlyMode?: boolean;
  closeRequiresPaid?: boolean;
}

export interface CreateBranchVariables {
  organizationId: UUIDString;
  name: string;
  address?: string | null;
}

export interface CreateClassData {
  class_insert: SchoolClass_Key;
}

export interface CreateClassSubjectData {
  classSubject_insert: ClassSubject_Key;
}

export interface CreateClassSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  subjectName: string;
  teacherId?: UUIDString | null;
}

export interface CreateClassVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  grade: number;
  section: string;
  classTeacherId?: UUIDString | null;
}

export interface CreateClassWindowEntryData {
  classWindowEntry_insert: ClassWindowEntry_Key;
}

export interface CreateClassWindowEntryVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  date: DateString;
  periodNumber: number;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  description: string;
  createdBy: UUIDString;
}

export interface CreateEventData {
  event_insert: Event_Key;
}

export interface CreateEventVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  description?: string | null;
  eventDate: DateString;
}

export interface CreateExamScheduleData {
  examSchedule_insert: ExamSchedule_Key;
}

export interface CreateExamScheduleVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  classId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  examLabel: string;
  examDate: DateString;
  startTime: string;
  endTime: string;
  maxMarks?: number | null;
  syllabus?: string | null;
  instructions?: string | null;
  createdBy: UUIDString;
}

export interface CreateFeeComponentData {
  feeComponent_insert: FeeComponent_Key;
}

export interface CreateFeeComponentVariables {
  feeStructureId: UUIDString;
  name: string;
  type: string;
  frequency: string;
}

export interface CreateFeeConfigData {
  feeConfig_insert: FeeConfig_Key;
}

export interface CreateFeeConfigVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  amount: number;
  frequency: string;
}

export interface CreateFeeDiscountData {
  feeDiscount_insert: FeeDiscount_Key;
}

export interface CreateFeeDiscountVariables {
  studentId: UUIDString;
  feeStructureId: UUIDString;
  feeComponentId?: UUIDString | null;
  discountType: string;
  value: number;
  reason: string;
  appliesTo: string;
}

export interface CreateFeeGradeMappingData {
  feeGradeMapping_insert: FeeGradeMapping_Key;
}

export interface CreateFeeGradeMappingVariables {
  feeStructureId: UUIDString;
  gradeFrom: number;
  gradeTo: number;
  totalAmount: number;
}

export interface CreateFeeInstallmentData {
  feeInstallment_insert: FeeInstallment_Key;
}

export interface CreateFeeInstallmentVariables {
  feeStructureId: UUIDString;
  name: string;
  amount: number;
  dueDate: DateString;
}

export interface CreateFeeReminderData {
  feeReminder_insert: FeeReminder_Key;
}

export interface CreateFeeReminderVariables {
  studentId: UUIDString;
  message: string;
  status: string;
  category?: string;
}

export interface CreateFeeStructureData {
  feeStructure_insert: FeeStructure_Key;
}

export interface CreateFeeStructureVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  academicYearId?: UUIDString | null;
  isActive?: boolean;
}

export interface CreateFeedData {
  feed_insert: Feed_Key;
}

export interface CreateFeedVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  externalUrl?: string | null;
  createdBy: UUIDString;
}

export interface CreateGradeLanguageRuleData {
  gradeLanguageRule_insert: GradeLanguageRule_Key;
}

export interface CreateGradeLanguageRuleOptionData {
  gradeLanguageRuleOption_insert: GradeLanguageRuleOption_Key;
}

export interface CreateGradeLanguageRuleOptionVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  gradeLanguageRuleId: UUIDString;
  languageOptionId: UUIDString;
  languageSlot: string;
  isDefault?: boolean;
}

export interface CreateGradeLanguageRuleVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  grade: number;
  studentChoiceEnabled?: boolean;
  firstLanguageRequired?: boolean;
  secondLanguageRequired?: boolean;
  thirdLanguageEnabled?: boolean;
  thirdLanguageRequired?: boolean;
}

export interface CreateLanguageOptionData {
  languageOption_insert: LanguageOption_Key;
}

export interface CreateLanguageOptionVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  code?: string | null;
  displayOrder?: number;
}

export interface CreateLeaveRequestData {
  leaveRequest_insert: LeaveRequest_Key;
}

export interface CreateLeaveRequestVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId?: UUIDString | null;
  classId?: UUIDString | null;
  requesterId: UUIDString;
  leaveType?: string;
  fromDate: DateString;
  toDate: DateString;
  reason: string;
}

export interface CreateMaterialData {
  material_insert: Material_Key;
}

export interface CreateMaterialVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl: string;
  createdBy: UUIDString;
}

export interface CreateMemoData {
  memo_insert: Memo_Key;
}

export interface CreateMemoVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  createdBy: UUIDString;
}

export interface CreateNonAcademicFeeAssignmentData {
  nonAcademicFeeAssignment_insert: NonAcademicFeeAssignment_Key;
}

export interface CreateNonAcademicFeeAssignmentVariables {
  studentId: UUIDString;
  nonAcademicFeeItemId: UUIDString;
  totalAmount: number;
  assignedDate: DateString;
  status?: string;
  statusNote?: string | null;
}

export interface CreateNonAcademicFeeItemData {
  nonAcademicFeeItem_insert: NonAcademicFeeItem_Key;
}

export interface CreateNonAcademicFeeItemVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  amount: number;
  dueDate: DateString;
  category: string;
  description?: string | null;
}

export interface CreateNotificationData {
  notification_insert: Notification_Key;
}

export interface CreateNotificationVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  title: string;
  message: string;
  type: string;
  classId?: UUIDString | null;
  studentId?: UUIDString | null;
  clickAction?: string | null;
  metadata?: string | null;
  createdBy: UUIDString;
}

export interface CreateOrganizationData {
  organization_insert: Organization_Key;
}

export interface CreateOrganizationVariables {
  name: string;
}

export interface CreateParentProfileData {
  parentProfile_insert: Parent_Key;
}

export interface CreateParentProfileVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  name: string;
  phone?: string | null;
  email?: string | null;
  createdBy: UUIDString;
}

export interface CreateParentUserForCurrentAuthData {
  user_insert: User_Key;
}

export interface CreateParentUserForCurrentAuthVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
  email: string;
  phone?: string | null;
}

export interface CreateSchoolSyllabusConfigData {
  schoolSyllabusConfig_insert: SchoolSyllabusConfig_Key;
}

export interface CreateSchoolSyllabusConfigVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  academicYearId: UUIDString;
  syllabusId: UUIDString;
}

export interface CreateStaffRecordData {
  staffMember_insert: Staff_Key;
}

export interface CreateStaffRecordVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  designation: string;
  isClassTeacher: boolean;
}

export interface CreateStudentData {
  student_insert: Student_Key;
}

export interface CreateStudentFeeAssignmentData {
  studentFeeAssignment_insert: StudentFeeAssignment_Key;
}

export interface CreateStudentFeeAssignmentVariables {
  studentId: UUIDString;
  feeStructureId: UUIDString;
  totalAmount: number;
  assignedDate: DateString;
}

export interface CreateStudentLanguageSelectionData {
  studentLanguageSelection_insert: StudentLanguageSelection_Key;
}

export interface CreateStudentLanguageSelectionVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  languageOptionId: UUIDString;
  languageSlot: string;
  classSubjectId?: UUIDString | null;
}

export interface CreateStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  parentId?: UUIDString | null;
  name: string;
  dob?: DateString | null;
  gender?: string;
  category?: string | null;
  admissionNumber?: string;
  fatherName?: string;
  motherName?: string;
  parentPhone?: string;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification?: string;
}

export interface CreateSubjectData {
  subject_insert: Subject_Key;
}

export interface CreateSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  name: string;
}

export interface CreateTeacherProfileData {
  teacherProfile_insert: Teacher_Key;
}

export interface CreateTeacherProfileVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  userId: UUIDString;
  name: string;
  phone?: string | null;
  email?: string | null;
  createdBy: UUIDString;
}

export interface CreateTeacherSubjectData {
  teacherSubject_insert: TeacherSubject_Key;
}

export interface CreateTeacherSubjectVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  teacherId: UUIDString;
  classId: UUIDString;
  classSubjectId: UUIDString;
  subjectName: string;
}

export interface CreateTimetableEntryData {
  timetableEntry_insert: Timetable_Key;
}

export interface CreateTimetableEntryVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  dayOfWeek: number;
  periodNumber: number;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  teacherId: UUIDString;
  topic?: string | null;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  firebaseUid: string;
  organizationId?: UUIDString | null;
  branchId?: UUIDString | null;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
}

export interface DeactivateUserData {
  user_update?: User_Key | null;
}

export interface DeactivateUserVariables {
  userId: UUIDString;
}

export interface DeleteActivityData {
  activity_delete?: Activity_Key | null;
}

export interface DeleteActivityVariables {
  activityId: UUIDString;
}

export interface DeleteAssignmentData {
  assignment_delete?: Assignment_Key | null;
}

export interface DeleteAssignmentVariables {
  assignmentId: UUIDString;
}

export interface DeleteClassData {
  class_delete?: SchoolClass_Key | null;
}

export interface DeleteClassVariables {
  classId: UUIDString;
}

export interface DeleteExamScheduleData {
  examSchedule_delete?: ExamSchedule_Key | null;
}

export interface DeleteExamScheduleVariables {
  examScheduleId: UUIDString;
}

export interface DeleteFeedData {
  feed_delete?: Feed_Key | null;
}

export interface DeleteFeedVariables {
  feedId: UUIDString;
}

export interface DeleteGradeLanguageRuleOptionData {
  gradeLanguageRuleOption_delete?: GradeLanguageRuleOption_Key | null;
}

export interface DeleteGradeLanguageRuleOptionVariables {
  gradeLanguageRuleOptionId: UUIDString;
}

export interface DeleteMarkData {
  mark_delete?: Mark_Key | null;
}

export interface DeleteMarkVariables {
  markId: UUIDString;
}

export interface DeleteMaterialData {
  material_delete?: Material_Key | null;
}

export interface DeleteMaterialVariables {
  materialId: UUIDString;
}

export interface DeleteMemoData {
  memo_delete?: Memo_Key | null;
}

export interface DeleteMemoVariables {
  memoId: UUIDString;
}

export interface DeleteStudentLanguageSelectionData {
  studentLanguageSelection_delete?: StudentLanguageSelection_Key | null;
}

export interface DeleteStudentLanguageSelectionVariables {
  studentLanguageSelectionId: UUIDString;
}

export interface DeleteTimetableEntryData {
  timetableEntry_delete?: Timetable_Key | null;
}

export interface DeleteTimetableEntryVariables {
  timetableEntryId: UUIDString;
}

export interface DeviceToken_Key {
  id: UUIDString;
  __typename?: 'DeviceToken_Key';
}

export interface EnterMarkData {
  mark_insert: Mark_Key;
}

export interface EnterMarkVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  classId: UUIDString;
  studentId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  marks: number;
  maxMarks?: number | null;
  createdBy: UUIDString;
}

export interface Event_Key {
  id: UUIDString;
  __typename?: 'Event_Key';
}

export interface ExamSchedule_Key {
  id: UUIDString;
  __typename?: 'ExamSchedule_Key';
}

export interface FeeComponent_Key {
  id: UUIDString;
  __typename?: 'FeeComponent_Key';
}

export interface FeeConfig_Key {
  id: UUIDString;
  __typename?: 'FeeConfig_Key';
}

export interface FeeDiscount_Key {
  id: UUIDString;
  __typename?: 'FeeDiscount_Key';
}

export interface FeeGradeMapping_Key {
  id: UUIDString;
  __typename?: 'FeeGradeMapping_Key';
}

export interface FeeInstallment_Key {
  id: UUIDString;
  __typename?: 'FeeInstallment_Key';
}

export interface FeePayment_Key {
  id: UUIDString;
  __typename?: 'FeePayment_Key';
}

export interface FeeReceipt_Key {
  id: UUIDString;
  __typename?: 'FeeReceipt_Key';
}

export interface FeeReminder_Key {
  id: UUIDString;
  __typename?: 'FeeReminder_Key';
}

export interface FeeStructure_Key {
  id: UUIDString;
  __typename?: 'FeeStructure_Key';
}

export interface Feed_Key {
  id: UUIDString;
  __typename?: 'Feed_Key';
}

export interface GetAcademicFeeEntriesData {
  academicFeeEntries: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    academicYearId: UUIDString;
    studentId: UUIDString;
    classId?: UUIDString | null;
    name: string;
    amount: number;
    dueDate: DateString;
    status: string;
    paidDate?: DateString | null;
    closedAt?: TimestampString | null;
    statusNote?: string | null;
    createdBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    academicYear: {
      id: UUIDString;
      name: string;
    } & AcademicYear_Key;
      student: {
        id: UUIDString;
        name: string;
        admissionNumber?: string | null;
        parentPhone?: string | null;
        schoolClass: {
          id: UUIDString;
          grade: number;
          section: string;
        } & SchoolClass_Key;
      } & Student_Key;
        creator: {
          id: UUIDString;
          name: string;
        } & User_Key;
  } & AcademicFeeEntry_Key)[];
}

export interface GetAcademicFeeEntriesVariables {
  branchId: UUIDString;
  academicYearId: UUIDString;
  limit?: number;
  offset?: number;
}

export interface GetAcademicYearAttendanceStatusData {
  academicYears: ({
    id: UUIDString;
    branchId: UUIDString;
    organizationId: UUIDString;
    attendanceMode?: string | null;
  } & AcademicYear_Key)[];
    attendance: ({
      id: UUIDString;
    } & Attendance_Key)[];
      periodAttendanceRecords: ({
        id: UUIDString;
      } & PeriodAttendance_Key)[];
}

export interface GetAcademicYearAttendanceStatusVariables {
  academicYearId: UUIDString;
}

export interface GetAllBranchClassSubjectsData {
  classSubjects: ({
    id: UUIDString;
    classId: UUIDString;
    subjectName: string;
    teacherId?: UUIDString | null;
    isActive: boolean;
  } & ClassSubject_Key)[];
}

export interface GetAllBranchClassSubjectsVariables {
  branchId: UUIDString;
}

export interface GetBranchErpContentData {
  memos: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    classId?: UUIDString | null;
    title: string;
    message: string;
    createdBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    schoolClass?: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
      creator: {
        id: UUIDString;
        name: string;
        role: string;
      } & User_Key;
  } & Memo_Key)[];
    activities: ({
      id: UUIDString;
      organizationId: UUIDString;
      branchId: UUIDString;
      classId?: UUIDString | null;
      title: string;
      message: string;
      activityDate?: DateString | null;
      createdBy: UUIDString;
      createdAt: TimestampString;
      updatedAt: TimestampString;
      schoolClass?: {
        id: UUIDString;
        grade: number;
        section: string;
      } & SchoolClass_Key;
        creator: {
          id: UUIDString;
          name: string;
          role: string;
        } & User_Key;
    } & Activity_Key)[];
      feeds: ({
        id: UUIDString;
        organizationId: UUIDString;
        branchId: UUIDString;
        classId?: UUIDString | null;
        title: string;
        message: string;
        externalUrl?: string | null;
        createdBy: UUIDString;
        createdAt: TimestampString;
        updatedAt: TimestampString;
        schoolClass?: {
          id: UUIDString;
          grade: number;
          section: string;
        } & SchoolClass_Key;
          creator: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
      } & Feed_Key)[];
        materials: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          classId: UUIDString;
          classSubjectId?: UUIDString | null;
          subjectId?: UUIDString | null;
          title: string;
          description?: string | null;
          fileUrl: string;
          createdBy: UUIDString;
          createdAt: TimestampString;
          updatedAt: TimestampString;
          schoolClass: {
            id: UUIDString;
            grade: number;
            section: string;
          } & SchoolClass_Key;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
              subjectRef?: {
                id: UUIDString;
                name: string;
              } & Subject_Key;
                creator: {
                  id: UUIDString;
                  name: string;
                  role: string;
                } & User_Key;
        } & Material_Key)[];
          assignments: ({
            id: UUIDString;
            organizationId: UUIDString;
            branchId: UUIDString;
            classId: UUIDString;
            classSubjectId?: UUIDString | null;
            subjectId?: UUIDString | null;
            title: string;
            description?: string | null;
            fileUrl?: string | null;
            dueDate?: DateString | null;
            createdBy: UUIDString;
            createdAt: TimestampString;
            updatedAt: TimestampString;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
            } & SchoolClass_Key;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
                teacherId?: UUIDString | null;
              } & ClassSubject_Key;
                subjectRef?: {
                  id: UUIDString;
                  name: string;
                } & Subject_Key;
                  creator: {
                    id: UUIDString;
                    name: string;
                    role: string;
                  } & User_Key;
          } & Assignment_Key)[];
            marks: ({
              id: UUIDString;
              organizationId: UUIDString;
              branchId: UUIDString;
              classId: UUIDString;
              studentId: UUIDString;
              classSubjectId?: UUIDString | null;
              subjectId?: UUIDString | null;
              subject: string;
              examType: string;
              marks: number;
              maxMarks?: number | null;
              createdBy: UUIDString;
              createdAt: TimestampString;
              updatedAt: TimestampString;
              student: {
                id: UUIDString;
                name: string;
                parentId?: UUIDString | null;
              } & Student_Key;
                schoolClass: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                } & SchoolClass_Key;
                  classSubject?: {
                    id: UUIDString;
                    subjectName: string;
                    teacherId?: UUIDString | null;
                  } & ClassSubject_Key;
                    subjectRef?: {
                      id: UUIDString;
                      name: string;
                    } & Subject_Key;
                      creator: {
                        id: UUIDString;
                        name: string;
                        role: string;
                      } & User_Key;
            } & Mark_Key)[];
}

export interface GetBranchErpContentVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}

export interface GetBranchExamSchedulesData {
  examSchedules: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    academicYearId: UUIDString;
    classId: UUIDString;
    classSubjectId?: UUIDString | null;
    subjectId?: UUIDString | null;
    subject: string;
    examType: string;
    examLabel: string;
    examDate: DateString;
    startTime: string;
    endTime: string;
    maxMarks?: number | null;
    syllabus?: string | null;
    instructions?: string | null;
    createdBy: UUIDString;
    updatedBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    classInfo: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
      classSubject?: {
        id: UUIDString;
        subjectName: string;
        teacherId?: UUIDString | null;
      } & ClassSubject_Key;
        subjectRef?: {
          id: UUIDString;
          name: string;
        } & Subject_Key;
          creator: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
            updater: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
  } & ExamSchedule_Key)[];
}

export interface GetBranchExamSchedulesVariables {
  branchId: UUIDString;
}

export interface GetBranchHolidaysData {
  holidays: ({
    id: UUIDString;
    branchId?: UUIDString | null;
    title: string;
    date: DateString;
    description?: string | null;
  } & Holiday_Key)[];
}

export interface GetBranchHolidaysVariables {
  branchId: UUIDString;
  date: DateString;
}

export interface GetBranchStaffData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    branchId?: UUIDString | null;
    teacherSubjectAssignments_on_teacher: ({
      id: UUIDString;
      subjectId: UUIDString;
      subject: {
        id: UUIDString;
        name: string;
      } & Subject_Key;
    } & TeacherSubjectAssignment_Key)[];
  } & User_Key)[];
    staff: ({
      id: UUIDString;
      userId: UUIDString;
      designation: string;
      isClassTeacher: boolean;
      user: {
        id: UUIDString;
        name: string;
        email: string;
        phone?: string | null;
        role: string;
      } & User_Key;
    } & Staff_Key)[];
}

export interface GetBranchStaffVariables {
  branchId: UUIDString;
}

export interface GetBranchStudentsData {
  students: ({
    id: UUIDString;
    name: string;
    dob?: DateString | null;
    gender?: string | null;
    category?: string | null;
    admissionNumber?: string | null;
    fatherName?: string | null;
    motherName?: string | null;
    parentPhone?: string | null;
    parentEmail?: string | null;
    aadhaarNumber?: string | null;
    religion?: string | null;
    transferCertificateId?: string | null;
    previousSchool?: string | null;
    parentHighestQualification?: string | null;
    status: string;
    exitDate?: DateString | null;
    exitReason?: string | null;
    exitAcademicYear?: {
      id: UUIDString;
      name: string;
    } & AcademicYear_Key;
      classId: UUIDString;
      parentId?: UUIDString | null;
      schoolClass: {
        id: UUIDString;
        grade: number;
        section: string;
      } & SchoolClass_Key;
        parent?: {
          id: UUIDString;
          name: string;
          email: string;
          phone?: string | null;
        } & User_Key;
  } & Student_Key)[];
    studentLanguageSelections: ({
      id: UUIDString;
      studentId: UUIDString;
      languageOptionId: UUIDString;
      classSubjectId?: UUIDString | null;
      languageSlot: string;
      languageOption: {
        id: UUIDString;
        name: string;
        code?: string | null;
      } & LanguageOption_Key;
        classSubject?: {
          id: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
        } & ClassSubject_Key;
          student: {
            id: UUIDString;
            name: string;
            classId: UUIDString;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              academicYearId: UUIDString;
            } & SchoolClass_Key;
          } & Student_Key;
    } & StudentLanguageSelection_Key)[];
}

export interface GetBranchStudentsVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}

export interface GetBranchSubjectsData {
  subjects: ({
    id: UUIDString;
    name: string;
  } & Subject_Key)[];
}

export interface GetBranchSubjectsVariables {
  branchId: UUIDString;
}

export interface GetBranchTimetableData {
  timetable: ({
    id: UUIDString;
    classId: UUIDString;
    dayOfWeek: number;
    periodNumber: number;
    classSubjectId?: UUIDString | null;
    subjectId?: UUIDString | null;
    subject: string;
    teacherId: UUIDString;
    topic?: string | null;
    schoolClass: {
      grade: number;
      section: string;
    };
      classSubject?: {
        id: UUIDString;
        subjectName: string;
        teacherId?: UUIDString | null;
      } & ClassSubject_Key;
        subjectRef?: {
          id: UUIDString;
          name: string;
        } & Subject_Key;
          teacher: {
            id: UUIDString;
            name: string;
          } & User_Key;
  } & Timetable_Key)[];
}

export interface GetBranchTimetableVariables {
  branchId: UUIDString;
}

export interface GetClassAttendanceByDateData {
  attendance: ({
    id: UUIDString;
    studentId: UUIDString;
    date: DateString;
    status: string;
    student: {
      id: UUIDString;
      name: string;
    } & Student_Key;
  } & Attendance_Key)[];
}

export interface GetClassAttendanceByDateVariables {
  classId: UUIDString;
  date: DateString;
}

export interface GetClassDailyFeedData {
  classes: ({
    id: UUIDString;
    grade: number;
    section: string;
    branchId: UUIDString;
    academicYearId: UUIDString;
    classTeacherId?: UUIDString | null;
    classTeacher?: {
      id: UUIDString;
      name: string;
      role: string;
    } & User_Key;
  } & SchoolClass_Key)[];
    students: ({
      id: UUIDString;
      name: string;
      dob?: DateString | null;
      admissionNumber?: string | null;
      parentId?: UUIDString | null;
      parent?: {
        id: UUIDString;
        name: string;
        phone?: string | null;
        email: string;
      } & User_Key;
    } & Student_Key)[];
      studentLanguageSelections: ({
        id: UUIDString;
        studentId: UUIDString;
        languageOptionId: UUIDString;
        classSubjectId?: UUIDString | null;
        languageSlot: string;
        student: {
          id: UUIDString;
          name: string;
          classId: UUIDString;
        } & Student_Key;
          languageOption: {
            id: UUIDString;
            name: string;
            code?: string | null;
          } & LanguageOption_Key;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
      } & StudentLanguageSelection_Key)[];
        classSubjects: ({
          id: UUIDString;
          classId: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
          teacher?: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
        } & ClassSubject_Key)[];
          timetable: ({
            id: UUIDString;
            classId: UUIDString;
            dayOfWeek: number;
            periodNumber: number;
            classSubjectId?: UUIDString | null;
            subjectId?: UUIDString | null;
            subject: string;
            topic?: string | null;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
              subjectRef?: {
                id: UUIDString;
                name: string;
              } & Subject_Key;
                schoolClass: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                  branchId: UUIDString;
                  classTeacherId?: UUIDString | null;
                } & SchoolClass_Key;
                  teacher: {
                    id: UUIDString;
                    name: string;
                    role: string;
                  } & User_Key;
          } & Timetable_Key)[];
            classWindowEntries: ({
              id: UUIDString;
              classId: UUIDString;
              date: DateString;
              periodNumber: number;
              classSubjectId?: UUIDString | null;
              subjectId?: UUIDString | null;
              subject: string;
              description: string;
              createdBy: UUIDString;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
                teacherId?: UUIDString | null;
              } & ClassSubject_Key;
                creator: {
                  id: UUIDString;
                  name: string;
                  role: string;
                } & User_Key;
            } & ClassWindowEntry_Key)[];
              assignments: ({
                id: UUIDString;
                classId: UUIDString;
                classSubjectId?: UUIDString | null;
                subjectId?: UUIDString | null;
                title: string;
                description?: string | null;
                fileUrl?: string | null;
                dueDate?: DateString | null;
                classSubject?: {
                  id: UUIDString;
                  subjectName: string;
                  teacherId?: UUIDString | null;
                } & ClassSubject_Key;
                  subjectRef?: {
                    id: UUIDString;
                    name: string;
                  } & Subject_Key;
              } & Assignment_Key)[];
}

export interface GetClassDailyFeedVariables {
  classId: UUIDString;
  date: DateString;
  dayOfWeek: number;
  studentLimit?: number;
}

export interface GetClassExamSchedulesData {
  examSchedules: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    academicYearId: UUIDString;
    classId: UUIDString;
    classSubjectId?: UUIDString | null;
    subjectId?: UUIDString | null;
    subject: string;
    examType: string;
    examLabel: string;
    examDate: DateString;
    startTime: string;
    endTime: string;
    maxMarks?: number | null;
    syllabus?: string | null;
    instructions?: string | null;
    createdBy: UUIDString;
    updatedBy: UUIDString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    classInfo: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
      classSubject?: {
        id: UUIDString;
        subjectName: string;
        teacherId?: UUIDString | null;
      } & ClassSubject_Key;
        subjectRef?: {
          id: UUIDString;
          name: string;
        } & Subject_Key;
          creator: {
            id: UUIDString;
            name: string;
            role: string;
          } & User_Key;
            updater: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
  } & ExamSchedule_Key)[];
}

export interface GetClassExamSchedulesVariables {
  classId: UUIDString;
}

export interface GetClassStudentsData {
  students: ({
    id: UUIDString;
    name: string;
    dob?: DateString | null;
    parentId?: UUIDString | null;
  } & Student_Key)[];
}

export interface GetClassStudentsVariables {
  classId: UUIDString;
}

export interface GetCurrentUserByVerifiedEmailData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    requiresPasswordSetup: boolean;
    organizationId?: UUIDString | null;
    branchId?: UUIDString | null;
    organization?: {
      id: UUIDString;
      name: string;
    } & Organization_Key;
      branch?: {
        id: UUIDString;
        name: string;
        address?: string | null;
      } & Branch_Key;
  } & User_Key)[];
}

export interface GetCurrentUserByVerifiedPhoneData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    requiresPasswordSetup: boolean;
    organizationId?: UUIDString | null;
    branchId?: UUIDString | null;
    organization?: {
      id: UUIDString;
      name: string;
    } & Organization_Key;
      branch?: {
        id: UUIDString;
        name: string;
        address?: string | null;
      } & Branch_Key;
  } & User_Key)[];
}

export interface GetCurrentUserContextData {
  users: ({
    id: UUIDString;
    firebaseUid: string;
    name: string;
    email: string;
    phone?: string | null;
    role: string;
    requiresPasswordSetup: boolean;
    organizationId?: UUIDString | null;
    branchId?: UUIDString | null;
    organization?: {
      id: UUIDString;
      name: string;
    } & Organization_Key;
      branch?: {
        id: UUIDString;
        name: string;
        address?: string | null;
      } & Branch_Key;
  } & User_Key)[];
}

export interface GetFeeManagementWorkspaceData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      academicYearId: UUIDString;
    } & SchoolClass_Key)[];
      students: ({
        id: UUIDString;
        name: string;
        admissionNumber?: string | null;
        parentPhone?: string | null;
        parentEmail?: string | null;
        classId: UUIDString;
        schoolClass: {
          id: UUIDString;
          grade: number;
          section: string;
          academicYearId: UUIDString;
        } & SchoolClass_Key;
          parent?: {
            id: UUIDString;
            name: string;
            email: string;
            phone?: string | null;
          } & User_Key;
      } & Student_Key)[];
        branchFeeSettings: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          reminderOnlyMode: boolean;
          closeRequiresPaid: boolean;
          createdAt: TimestampString;
          updatedAt: TimestampString;
        } & BranchFeeSetting_Key)[];
          feeStructures: ({
            id: UUIDString;
            organizationId: UUIDString;
            branchId: UUIDString;
            name: string;
            academicYearId?: UUIDString | null;
            isActive: boolean;
            createdAt: TimestampString;
            academicYear?: {
              id: UUIDString;
              name: string;
            } & AcademicYear_Key;
          } & FeeStructure_Key)[];
            feeComponents: ({
              id: UUIDString;
              feeStructureId: UUIDString;
              name: string;
              type: string;
              frequency: string;
            } & FeeComponent_Key)[];
              feeGradeMappings: ({
                id: UUIDString;
                feeStructureId: UUIDString;
                gradeFrom: number;
                gradeTo: number;
                totalAmount: number;
              } & FeeGradeMapping_Key)[];
                feeInstallments: ({
                  id: UUIDString;
                  feeStructureId: UUIDString;
                  name: string;
                  amount: number;
                  dueDate: DateString;
                } & FeeInstallment_Key)[];
                  feeDiscounts: ({
                    id: UUIDString;
                    studentId: UUIDString;
                    feeStructureId: UUIDString;
                    feeComponentId?: UUIDString | null;
                    discountType: string;
                    value: number;
                    reason: string;
                    appliesTo: string;
                    status: string;
                    createdAt: TimestampString;
                    student: {
                      id: UUIDString;
                      name: string;
                      admissionNumber?: string | null;
                    } & Student_Key;
                      feeStructure: {
                        id: UUIDString;
                        name: string;
                      } & FeeStructure_Key;
                        feeComponent?: {
                          id: UUIDString;
                          name: string;
                        } & FeeComponent_Key;
                  } & FeeDiscount_Key)[];
                    studentFeeAssignments: ({
                      id: UUIDString;
                      studentId: UUIDString;
                      feeStructureId: UUIDString;
                      totalAmount: number;
                      assignedDate: DateString;
                      student: {
                        id: UUIDString;
                        name: string;
                        admissionNumber?: string | null;
                        parentPhone?: string | null;
                        schoolClass: {
                          id: UUIDString;
                          grade: number;
                          section: string;
                          academicYearId: UUIDString;
                        } & SchoolClass_Key;
                      } & Student_Key;
                        feeStructure: {
                          id: UUIDString;
                          name: string;
                        } & FeeStructure_Key;
                    } & StudentFeeAssignment_Key)[];
                      nonAcademicFeeItems: ({
                        id: UUIDString;
                        organizationId: UUIDString;
                        branchId: UUIDString;
                        title: string;
                        amount: number;
                        dueDate: DateString;
                        category: string;
                        description?: string | null;
                        isActive: boolean;
                        createdAt: TimestampString;
                      } & NonAcademicFeeItem_Key)[];
                        nonAcademicFeeAssignments: ({
                          id: UUIDString;
                          studentId: UUIDString;
                          nonAcademicFeeItemId: UUIDString;
                          totalAmount: number;
                          assignedDate: DateString;
                          status: string;
                          paidDate?: DateString | null;
                          closedAt?: TimestampString | null;
                          statusNote?: string | null;
                          updatedAt: TimestampString;
                          student: {
                            id: UUIDString;
                            name: string;
                            admissionNumber?: string | null;
                            parentPhone?: string | null;
                            schoolClass: {
                              id: UUIDString;
                              grade: number;
                              section: string;
                              academicYearId: UUIDString;
                            } & SchoolClass_Key;
                          } & Student_Key;
                            nonAcademicFeeItem: {
                              id: UUIDString;
                              title: string;
                              amount: number;
                              dueDate: DateString;
                              category: string;
                            } & NonAcademicFeeItem_Key;
                        } & NonAcademicFeeAssignment_Key)[];
                          feePayments: ({
                            id: UUIDString;
                            studentId: UUIDString;
                            amountPaid: number;
                            paymentDate: DateString;
                            paymentMode: string;
                            reference?: string | null;
                            student: {
                              id: UUIDString;
                              name: string;
                            } & Student_Key;
                          } & FeePayment_Key)[];
                            feeReceipts: ({
                              id: UUIDString;
                              organizationId: UUIDString;
                              branchId: UUIDString;
                              studentId: UUIDString;
                              feePaymentId: UUIDString;
                              receiptNumber: string;
                              status: string;
                              feeTitle: string;
                              feeCategory: string;
                              subtotalAmount: number;
                              discountAmount: number;
                              paidAmount: number;
                              balanceAfterPayment: number;
                              paymentMode: string;
                              paymentReference?: string | null;
                              receiptMetadata?: string | null;
                              issuedBy: UUIDString;
                              issuedAt: TimestampString;
                              downloadedAt?: TimestampString | null;
                              student: {
                                id: UUIDString;
                                name: string;
                                admissionNumber?: string | null;
                                parentPhone?: string | null;
                                schoolClass: {
                                  id: UUIDString;
                                  grade: number;
                                  section: string;
                                  academicYearId: UUIDString;
                                } & SchoolClass_Key;
                              } & Student_Key;
                                feePayment: {
                                  id: UUIDString;
                                  amountPaid: number;
                                  paymentDate: DateString;
                                  paymentMode: string;
                                  reference?: string | null;
                                } & FeePayment_Key;
                                  issuer: {
                                    id: UUIDString;
                                    name: string;
                                  } & User_Key;
                            } & FeeReceipt_Key)[];
                              paymentGatewayReconciliations: ({
                                id: UUIDString;
                                organizationId: UUIDString;
                                branchId: UUIDString;
                                feePaymentId: UUIDString;
                                provider: string;
                                providerOrderId?: string | null;
                                providerPaymentId?: string | null;
                                externalReference?: string | null;
                                expectedAmount: number;
                                receivedAmount?: number | null;
                                currency: string;
                                status: string;
                                reconciledBy?: UUIDString | null;
                                reconciledAt?: TimestampString | null;
                                createdAt: TimestampString;
                                updatedAt: TimestampString;
                              } & PaymentGatewayReconciliation_Key)[];
                                feeReminders: ({
                                  id: UUIDString;
                                  studentId: UUIDString;
                                  message: string;
                                  sentAt: TimestampString;
                                  category: string;
                                  status: string;
                                  student: {
                                    id: UUIDString;
                                    name: string;
                                    parentPhone?: string | null;
                                  } & Student_Key;
                                } & FeeReminder_Key)[];
}

export interface GetFeeManagementWorkspaceVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}

export interface GetLeaveWorkspaceData {
  currentUser: ({
    id: UUIDString;
    name: string;
    role: string;
    branchId?: UUIDString | null;
  } & User_Key)[];
    students: ({
      id: UUIDString;
      name: string;
      classId: UUIDString;
      schoolClass: {
        id: UUIDString;
        grade: number;
        section: string;
        classTeacherId?: UUIDString | null;
      } & SchoolClass_Key;
    } & Student_Key)[];
      classes: ({
        id: UUIDString;
        grade: number;
        section: string;
        classTeacherId?: UUIDString | null;
      } & SchoolClass_Key)[];
        leaveRequests: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          studentId?: UUIDString | null;
          classId?: UUIDString | null;
          requesterId: UUIDString;
          approverId?: UUIDString | null;
          leaveType: string;
          fromDate: DateString;
          toDate: DateString;
          reason: string;
          status: string;
          approverComment?: string | null;
          createdAt: TimestampString;
          student?: {
            id: UUIDString;
            name: string;
            parentId?: UUIDString | null;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              classTeacherId?: UUIDString | null;
            } & SchoolClass_Key;
              parent?: {
                id: UUIDString;
                name: string;
                phone?: string | null;
                email: string;
              } & User_Key;
          } & Student_Key;
            requester: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
              approver?: {
                id: UUIDString;
                name: string;
                role: string;
              } & User_Key;
        } & LeaveRequest_Key)[];
}

export interface GetLeaveWorkspaceVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}

export interface GetOrganizationBranchesData {
  branches: ({
    id: UUIDString;
    name: string;
    address?: string | null;
    organizationId: UUIDString;
  } & Branch_Key)[];
}

export interface GetOrganizationBranchesVariables {
  organizationId: UUIDString;
}

export interface GetParentEventsData {
  events: ({
    id: UUIDString;
    branchId: UUIDString;
    title: string;
    description?: string | null;
    eventDate: DateString;
  } & Event_Key)[];
}

export interface GetParentEventsVariables {
  branchId: UUIDString;
  date: DateString;
}

export interface GetParentWorkspaceData {
  students: ({
    id: UUIDString;
    name: string;
    dob?: DateString | null;
    classId: UUIDString;
    schoolClass: {
      id: UUIDString;
      grade: number;
      section: string;
      branchId: UUIDString;
    } & SchoolClass_Key;
  } & Student_Key)[];
    studentLanguageSelections: ({
      id: UUIDString;
      studentId: UUIDString;
      languageOptionId: UUIDString;
      classSubjectId?: UUIDString | null;
      languageSlot: string;
      languageOption: {
        id: UUIDString;
        name: string;
        code?: string | null;
      } & LanguageOption_Key;
        classSubject?: {
          id: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
        } & ClassSubject_Key;
    } & StudentLanguageSelection_Key)[];
      attendance: ({
        id: UUIDString;
        studentId: UUIDString;
        classId: UUIDString;
        date: DateString;
        status: string;
      } & Attendance_Key)[];
        marks: ({
          id: UUIDString;
          studentId: UUIDString;
          classSubjectId?: UUIDString | null;
          subjectId?: UUIDString | null;
          subject: string;
          examType: string;
          marks: number;
          maxMarks?: number | null;
          classSubject?: {
            id: UUIDString;
            subjectName: string;
          } & ClassSubject_Key;
        } & Mark_Key)[];
          studentFeeAssignments: ({
            id: UUIDString;
            studentId: UUIDString;
            feeStructureId: UUIDString;
            totalAmount: number;
            assignedDate: DateString;
            feeStructure: {
              id: UUIDString;
              name: string;
            } & FeeStructure_Key;
          } & StudentFeeAssignment_Key)[];
            feeDiscounts: ({
              id: UUIDString;
              studentId: UUIDString;
              feeStructureId: UUIDString;
              feeComponentId?: UUIDString | null;
              discountType: string;
              value: number;
              reason: string;
              appliesTo: string;
              status: string;
              feeStructure: {
                id: UUIDString;
                name: string;
              } & FeeStructure_Key;
                feeComponent?: {
                  id: UUIDString;
                  name: string;
                } & FeeComponent_Key;
            } & FeeDiscount_Key)[];
              nonAcademicFeeAssignments: ({
                id: UUIDString;
                studentId: UUIDString;
                nonAcademicFeeItemId: UUIDString;
                totalAmount: number;
                assignedDate: DateString;
                status: string;
                paidDate?: DateString | null;
                closedAt?: TimestampString | null;
                statusNote?: string | null;
                updatedAt: TimestampString;
                nonAcademicFeeItem: {
                  id: UUIDString;
                  title: string;
                  amount: number;
                  dueDate: DateString;
                  category: string;
                  description?: string | null;
                } & NonAcademicFeeItem_Key;
              } & NonAcademicFeeAssignment_Key)[];
                feePayments: ({
                  id: UUIDString;
                  studentId: UUIDString;
                  amountPaid: number;
                  paymentDate: DateString;
                  paymentMode: string;
                  reference?: string | null;
                } & FeePayment_Key)[];
                  feeReceipts: ({
                    id: UUIDString;
                    organizationId: UUIDString;
                    branchId: UUIDString;
                    studentId: UUIDString;
                    feePaymentId: UUIDString;
                    receiptNumber: string;
                    status: string;
                    feeTitle: string;
                    feeCategory: string;
                    subtotalAmount: number;
                    discountAmount: number;
                    paidAmount: number;
                    balanceAfterPayment: number;
                    paymentMode: string;
                    paymentReference?: string | null;
                    receiptMetadata?: string | null;
                    issuedBy: UUIDString;
                    issuedAt: TimestampString;
                    downloadedAt?: TimestampString | null;
                    student: {
                      id: UUIDString;
                      name: string;
                      admissionNumber?: string | null;
                      schoolClass: {
                        id: UUIDString;
                        grade: number;
                        section: string;
                        academicYearId: UUIDString;
                      } & SchoolClass_Key;
                    } & Student_Key;
                      feePayment: {
                        id: UUIDString;
                        amountPaid: number;
                        paymentDate: DateString;
                        paymentMode: string;
                        reference?: string | null;
                      } & FeePayment_Key;
                        issuer: {
                          id: UUIDString;
                          name: string;
                        } & User_Key;
                  } & FeeReceipt_Key)[];
                    feeReminders: ({
                      id: UUIDString;
                      studentId: UUIDString;
                      message: string;
                      sentAt: TimestampString;
                      category: string;
                      status: string;
                    } & FeeReminder_Key)[];
                      notifications: ({
                        id: UUIDString;
                        title: string;
                        message: string;
                        type: string;
                        classId?: UUIDString | null;
                        studentId?: UUIDString | null;
                        clickAction?: string | null;
                        metadata?: string | null;
                        isRead: boolean;
                        createdAt: TimestampString;
                      } & Notification_Key)[];
                        leaveRequests: ({
                          id: UUIDString;
                          organizationId: UUIDString;
                          branchId: UUIDString;
                          studentId?: UUIDString | null;
                          classId?: UUIDString | null;
                          requesterId: UUIDString;
                          approverId?: UUIDString | null;
                          leaveType: string;
                          fromDate: DateString;
                          toDate: DateString;
                          reason: string;
                          status: string;
                          approverComment?: string | null;
                          createdAt: TimestampString;
                          student?: {
                            id: UUIDString;
                            name: string;
                            schoolClass: {
                              id: UUIDString;
                              grade: number;
                              section: string;
                            } & SchoolClass_Key;
                          } & Student_Key;
                            approver?: {
                              id: UUIDString;
                              name: string;
                              role: string;
                            } & User_Key;
                        } & LeaveRequest_Key)[];
                          academicFeeEntries: ({
                            id: UUIDString;
                            studentId: UUIDString;
                            classId?: UUIDString | null;
                            name: string;
                            amount: number;
                            dueDate: DateString;
                            status: string;
                            paidDate?: DateString | null;
                            closedAt?: TimestampString | null;
                            statusNote?: string | null;
                            createdAt: TimestampString;
                            updatedAt: TimestampString;
                            academicYear: {
                              id: UUIDString;
                              name: string;
                            } & AcademicYear_Key;
                              student: {
                                id: UUIDString;
                                name: string;
                                schoolClass: {
                                  id: UUIDString;
                                  grade: number;
                                  section: string;
                                } & SchoolClass_Key;
                              } & Student_Key;
                          } & AcademicFeeEntry_Key)[];
}

export interface GetParentWorkspaceVariables {
  date: DateString;
  limit?: number;
  offset?: number;
}

export interface GetPeriodAttendanceByDateData {
  periodAttendanceRecords: ({
    id: UUIDString;
    studentId: UUIDString;
    classId: UUIDString;
    date: DateString;
    periodNumber: number;
    status: string;
    teacherId?: UUIDString | null;
    student: {
      id: UUIDString;
      name: string;
    } & Student_Key;
      teacher?: {
        id: UUIDString;
        name: string;
      } & User_Key;
  } & PeriodAttendance_Key)[];
}

export interface GetPeriodAttendanceByDateVariables {
  classId: UUIDString;
  date: DateString;
}

export interface GetPlatformAdminOrganizationsData {
  users: ({
    id: UUIDString;
    role: string;
  } & User_Key)[];
    organizations: ({
      id: UUIDString;
      name: string;
      createdAt: TimestampString;
    } & Organization_Key)[];
}

export interface GetPlatformAdminOrganizationsVariables {
  limit?: number;
  offset?: number;
}

export interface GetPrincipalSetupData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
    attendanceMode?: string | null;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      classTeacherId?: UUIDString | null;
      classTeacher?: {
        id: UUIDString;
        name: string;
      } & User_Key;
        academicYearId: UUIDString;
    } & SchoolClass_Key)[];
      subjects: ({
        id: UUIDString;
        name: string;
        organizationId: UUIDString;
        branchId: UUIDString;
        isActive: boolean;
      } & Subject_Key)[];
        schoolSyllabusConfigs: ({
          id: UUIDString;
          organizationId: UUIDString;
          branchId: UUIDString;
          syllabusId: UUIDString;
          academicYearId: UUIDString;
          syllabus: {
            id: UUIDString;
            name: string;
            description?: string | null;
          } & SyllabusBoard_Key;
        } & SchoolSyllabusConfig_Key)[];
          classSubjects: ({
            id: UUIDString;
            classId: UUIDString;
            subjectName: string;
            teacherId?: UUIDString | null;
            isActive: boolean;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              academicYearId: UUIDString;
            } & SchoolClass_Key;
              teacher?: {
                id: UUIDString;
                name: string;
                role: string;
              } & User_Key;
          } & ClassSubject_Key)[];
            teacherSubjectAssignments: ({
              id: UUIDString;
              teacherId: UUIDString;
              subjectId: UUIDString;
              teacher: {
                id: UUIDString;
                name: string;
                role: string;
              } & User_Key;
                subject: {
                  id: UUIDString;
                  name: string;
                } & Subject_Key;
            } & TeacherSubjectAssignment_Key)[];
              teacherClassAssignments: ({
                id: UUIDString;
                teacherId: UUIDString;
                classId: UUIDString;
                teacher: {
                  id: UUIDString;
                  name: string;
                  role: string;
                } & User_Key;
                  schoolClass: {
                    id: UUIDString;
                    grade: number;
                    section: string;
                    academicYearId: UUIDString;
                  } & SchoolClass_Key;
              } & TeacherClassAssignment_Key)[];
                teacherSubjects: ({
                  id: UUIDString;
                  teacherId: UUIDString;
                  classId: UUIDString;
                  classSubjectId?: UUIDString | null;
                  subjectName: string;
                  teacher: {
                    id: UUIDString;
                    name: string;
                    role: string;
                  } & User_Key;
                    classSubject?: {
                      id: UUIDString;
                      subjectName: string;
                      teacherId?: UUIDString | null;
                    } & ClassSubject_Key;
                      schoolClass: {
                        id: UUIDString;
                        grade: number;
                        section: string;
                        academicYearId: UUIDString;
                      } & SchoolClass_Key;
                } & TeacherSubject_Key)[];
                  languageOptions: ({
                    id: UUIDString;
                    organizationId: UUIDString;
                    branchId: UUIDString;
                    name: string;
                    code?: string | null;
                    displayOrder: number;
                    isActive: boolean;
                    createdAt: TimestampString;
                  } & LanguageOption_Key)[];
                    gradeLanguageRules: ({
                      id: UUIDString;
                      organizationId: UUIDString;
                      branchId: UUIDString;
                      grade: number;
                      studentChoiceEnabled: boolean;
                      firstLanguageRequired: boolean;
                      secondLanguageRequired: boolean;
                      thirdLanguageEnabled: boolean;
                      thirdLanguageRequired: boolean;
                      createdAt: TimestampString;
                      updatedAt: TimestampString;
                    } & GradeLanguageRule_Key)[];
                      gradeLanguageRuleOptions: ({
                        id: UUIDString;
                        gradeLanguageRuleId: UUIDString;
                        languageOptionId: UUIDString;
                        languageSlot: string;
                        isDefault: boolean;
                        gradeLanguageRule: {
                          id: UUIDString;
                          grade: number;
                        } & GradeLanguageRule_Key;
                          languageOption: {
                            id: UUIDString;
                            name: string;
                            code?: string | null;
                          } & LanguageOption_Key;
                      } & GradeLanguageRuleOption_Key)[];
                        studentLanguageSelections: ({
                          id: UUIDString;
                          studentId: UUIDString;
                          languageOptionId: UUIDString;
                          classSubjectId?: UUIDString | null;
                          languageSlot: string;
                          student: {
                            id: UUIDString;
                            name: string;
                            classId: UUIDString;
                            schoolClass: {
                              id: UUIDString;
                              grade: number;
                              section: string;
                              academicYearId: UUIDString;
                            } & SchoolClass_Key;
                          } & Student_Key;
                            languageOption: {
                              id: UUIDString;
                              name: string;
                              code?: string | null;
                            } & LanguageOption_Key;
                              classSubject?: {
                                id: UUIDString;
                                subjectName: string;
                                teacherId?: UUIDString | null;
                              } & ClassSubject_Key;
                        } & StudentLanguageSelection_Key)[];
                          feeConfigs: ({
                            id: UUIDString;
                            name: string;
                            amount: number;
                            frequency: string;
                            isActive: boolean;
                          } & FeeConfig_Key)[];
                            feeStructures: ({
                              id: UUIDString;
                              name: string;
                              academicYearId?: UUIDString | null;
                              isActive: boolean;
                            } & FeeStructure_Key)[];
                              branchFeeSettings: ({
                                id: UUIDString;
                                organizationId: UUIDString;
                                branchId: UUIDString;
                                reminderOnlyMode: boolean;
                                closeRequiresPaid: boolean;
                                createdAt: TimestampString;
                                updatedAt: TimestampString;
                              } & BranchFeeSetting_Key)[];
                                holidays: ({
                                  id: UUIDString;
                                  title: string;
                                  date: DateString;
                                  description?: string | null;
                                } & Holiday_Key)[];
                                  events: ({
                                    id: UUIDString;
                                    title: string;
                                    description?: string | null;
                                    eventDate: DateString;
                                  } & Event_Key)[];
}

export interface GetPrincipalSetupVariables {
  branchId: UUIDString;
  limit?: number;
  offset?: number;
}

export interface GetSchoolSetupProgressData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
    attendanceMode?: string | null;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      academicYearId: UUIDString;
      classTeacherId?: UUIDString | null;
    } & SchoolClass_Key)[];
      subjects: ({
        id: UUIDString;
        name: string;
      } & Subject_Key)[];
        schoolSyllabusConfigs: ({
          id: UUIDString;
          academicYearId: UUIDString;
          syllabusId: UUIDString;
          syllabus: {
            id: UUIDString;
            name: string;
          } & SyllabusBoard_Key;
        } & SchoolSyllabusConfig_Key)[];
          classSubjects: ({
            id: UUIDString;
            classId: UUIDString;
            subjectName: string;
            teacherId?: UUIDString | null;
          } & ClassSubject_Key)[];
            users: ({
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key)[];
              teacherSubjectAssignments: ({
                id: UUIDString;
                teacherId: UUIDString;
                subjectId: UUIDString;
              } & TeacherSubjectAssignment_Key)[];
                teacherClassAssignments: ({
                  id: UUIDString;
                  teacherId: UUIDString;
                  classId: UUIDString;
                } & TeacherClassAssignment_Key)[];
                  teacherSubjects: ({
                    id: UUIDString;
                    teacherId: UUIDString;
                    classId: UUIDString;
                    classSubjectId?: UUIDString | null;
                    subjectName: string;
                  } & TeacherSubject_Key)[];
                    students: ({
                      id: UUIDString;
                    } & Student_Key)[];
                      feeConfigs: ({
                        id: UUIDString;
                      } & FeeConfig_Key)[];
                        timetable: ({
                          id: UUIDString;
                        } & Timetable_Key)[];
                          holidays: ({
                            id: UUIDString;
                          } & Holiday_Key)[];
}

export interface GetSchoolSetupProgressVariables {
  branchId: UUIDString;
}

export interface GetStudentExitRecordsData {
  studentAcademicRecords: ({
    id: UUIDString;
    studentId: UUIDString;
    academicYearId: UUIDString;
    fromClassId?: UUIDString | null;
    classId?: UUIDString | null;
    action: string;
    status: string;
    actionDate: DateString;
    notes?: string | null;
    student: {
      id: UUIDString;
      name: string;
      dob?: DateString | null;
      status: string;
      exitDate?: DateString | null;
      exitReason?: string | null;
      parent?: {
        id: UUIDString;
        name: string;
        email: string;
        phone?: string | null;
      } & User_Key;
    } & Student_Key;
      academicYear: {
        id: UUIDString;
        name: string;
      } & AcademicYear_Key;
        schoolClass?: {
          id: UUIDString;
          grade: number;
          section: string;
          academicYearId: UUIDString;
        } & SchoolClass_Key;
          previousClass?: {
            id: UUIDString;
            grade: number;
            section: string;
            academicYearId: UUIDString;
          } & SchoolClass_Key;
            creator: {
              id: UUIDString;
              name: string;
            } & User_Key;
  } & StudentAcademicRecord_Key)[];
}

export interface GetStudentExitRecordsVariables {
  branchId: UUIDString;
  academicYearId: UUIDString;
  status: string;
  limit?: number;
  offset?: number;
}

export interface GetStudentPromotionWorkspaceData {
  academicYears: ({
    id: UUIDString;
    name: string;
    startDate: DateString;
    endDate: DateString;
    isActive: boolean;
  } & AcademicYear_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
      academicYearId: UUIDString;
      classTeacherId?: UUIDString | null;
      classTeacher?: {
        id: UUIDString;
        name: string;
      } & User_Key;
    } & SchoolClass_Key)[];
      students: ({
        id: UUIDString;
        name: string;
        dob?: DateString | null;
        status: string;
        classId: UUIDString;
        parentId?: UUIDString | null;
        schoolClass: {
          id: UUIDString;
          grade: number;
          section: string;
          academicYearId: UUIDString;
        } & SchoolClass_Key;
          parent?: {
            id: UUIDString;
            name: string;
            email: string;
            phone?: string | null;
            role: string;
          } & User_Key;
      } & Student_Key)[];
        studentAcademicRecords: ({
          id: UUIDString;
          studentId: UUIDString;
          academicYearId: UUIDString;
          fromClassId?: UUIDString | null;
          classId?: UUIDString | null;
          action: string;
          status: string;
          actionDate: DateString;
          notes?: string | null;
          student: {
            id: UUIDString;
            name: string;
          } & Student_Key;
            academicYear: {
              id: UUIDString;
              name: string;
            } & AcademicYear_Key;
              schoolClass?: {
                id: UUIDString;
                grade: number;
                section: string;
                academicYearId: UUIDString;
              } & SchoolClass_Key;
                previousClass?: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                  academicYearId: UUIDString;
                } & SchoolClass_Key;
                  creator: {
                    id: UUIDString;
                    name: string;
                  } & User_Key;
        } & StudentAcademicRecord_Key)[];
}

export interface GetStudentPromotionWorkspaceVariables {
  branchId: UUIDString;
  sourceAcademicYearId: UUIDString;
  limit?: number;
  offset?: number;
}

export interface GetStudentsByVerifiedParentEmailData {
  students: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    classId: UUIDString;
    parentId?: UUIDString | null;
    name: string;
    parentPhone?: string | null;
    parentEmail?: string | null;
    fatherName?: string | null;
    motherName?: string | null;
    schoolClass: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
  } & Student_Key)[];
}

export interface GetStudentsByVerifiedParentPhoneData {
  students: ({
    id: UUIDString;
    organizationId: UUIDString;
    branchId: UUIDString;
    classId: UUIDString;
    parentId?: UUIDString | null;
    name: string;
    parentPhone?: string | null;
    parentEmail?: string | null;
    fatherName?: string | null;
    motherName?: string | null;
    schoolClass: {
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key;
  } & Student_Key)[];
}

export interface GetSyllabusBoardsData {
  syllabusBoards: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    isActive: boolean;
  } & SyllabusBoard_Key)[];
}

export interface GetSyllabusConfigurationData {
  syllabusBoards: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    isActive: boolean;
  } & SyllabusBoard_Key)[];
    schoolSyllabusConfigs: ({
      id: UUIDString;
      organizationId: UUIDString;
      branchId: UUIDString;
      syllabusId: UUIDString;
      academicYearId: UUIDString;
      syllabus: {
        id: UUIDString;
        name: string;
        description?: string | null;
      } & SyllabusBoard_Key;
    } & SchoolSyllabusConfig_Key)[];
      classes: ({
        id: UUIDString;
        grade: number;
        section: string;
        academicYearId: UUIDString;
        classTeacherId?: UUIDString | null;
        classTeacher?: {
          id: UUIDString;
          name: string;
          role: string;
        } & User_Key;
      } & SchoolClass_Key)[];
        classSubjects: ({
          id: UUIDString;
          classId: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
          isActive: boolean;
          schoolClass: {
            id: UUIDString;
            grade: number;
            section: string;
            academicYearId: UUIDString;
          } & SchoolClass_Key;
            teacher?: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
        } & ClassSubject_Key)[];
          teacherSubjects: ({
            id: UUIDString;
            teacherId: UUIDString;
            classId: UUIDString;
            classSubjectId?: UUIDString | null;
            subjectName: string;
            teacher: {
              id: UUIDString;
              name: string;
              role: string;
            } & User_Key;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
                teacherId?: UUIDString | null;
              } & ClassSubject_Key;
                schoolClass: {
                  id: UUIDString;
                  grade: number;
                  section: string;
                  academicYearId: UUIDString;
                } & SchoolClass_Key;
          } & TeacherSubject_Key)[];
}

export interface GetSyllabusConfigurationVariables {
  branchId: UUIDString;
  academicYearId: UUIDString;
}

export interface GetSyllabusSubjectsData {
  syllabusSubjects: ({
    id: UUIDString;
    syllabusId: UUIDString;
    grade: number;
    subjectName: string;
  } & SyllabusSubject_Key)[];
}

export interface GetSyllabusSubjectsVariables {
  syllabusId: UUIDString;
}

export interface GetTeacherWorkspaceData {
  users: ({
    id: UUIDString;
    name: string;
    role: string;
    phone?: string | null;
    branchId?: UUIDString | null;
  } & User_Key)[];
    classes: ({
      id: UUIDString;
      grade: number;
      section: string;
    } & SchoolClass_Key)[];
      timetable: ({
        id: UUIDString;
        classId: UUIDString;
        dayOfWeek: number;
        periodNumber: number;
        classSubjectId?: UUIDString | null;
        subjectId?: UUIDString | null;
        subject: string;
        topic?: string | null;
        classSubject?: {
          id: UUIDString;
          subjectName: string;
          teacherId?: UUIDString | null;
        } & ClassSubject_Key;
          subjectRef?: {
            id: UUIDString;
            name: string;
          } & Subject_Key;
            schoolClass: {
              id: UUIDString;
              grade: number;
              section: string;
              classTeacherId?: UUIDString | null;
            } & SchoolClass_Key;
      } & Timetable_Key)[];
        teacherSubjects: ({
          id: UUIDString;
          teacherId: UUIDString;
          classId: UUIDString;
          classSubjectId?: UUIDString | null;
          subjectName: string;
          schoolClass: {
            id: UUIDString;
            grade: number;
            section: string;
          } & SchoolClass_Key;
            classSubject?: {
              id: UUIDString;
              subjectName: string;
              teacherId?: UUIDString | null;
            } & ClassSubject_Key;
        } & TeacherSubject_Key)[];
          assignments: ({
            id: UUIDString;
            classId: UUIDString;
            classSubjectId?: UUIDString | null;
            subjectId?: UUIDString | null;
            title: string;
            description?: string | null;
            fileUrl?: string | null;
            dueDate?: DateString | null;
          } & Assignment_Key)[];
            classWindowEntries: ({
              id: UUIDString;
              classId: UUIDString;
              date: DateString;
              periodNumber: number;
              classSubjectId?: UUIDString | null;
              subjectId?: UUIDString | null;
              subject: string;
              classSubject?: {
                id: UUIDString;
                subjectName: string;
              } & ClassSubject_Key;
                description: string;
            } & ClassWindowEntry_Key)[];
}

export interface GetTeacherWorkspaceVariables {
  date: DateString;
  limit?: number;
  offset?: number;
}

export interface GradeLanguageRuleOption_Key {
  id: UUIDString;
  __typename?: 'GradeLanguageRuleOption_Key';
}

export interface GradeLanguageRule_Key {
  id: UUIDString;
  __typename?: 'GradeLanguageRule_Key';
}

export interface Holiday_Key {
  id: UUIDString;
  __typename?: 'Holiday_Key';
}

export interface LanguageOption_Key {
  id: UUIDString;
  __typename?: 'LanguageOption_Key';
}

export interface LeaveRequest_Key {
  id: UUIDString;
  __typename?: 'LeaveRequest_Key';
}

export interface LinkCurrentParentAccountData {
  user_update?: User_Key | null;
}

export interface LinkCurrentParentAccountVariables {
  userId: UUIDString;
}

export interface LinkStudentParentData {
  student_update?: Student_Key | null;
}

export interface LinkStudentParentVariables {
  studentId: UUIDString;
  parentId: UUIDString;
}

export interface MarkFeeReceiptDownloadedData {
  feeReceipt_update?: FeeReceipt_Key | null;
}

export interface MarkFeeReceiptDownloadedVariables {
  feeReceiptId: UUIDString;
}

export interface MarkNotificationReadData {
  notification_update?: Notification_Key | null;
}

export interface MarkNotificationReadVariables {
  notificationId: UUIDString;
}

export interface Mark_Key {
  id: UUIDString;
  __typename?: 'Mark_Key';
}

export interface Material_Key {
  id: UUIDString;
  __typename?: 'Material_Key';
}

export interface Memo_Key {
  id: UUIDString;
  __typename?: 'Memo_Key';
}

export interface NonAcademicFeeAssignment_Key {
  id: UUIDString;
  __typename?: 'NonAcademicFeeAssignment_Key';
}

export interface NonAcademicFeeItem_Key {
  id: UUIDString;
  __typename?: 'NonAcademicFeeItem_Key';
}

export interface Notification_Key {
  id: UUIDString;
  __typename?: 'Notification_Key';
}

export interface Organization_Key {
  id: UUIDString;
  __typename?: 'Organization_Key';
}

export interface Parent_Key {
  id: UUIDString;
  __typename?: 'Parent_Key';
}

export interface PassoutStudentData {
  student_update?: Student_Key | null;
  studentAcademicRecord_insert: StudentAcademicRecord_Key;
}

export interface PassoutStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  sourceClassId: UUIDString;
  academicYearId: UUIDString;
  actionDate: DateString;
  createdBy: UUIDString;
  notes?: string | null;
}

export interface PaymentGatewayReconciliation_Key {
  id: UUIDString;
  __typename?: 'PaymentGatewayReconciliation_Key';
}

export interface PeriodAttendance_Key {
  id: UUIDString;
  __typename?: 'PeriodAttendance_Key';
}

export interface PromoteStudentData {
  student_update?: Student_Key | null;
  studentAcademicRecord_insert: StudentAcademicRecord_Key;
}

export interface PromoteStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  sourceClassId: UUIDString;
  targetClassId: UUIDString;
  targetAcademicYearId: UUIDString;
  actionDate: DateString;
  createdBy: UUIDString;
  notes?: string | null;
}

export interface RecordAttendanceData {
  attendanceRecord_insert: Attendance_Key;
}

export interface RecordAttendanceVariables {
  studentId: UUIDString;
  classId: UUIDString;
  date: DateString;
  status: string;
}

export interface RecordFeePaymentData {
  feePayment_insert: FeePayment_Key;
}

export interface RecordFeePaymentVariables {
  studentId: UUIDString;
  amountPaid: number;
  paymentDate: DateString;
  paymentMode: string;
  reference?: string | null;
}

export interface RecordFeePaymentWithReceiptData {
  feePayment_insert: FeePayment_Key;
  feeReceipt_insert: FeeReceipt_Key;
  paymentGatewayReconciliation_insert: PaymentGatewayReconciliation_Key;
}

export interface RecordFeePaymentWithReceiptVariables {
  paymentId: UUIDString;
  receiptId: UUIDString;
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  amountPaid: number;
  paymentDate: DateString;
  paymentMode: string;
  reference?: string | null;
  receiptNumber: string;
  feeTitle: string;
  feeCategory: string;
  subtotalAmount: number;
  discountAmount?: number;
  balanceAfterPayment?: number;
  paymentReference?: string | null;
  receiptMetadata?: string | null;
  issuedBy: UUIDString;
  gatewayProvider?: string;
  gatewayOrderId?: string | null;
  gatewayPaymentId?: string | null;
  gatewaySignature?: string | null;
  gatewayExternalReference?: string | null;
  gatewayExpectedAmount: number;
  gatewayReceivedAmount?: number | null;
  gatewayCurrency?: string;
  gatewayStatus?: string;
  gatewayRawPayload?: string | null;
}

export interface RecordLeaveAttendanceData {
  attendanceRecord_insert: Attendance_Key;
}

export interface RecordLeaveAttendanceVariables {
  studentId: UUIDString;
  classId: UUIDString;
  date: DateString;
}

export interface RecordPeriodAttendanceData {
  periodAttendance_insert: PeriodAttendance_Key;
}

export interface RecordPeriodAttendanceVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  classId: UUIDString;
  date: DateString;
  periodNumber: number;
  status: string;
  teacherId?: UUIDString | null;
}

export interface RegisterDeviceTokenData {
  deviceToken_insert: DeviceToken_Key;
}

export interface RegisterDeviceTokenVariables {
  userId: UUIDString;
  token: string;
  platform?: string;
  deviceId?: string | null;
}

export interface RemoveClassSubjectData {
  classSubject_update?: ClassSubject_Key | null;
}

export interface RemoveClassSubjectVariables {
  classSubjectId: UUIDString;
}

export interface RemoveTeacherSubjectData {
  teacherSubjectAssignment_delete?: TeacherSubjectAssignment_Key | null;
}

export interface RemoveTeacherSubjectVariables {
  id: UUIDString;
}

export interface RenameClassSubjectData {
  classSubject_update?: ClassSubject_Key | null;
}

export interface RenameClassSubjectVariables {
  classSubjectId: UUIDString;
  subjectName: string;
}

export interface SchoolClass_Key {
  id: UUIDString;
  __typename?: 'SchoolClass_Key';
}

export interface SchoolSyllabusConfig_Key {
  id: UUIDString;
  __typename?: 'SchoolSyllabusConfig_Key';
}

export interface SetAttendanceModeData {
  academicYear_update?: AcademicYear_Key | null;
}

export interface SetAttendanceModeVariables {
  academicYearId: UUIDString;
  attendanceMode: string;
}

export interface Staff_Key {
  id: UUIDString;
  __typename?: 'Staff_Key';
}

export interface StudentAcademicRecord_Key {
  id: UUIDString;
  __typename?: 'StudentAcademicRecord_Key';
}

export interface StudentFeeAssignment_Key {
  id: UUIDString;
  __typename?: 'StudentFeeAssignment_Key';
}

export interface StudentLanguageSelection_Key {
  id: UUIDString;
  __typename?: 'StudentLanguageSelection_Key';
}

export interface Student_Key {
  id: UUIDString;
  __typename?: 'Student_Key';
}

export interface Subject_Key {
  id: UUIDString;
  __typename?: 'Subject_Key';
}

export interface SyllabusBoard_Key {
  id: UUIDString;
  __typename?: 'SyllabusBoard_Key';
}

export interface SyllabusSubject_Key {
  id: UUIDString;
  __typename?: 'SyllabusSubject_Key';
}

export interface TeacherClassAssignment_Key {
  id: UUIDString;
  __typename?: 'TeacherClassAssignment_Key';
}

export interface TeacherSubjectAssignment_Key {
  id: UUIDString;
  __typename?: 'TeacherSubjectAssignment_Key';
}

export interface TeacherSubject_Key {
  id: UUIDString;
  __typename?: 'TeacherSubject_Key';
}

export interface Teacher_Key {
  id: UUIDString;
  __typename?: 'Teacher_Key';
}

export interface Timetable_Key {
  id: UUIDString;
  __typename?: 'Timetable_Key';
}

export interface TransferStudentData {
  student_update?: Student_Key | null;
  studentAcademicRecord_insert: StudentAcademicRecord_Key;
}

export interface TransferStudentVariables {
  organizationId: UUIDString;
  branchId: UUIDString;
  studentId: UUIDString;
  sourceClassId: UUIDString;
  academicYearId: UUIDString;
  actionDate: DateString;
  createdBy: UUIDString;
  notes?: string | null;
}

export interface UpdateAcademicFeeEntryStatusData {
  academicFeeEntry_update?: AcademicFeeEntry_Key | null;
}

export interface UpdateAcademicFeeEntryStatusVariables {
  academicFeeEntryId: UUIDString;
  status: string;
  paidDate?: DateString | null;
  statusNote?: string | null;
  closedAt?: TimestampString | null;
}

export interface UpdateActivityData {
  activity_update?: Activity_Key | null;
}

export interface UpdateActivityVariables {
  activityId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  activityDate?: DateString | null;
}

export interface UpdateAssignmentData {
  assignment_update?: Assignment_Key | null;
}

export interface UpdateAssignmentVariables {
  assignmentId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl?: string | null;
  dueDate?: DateString | null;
}

export interface UpdateAttendanceData {
  attendanceRecord_update?: Attendance_Key | null;
}

export interface UpdateAttendanceVariables {
  id: UUIDString;
  status: string;
}

export interface UpdateBranchFeeSettingData {
  branchFeeSetting_update?: BranchFeeSetting_Key | null;
}

export interface UpdateBranchFeeSettingVariables {
  branchFeeSettingId: UUIDString;
  reminderOnlyMode?: boolean;
  closeRequiresPaid?: boolean;
}

export interface UpdateClassSubjectStateData {
  classSubject_update?: ClassSubject_Key | null;
}

export interface UpdateClassSubjectStateVariables {
  classSubjectId: UUIDString;
  subjectName: string;
  teacherId?: UUIDString | null;
  isActive: boolean;
}

export interface UpdateClassWindowEntryData {
  classWindowEntry_update?: ClassWindowEntry_Key | null;
}

export interface UpdateClassWindowEntryVariables {
  classWindowEntryId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  description: string;
}

export interface UpdateDeviceTokenData {
  deviceToken_update?: DeviceToken_Key | null;
}

export interface UpdateDeviceTokenVariables {
  deviceTokenId: UUIDString;
  platform?: string;
  deviceId?: string | null;
  isActive?: boolean;
}

export interface UpdateEventData {
  event_update?: Event_Key | null;
}

export interface UpdateEventVariables {
  eventId: UUIDString;
  organizationId: UUIDString;
  branchId: UUIDString;
  title: string;
  description?: string | null;
  eventDate: DateString;
}

export interface UpdateExamScheduleData {
  examSchedule_update?: ExamSchedule_Key | null;
}

export interface UpdateExamScheduleVariables {
  examScheduleId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  examLabel: string;
  examDate: DateString;
  startTime: string;
  endTime: string;
  maxMarks?: number | null;
  syllabus?: string | null;
  instructions?: string | null;
  updatedBy: UUIDString;
}

export interface UpdateFeedData {
  feed_update?: Feed_Key | null;
}

export interface UpdateFeedVariables {
  feedId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
  externalUrl?: string | null;
}

export interface UpdateGradeLanguageRuleData {
  gradeLanguageRule_update?: GradeLanguageRule_Key | null;
}

export interface UpdateGradeLanguageRuleVariables {
  gradeLanguageRuleId: UUIDString;
  studentChoiceEnabled?: boolean;
  firstLanguageRequired?: boolean;
  secondLanguageRequired?: boolean;
  thirdLanguageEnabled?: boolean;
  thirdLanguageRequired?: boolean;
}

export interface UpdateLanguageOptionData {
  languageOption_update?: LanguageOption_Key | null;
}

export interface UpdateLanguageOptionVariables {
  languageOptionId: UUIDString;
  name: string;
  code?: string | null;
  displayOrder?: number;
  isActive?: boolean;
}

export interface UpdateLeaveAttendanceData {
  attendanceRecord_update?: Attendance_Key | null;
}

export interface UpdateLeaveAttendanceVariables {
  id: UUIDString;
}

export interface UpdateLeaveRequestStatusData {
  leaveRequest_update?: LeaveRequest_Key | null;
}

export interface UpdateLeaveRequestStatusVariables {
  leaveRequestId: UUIDString;
  status: string;
  approverId: UUIDString;
  approverComment?: string | null;
}

export interface UpdateMarkData {
  mark_update?: Mark_Key | null;
}

export interface UpdateMarkVariables {
  markId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  examType: string;
  marks: number;
  maxMarks?: number | null;
}

export interface UpdateMaterialData {
  material_update?: Material_Key | null;
}

export interface UpdateMaterialVariables {
  materialId: UUIDString;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  title: string;
  description?: string | null;
  fileUrl: string;
}

export interface UpdateMemoData {
  memo_update?: Memo_Key | null;
}

export interface UpdateMemoVariables {
  memoId: UUIDString;
  classId?: UUIDString | null;
  title: string;
  message: string;
}

export interface UpdateNonAcademicFeeAssignmentStatusData {
  nonAcademicFeeAssignment_update?: NonAcademicFeeAssignment_Key | null;
}

export interface UpdateNonAcademicFeeAssignmentStatusVariables {
  nonAcademicFeeAssignmentId: UUIDString;
  status: string;
  paidDate?: DateString | null;
  statusNote?: string | null;
  closedAt?: TimestampString | null;
}

export interface UpdatePaymentGatewayReconciliationData {
  paymentGatewayReconciliation_update?: PaymentGatewayReconciliation_Key | null;
}

export interface UpdatePaymentGatewayReconciliationVariables {
  paymentGatewayReconciliationId: UUIDString;
  providerOrderId?: string | null;
  providerPaymentId?: string | null;
  providerSignature?: string | null;
  externalReference?: string | null;
  receivedAmount?: number | null;
  status: string;
  rawPayload?: string | null;
  reconciledBy?: UUIDString | null;
  reconciledAt?: TimestampString | null;
}

export interface UpdatePeriodAttendanceData {
  periodAttendance_update?: PeriodAttendance_Key | null;
}

export interface UpdatePeriodAttendanceVariables {
  id: UUIDString;
  status: string;
  teacherId?: UUIDString | null;
}

export interface UpdateSchoolSyllabusConfigData {
  schoolSyllabusConfig_update?: SchoolSyllabusConfig_Key | null;
}

export interface UpdateSchoolSyllabusConfigVariables {
  id: UUIDString;
  syllabusId: UUIDString;
}

export interface UpdateStaffRecordData {
  staffMember_update?: Staff_Key | null;
}

export interface UpdateStaffRecordVariables {
  staffId: UUIDString;
  designation: string;
  isClassTeacher: boolean;
}

export interface UpdateStudentData {
  student_update?: Student_Key | null;
}

export interface UpdateStudentLanguageSelectionData {
  studentLanguageSelection_update?: StudentLanguageSelection_Key | null;
}

export interface UpdateStudentLanguageSelectionVariables {
  studentLanguageSelectionId: UUIDString;
  languageOptionId: UUIDString;
  classSubjectId?: UUIDString | null;
}

export interface UpdateStudentVariables {
  studentId: UUIDString;
  classId: UUIDString;
  parentId?: UUIDString | null;
  name: string;
  dob?: DateString | null;
  gender?: string;
  category?: string | null;
  admissionNumber?: string;
  fatherName?: string;
  motherName?: string;
  parentPhone?: string;
  parentEmail?: string | null;
  aadhaarNumber?: string | null;
  religion?: string | null;
  transferCertificateId?: string | null;
  previousSchool?: string | null;
  parentHighestQualification?: string;
}

export interface UpdateTimetableEntryData {
  timetableEntry_update?: Timetable_Key | null;
}

export interface UpdateTimetableEntryVariables {
  timetableEntryId: UUIDString;
  classId: UUIDString;
  dayOfWeek: number;
  periodNumber: number;
  classSubjectId?: UUIDString | null;
  subjectId?: UUIDString | null;
  subject: string;
  teacherId: UUIDString;
  topic?: string | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserPasswordSetupStateData {
  user_update?: User_Key | null;
}

export interface UpdateUserPasswordSetupStateVariables {
  userId: UUIDString;
  requiresPasswordSetup: boolean;
}

export interface UpdateUserVariables {
  userId: UUIDString;
  name: string;
  phone?: string | null;
  role: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateOrganizationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
  operationName: string;
}
export const createOrganizationRef: CreateOrganizationRef;

export function createOrganization(vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;
export function createOrganization(dc: DataConnect, vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;

interface CreateBranchRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateBranchVariables): MutationRef<CreateBranchData, CreateBranchVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateBranchVariables): MutationRef<CreateBranchData, CreateBranchVariables>;
  operationName: string;
}
export const createBranchRef: CreateBranchRef;

export function createBranch(vars: CreateBranchVariables): MutationPromise<CreateBranchData, CreateBranchVariables>;
export function createBranch(dc: DataConnect, vars: CreateBranchVariables): MutationPromise<CreateBranchData, CreateBranchVariables>;

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface LinkCurrentParentAccountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: LinkCurrentParentAccountVariables): MutationRef<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: LinkCurrentParentAccountVariables): MutationRef<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;
  operationName: string;
}
export const linkCurrentParentAccountRef: LinkCurrentParentAccountRef;

export function linkCurrentParentAccount(vars: LinkCurrentParentAccountVariables): MutationPromise<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;
export function linkCurrentParentAccount(dc: DataConnect, vars: LinkCurrentParentAccountVariables): MutationPromise<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>;

interface CreateParentUserForCurrentAuthRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateParentUserForCurrentAuthVariables): MutationRef<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateParentUserForCurrentAuthVariables): MutationRef<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;
  operationName: string;
}
export const createParentUserForCurrentAuthRef: CreateParentUserForCurrentAuthRef;

export function createParentUserForCurrentAuth(vars: CreateParentUserForCurrentAuthVariables): MutationPromise<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;
export function createParentUserForCurrentAuth(dc: DataConnect, vars: CreateParentUserForCurrentAuthVariables): MutationPromise<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>;

interface CreateParentProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateParentProfileVariables): MutationRef<CreateParentProfileData, CreateParentProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateParentProfileVariables): MutationRef<CreateParentProfileData, CreateParentProfileVariables>;
  operationName: string;
}
export const createParentProfileRef: CreateParentProfileRef;

export function createParentProfile(vars: CreateParentProfileVariables): MutationPromise<CreateParentProfileData, CreateParentProfileVariables>;
export function createParentProfile(dc: DataConnect, vars: CreateParentProfileVariables): MutationPromise<CreateParentProfileData, CreateParentProfileVariables>;

interface CreateTeacherProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeacherProfileVariables): MutationRef<CreateTeacherProfileData, CreateTeacherProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTeacherProfileVariables): MutationRef<CreateTeacherProfileData, CreateTeacherProfileVariables>;
  operationName: string;
}
export const createTeacherProfileRef: CreateTeacherProfileRef;

export function createTeacherProfile(vars: CreateTeacherProfileVariables): MutationPromise<CreateTeacherProfileData, CreateTeacherProfileVariables>;
export function createTeacherProfile(dc: DataConnect, vars: CreateTeacherProfileVariables): MutationPromise<CreateTeacherProfileData, CreateTeacherProfileVariables>;

interface LinkStudentParentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: LinkStudentParentVariables): MutationRef<LinkStudentParentData, LinkStudentParentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: LinkStudentParentVariables): MutationRef<LinkStudentParentData, LinkStudentParentVariables>;
  operationName: string;
}
export const linkStudentParentRef: LinkStudentParentRef;

export function linkStudentParent(vars: LinkStudentParentVariables): MutationPromise<LinkStudentParentData, LinkStudentParentVariables>;
export function linkStudentParent(dc: DataConnect, vars: LinkStudentParentVariables): MutationPromise<LinkStudentParentData, LinkStudentParentVariables>;

interface CreateAcademicYearRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAcademicYearVariables): MutationRef<CreateAcademicYearData, CreateAcademicYearVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAcademicYearVariables): MutationRef<CreateAcademicYearData, CreateAcademicYearVariables>;
  operationName: string;
}
export const createAcademicYearRef: CreateAcademicYearRef;

export function createAcademicYear(vars: CreateAcademicYearVariables): MutationPromise<CreateAcademicYearData, CreateAcademicYearVariables>;
export function createAcademicYear(dc: DataConnect, vars: CreateAcademicYearVariables): MutationPromise<CreateAcademicYearData, CreateAcademicYearVariables>;

interface CreateClassRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateClassVariables): MutationRef<CreateClassData, CreateClassVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateClassVariables): MutationRef<CreateClassData, CreateClassVariables>;
  operationName: string;
}
export const createClassRef: CreateClassRef;

export function createClass(vars: CreateClassVariables): MutationPromise<CreateClassData, CreateClassVariables>;
export function createClass(dc: DataConnect, vars: CreateClassVariables): MutationPromise<CreateClassData, CreateClassVariables>;

interface AssignClassTeacherRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignClassTeacherVariables): MutationRef<AssignClassTeacherData, AssignClassTeacherVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AssignClassTeacherVariables): MutationRef<AssignClassTeacherData, AssignClassTeacherVariables>;
  operationName: string;
}
export const assignClassTeacherRef: AssignClassTeacherRef;

export function assignClassTeacher(vars: AssignClassTeacherVariables): MutationPromise<AssignClassTeacherData, AssignClassTeacherVariables>;
export function assignClassTeacher(dc: DataConnect, vars: AssignClassTeacherVariables): MutationPromise<AssignClassTeacherData, AssignClassTeacherVariables>;

interface DeleteClassRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteClassVariables): MutationRef<DeleteClassData, DeleteClassVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteClassVariables): MutationRef<DeleteClassData, DeleteClassVariables>;
  operationName: string;
}
export const deleteClassRef: DeleteClassRef;

export function deleteClass(vars: DeleteClassVariables): MutationPromise<DeleteClassData, DeleteClassVariables>;
export function deleteClass(dc: DataConnect, vars: DeleteClassVariables): MutationPromise<DeleteClassData, DeleteClassVariables>;

interface CreateSubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSubjectVariables): MutationRef<CreateSubjectData, CreateSubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateSubjectVariables): MutationRef<CreateSubjectData, CreateSubjectVariables>;
  operationName: string;
}
export const createSubjectRef: CreateSubjectRef;

export function createSubject(vars: CreateSubjectVariables): MutationPromise<CreateSubjectData, CreateSubjectVariables>;
export function createSubject(dc: DataConnect, vars: CreateSubjectVariables): MutationPromise<CreateSubjectData, CreateSubjectVariables>;

interface CreateClassSubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateClassSubjectVariables): MutationRef<CreateClassSubjectData, CreateClassSubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateClassSubjectVariables): MutationRef<CreateClassSubjectData, CreateClassSubjectVariables>;
  operationName: string;
}
export const createClassSubjectRef: CreateClassSubjectRef;

export function createClassSubject(vars: CreateClassSubjectVariables): MutationPromise<CreateClassSubjectData, CreateClassSubjectVariables>;
export function createClassSubject(dc: DataConnect, vars: CreateClassSubjectVariables): MutationPromise<CreateClassSubjectData, CreateClassSubjectVariables>;

interface RenameClassSubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RenameClassSubjectVariables): MutationRef<RenameClassSubjectData, RenameClassSubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RenameClassSubjectVariables): MutationRef<RenameClassSubjectData, RenameClassSubjectVariables>;
  operationName: string;
}
export const renameClassSubjectRef: RenameClassSubjectRef;

export function renameClassSubject(vars: RenameClassSubjectVariables): MutationPromise<RenameClassSubjectData, RenameClassSubjectVariables>;
export function renameClassSubject(dc: DataConnect, vars: RenameClassSubjectVariables): MutationPromise<RenameClassSubjectData, RenameClassSubjectVariables>;

interface AssignClassSubjectTeacherRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignClassSubjectTeacherVariables): MutationRef<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AssignClassSubjectTeacherVariables): MutationRef<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;
  operationName: string;
}
export const assignClassSubjectTeacherRef: AssignClassSubjectTeacherRef;

export function assignClassSubjectTeacher(vars: AssignClassSubjectTeacherVariables): MutationPromise<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;
export function assignClassSubjectTeacher(dc: DataConnect, vars: AssignClassSubjectTeacherVariables): MutationPromise<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>;

interface RemoveClassSubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveClassSubjectVariables): MutationRef<RemoveClassSubjectData, RemoveClassSubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RemoveClassSubjectVariables): MutationRef<RemoveClassSubjectData, RemoveClassSubjectVariables>;
  operationName: string;
}
export const removeClassSubjectRef: RemoveClassSubjectRef;

export function removeClassSubject(vars: RemoveClassSubjectVariables): MutationPromise<RemoveClassSubjectData, RemoveClassSubjectVariables>;
export function removeClassSubject(dc: DataConnect, vars: RemoveClassSubjectVariables): MutationPromise<RemoveClassSubjectData, RemoveClassSubjectVariables>;

interface UpdateClassSubjectStateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateClassSubjectStateVariables): MutationRef<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateClassSubjectStateVariables): MutationRef<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;
  operationName: string;
}
export const updateClassSubjectStateRef: UpdateClassSubjectStateRef;

export function updateClassSubjectState(vars: UpdateClassSubjectStateVariables): MutationPromise<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;
export function updateClassSubjectState(dc: DataConnect, vars: UpdateClassSubjectStateVariables): MutationPromise<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>;

interface CreateLanguageOptionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLanguageOptionVariables): MutationRef<CreateLanguageOptionData, CreateLanguageOptionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateLanguageOptionVariables): MutationRef<CreateLanguageOptionData, CreateLanguageOptionVariables>;
  operationName: string;
}
export const createLanguageOptionRef: CreateLanguageOptionRef;

export function createLanguageOption(vars: CreateLanguageOptionVariables): MutationPromise<CreateLanguageOptionData, CreateLanguageOptionVariables>;
export function createLanguageOption(dc: DataConnect, vars: CreateLanguageOptionVariables): MutationPromise<CreateLanguageOptionData, CreateLanguageOptionVariables>;

interface UpdateLanguageOptionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLanguageOptionVariables): MutationRef<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateLanguageOptionVariables): MutationRef<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;
  operationName: string;
}
export const updateLanguageOptionRef: UpdateLanguageOptionRef;

export function updateLanguageOption(vars: UpdateLanguageOptionVariables): MutationPromise<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;
export function updateLanguageOption(dc: DataConnect, vars: UpdateLanguageOptionVariables): MutationPromise<UpdateLanguageOptionData, UpdateLanguageOptionVariables>;

interface CreateGradeLanguageRuleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGradeLanguageRuleVariables): MutationRef<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGradeLanguageRuleVariables): MutationRef<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;
  operationName: string;
}
export const createGradeLanguageRuleRef: CreateGradeLanguageRuleRef;

export function createGradeLanguageRule(vars: CreateGradeLanguageRuleVariables): MutationPromise<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;
export function createGradeLanguageRule(dc: DataConnect, vars: CreateGradeLanguageRuleVariables): MutationPromise<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>;

interface UpdateGradeLanguageRuleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateGradeLanguageRuleVariables): MutationRef<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateGradeLanguageRuleVariables): MutationRef<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;
  operationName: string;
}
export const updateGradeLanguageRuleRef: UpdateGradeLanguageRuleRef;

export function updateGradeLanguageRule(vars: UpdateGradeLanguageRuleVariables): MutationPromise<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;
export function updateGradeLanguageRule(dc: DataConnect, vars: UpdateGradeLanguageRuleVariables): MutationPromise<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>;

interface CreateGradeLanguageRuleOptionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateGradeLanguageRuleOptionVariables): MutationRef<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateGradeLanguageRuleOptionVariables): MutationRef<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;
  operationName: string;
}
export const createGradeLanguageRuleOptionRef: CreateGradeLanguageRuleOptionRef;

export function createGradeLanguageRuleOption(vars: CreateGradeLanguageRuleOptionVariables): MutationPromise<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;
export function createGradeLanguageRuleOption(dc: DataConnect, vars: CreateGradeLanguageRuleOptionVariables): MutationPromise<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>;

interface DeleteGradeLanguageRuleOptionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteGradeLanguageRuleOptionVariables): MutationRef<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteGradeLanguageRuleOptionVariables): MutationRef<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;
  operationName: string;
}
export const deleteGradeLanguageRuleOptionRef: DeleteGradeLanguageRuleOptionRef;

export function deleteGradeLanguageRuleOption(vars: DeleteGradeLanguageRuleOptionVariables): MutationPromise<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;
export function deleteGradeLanguageRuleOption(dc: DataConnect, vars: DeleteGradeLanguageRuleOptionVariables): MutationPromise<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>;

interface CreateTeacherSubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeacherSubjectVariables): MutationRef<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTeacherSubjectVariables): MutationRef<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;
  operationName: string;
}
export const createTeacherSubjectRef: CreateTeacherSubjectRef;

export function createTeacherSubject(vars: CreateTeacherSubjectVariables): MutationPromise<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;
export function createTeacherSubject(dc: DataConnect, vars: CreateTeacherSubjectVariables): MutationPromise<CreateTeacherSubjectData, CreateTeacherSubjectVariables>;

interface AssignTeacherSubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignTeacherSubjectVariables): MutationRef<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AssignTeacherSubjectVariables): MutationRef<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;
  operationName: string;
}
export const assignTeacherSubjectRef: AssignTeacherSubjectRef;

export function assignTeacherSubject(vars: AssignTeacherSubjectVariables): MutationPromise<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;
export function assignTeacherSubject(dc: DataConnect, vars: AssignTeacherSubjectVariables): MutationPromise<AssignTeacherSubjectData, AssignTeacherSubjectVariables>;

interface RemoveTeacherSubjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveTeacherSubjectVariables): MutationRef<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RemoveTeacherSubjectVariables): MutationRef<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;
  operationName: string;
}
export const removeTeacherSubjectRef: RemoveTeacherSubjectRef;

export function removeTeacherSubject(vars: RemoveTeacherSubjectVariables): MutationPromise<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;
export function removeTeacherSubject(dc: DataConnect, vars: RemoveTeacherSubjectVariables): MutationPromise<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>;

interface AssignTeacherClassRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AssignTeacherClassVariables): MutationRef<AssignTeacherClassData, AssignTeacherClassVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AssignTeacherClassVariables): MutationRef<AssignTeacherClassData, AssignTeacherClassVariables>;
  operationName: string;
}
export const assignTeacherClassRef: AssignTeacherClassRef;

export function assignTeacherClass(vars: AssignTeacherClassVariables): MutationPromise<AssignTeacherClassData, AssignTeacherClassVariables>;
export function assignTeacherClass(dc: DataConnect, vars: AssignTeacherClassVariables): MutationPromise<AssignTeacherClassData, AssignTeacherClassVariables>;

interface CreateFeeConfigRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeConfigVariables): MutationRef<CreateFeeConfigData, CreateFeeConfigVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeConfigVariables): MutationRef<CreateFeeConfigData, CreateFeeConfigVariables>;
  operationName: string;
}
export const createFeeConfigRef: CreateFeeConfigRef;

export function createFeeConfig(vars: CreateFeeConfigVariables): MutationPromise<CreateFeeConfigData, CreateFeeConfigVariables>;
export function createFeeConfig(dc: DataConnect, vars: CreateFeeConfigVariables): MutationPromise<CreateFeeConfigData, CreateFeeConfigVariables>;

interface CreateFeeStructureRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
  operationName: string;
}
export const createFeeStructureRef: CreateFeeStructureRef;

export function createFeeStructure(vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;
export function createFeeStructure(dc: DataConnect, vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;

interface CreateFeeComponentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeComponentVariables): MutationRef<CreateFeeComponentData, CreateFeeComponentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeComponentVariables): MutationRef<CreateFeeComponentData, CreateFeeComponentVariables>;
  operationName: string;
}
export const createFeeComponentRef: CreateFeeComponentRef;

export function createFeeComponent(vars: CreateFeeComponentVariables): MutationPromise<CreateFeeComponentData, CreateFeeComponentVariables>;
export function createFeeComponent(dc: DataConnect, vars: CreateFeeComponentVariables): MutationPromise<CreateFeeComponentData, CreateFeeComponentVariables>;

interface CreateFeeGradeMappingRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeGradeMappingVariables): MutationRef<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeGradeMappingVariables): MutationRef<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;
  operationName: string;
}
export const createFeeGradeMappingRef: CreateFeeGradeMappingRef;

export function createFeeGradeMapping(vars: CreateFeeGradeMappingVariables): MutationPromise<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;
export function createFeeGradeMapping(dc: DataConnect, vars: CreateFeeGradeMappingVariables): MutationPromise<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>;

interface CreateFeeInstallmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeInstallmentVariables): MutationRef<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeInstallmentVariables): MutationRef<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;
  operationName: string;
}
export const createFeeInstallmentRef: CreateFeeInstallmentRef;

export function createFeeInstallment(vars: CreateFeeInstallmentVariables): MutationPromise<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;
export function createFeeInstallment(dc: DataConnect, vars: CreateFeeInstallmentVariables): MutationPromise<CreateFeeInstallmentData, CreateFeeInstallmentVariables>;

interface CreateFeeDiscountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeDiscountVariables): MutationRef<CreateFeeDiscountData, CreateFeeDiscountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeDiscountVariables): MutationRef<CreateFeeDiscountData, CreateFeeDiscountVariables>;
  operationName: string;
}
export const createFeeDiscountRef: CreateFeeDiscountRef;

export function createFeeDiscount(vars: CreateFeeDiscountVariables): MutationPromise<CreateFeeDiscountData, CreateFeeDiscountVariables>;
export function createFeeDiscount(dc: DataConnect, vars: CreateFeeDiscountVariables): MutationPromise<CreateFeeDiscountData, CreateFeeDiscountVariables>;

interface CreateStudentFeeAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudentFeeAssignmentVariables): MutationRef<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateStudentFeeAssignmentVariables): MutationRef<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;
  operationName: string;
}
export const createStudentFeeAssignmentRef: CreateStudentFeeAssignmentRef;

export function createStudentFeeAssignment(vars: CreateStudentFeeAssignmentVariables): MutationPromise<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;
export function createStudentFeeAssignment(dc: DataConnect, vars: CreateStudentFeeAssignmentVariables): MutationPromise<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>;

interface CreateBranchFeeSettingRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateBranchFeeSettingVariables): MutationRef<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateBranchFeeSettingVariables): MutationRef<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;
  operationName: string;
}
export const createBranchFeeSettingRef: CreateBranchFeeSettingRef;

export function createBranchFeeSetting(vars: CreateBranchFeeSettingVariables): MutationPromise<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;
export function createBranchFeeSetting(dc: DataConnect, vars: CreateBranchFeeSettingVariables): MutationPromise<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>;

interface UpdateBranchFeeSettingRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateBranchFeeSettingVariables): MutationRef<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateBranchFeeSettingVariables): MutationRef<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;
  operationName: string;
}
export const updateBranchFeeSettingRef: UpdateBranchFeeSettingRef;

export function updateBranchFeeSetting(vars: UpdateBranchFeeSettingVariables): MutationPromise<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;
export function updateBranchFeeSetting(dc: DataConnect, vars: UpdateBranchFeeSettingVariables): MutationPromise<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>;

interface CreateNonAcademicFeeItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNonAcademicFeeItemVariables): MutationRef<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNonAcademicFeeItemVariables): MutationRef<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;
  operationName: string;
}
export const createNonAcademicFeeItemRef: CreateNonAcademicFeeItemRef;

export function createNonAcademicFeeItem(vars: CreateNonAcademicFeeItemVariables): MutationPromise<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;
export function createNonAcademicFeeItem(dc: DataConnect, vars: CreateNonAcademicFeeItemVariables): MutationPromise<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>;

interface CreateNonAcademicFeeAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNonAcademicFeeAssignmentVariables): MutationRef<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNonAcademicFeeAssignmentVariables): MutationRef<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;
  operationName: string;
}
export const createNonAcademicFeeAssignmentRef: CreateNonAcademicFeeAssignmentRef;

export function createNonAcademicFeeAssignment(vars: CreateNonAcademicFeeAssignmentVariables): MutationPromise<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;
export function createNonAcademicFeeAssignment(dc: DataConnect, vars: CreateNonAcademicFeeAssignmentVariables): MutationPromise<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>;

interface UpdateNonAcademicFeeAssignmentStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationRef<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationRef<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;
  operationName: string;
}
export const updateNonAcademicFeeAssignmentStatusRef: UpdateNonAcademicFeeAssignmentStatusRef;

export function updateNonAcademicFeeAssignmentStatus(vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationPromise<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;
export function updateNonAcademicFeeAssignmentStatus(dc: DataConnect, vars: UpdateNonAcademicFeeAssignmentStatusVariables): MutationPromise<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>;

interface RecordFeePaymentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordFeePaymentVariables): MutationRef<RecordFeePaymentData, RecordFeePaymentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RecordFeePaymentVariables): MutationRef<RecordFeePaymentData, RecordFeePaymentVariables>;
  operationName: string;
}
export const recordFeePaymentRef: RecordFeePaymentRef;

export function recordFeePayment(vars: RecordFeePaymentVariables): MutationPromise<RecordFeePaymentData, RecordFeePaymentVariables>;
export function recordFeePayment(dc: DataConnect, vars: RecordFeePaymentVariables): MutationPromise<RecordFeePaymentData, RecordFeePaymentVariables>;

interface RecordFeePaymentWithReceiptRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordFeePaymentWithReceiptVariables): MutationRef<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RecordFeePaymentWithReceiptVariables): MutationRef<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;
  operationName: string;
}
export const recordFeePaymentWithReceiptRef: RecordFeePaymentWithReceiptRef;

export function recordFeePaymentWithReceipt(vars: RecordFeePaymentWithReceiptVariables): MutationPromise<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;
export function recordFeePaymentWithReceipt(dc: DataConnect, vars: RecordFeePaymentWithReceiptVariables): MutationPromise<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>;

interface MarkFeeReceiptDownloadedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkFeeReceiptDownloadedVariables): MutationRef<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkFeeReceiptDownloadedVariables): MutationRef<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;
  operationName: string;
}
export const markFeeReceiptDownloadedRef: MarkFeeReceiptDownloadedRef;

export function markFeeReceiptDownloaded(vars: MarkFeeReceiptDownloadedVariables): MutationPromise<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;
export function markFeeReceiptDownloaded(dc: DataConnect, vars: MarkFeeReceiptDownloadedVariables): MutationPromise<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>;

interface UpdatePaymentGatewayReconciliationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePaymentGatewayReconciliationVariables): MutationRef<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdatePaymentGatewayReconciliationVariables): MutationRef<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;
  operationName: string;
}
export const updatePaymentGatewayReconciliationRef: UpdatePaymentGatewayReconciliationRef;

export function updatePaymentGatewayReconciliation(vars: UpdatePaymentGatewayReconciliationVariables): MutationPromise<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;
export function updatePaymentGatewayReconciliation(dc: DataConnect, vars: UpdatePaymentGatewayReconciliationVariables): MutationPromise<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>;

interface CreateFeeReminderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeReminderVariables): MutationRef<CreateFeeReminderData, CreateFeeReminderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeReminderVariables): MutationRef<CreateFeeReminderData, CreateFeeReminderVariables>;
  operationName: string;
}
export const createFeeReminderRef: CreateFeeReminderRef;

export function createFeeReminder(vars: CreateFeeReminderVariables): MutationPromise<CreateFeeReminderData, CreateFeeReminderVariables>;
export function createFeeReminder(dc: DataConnect, vars: CreateFeeReminderVariables): MutationPromise<CreateFeeReminderData, CreateFeeReminderVariables>;

interface CreateEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateEventVariables): MutationRef<CreateEventData, CreateEventVariables>;
  operationName: string;
}
export const createEventRef: CreateEventRef;

export function createEvent(vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;
export function createEvent(dc: DataConnect, vars: CreateEventVariables): MutationPromise<CreateEventData, CreateEventVariables>;

interface UpdateEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEventVariables): MutationRef<UpdateEventData, UpdateEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateEventVariables): MutationRef<UpdateEventData, UpdateEventVariables>;
  operationName: string;
}
export const updateEventRef: UpdateEventRef;

export function updateEvent(vars: UpdateEventVariables): MutationPromise<UpdateEventData, UpdateEventVariables>;
export function updateEvent(dc: DataConnect, vars: UpdateEventVariables): MutationPromise<UpdateEventData, UpdateEventVariables>;

interface CreateStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudentVariables): MutationRef<CreateStudentData, CreateStudentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateStudentVariables): MutationRef<CreateStudentData, CreateStudentVariables>;
  operationName: string;
}
export const createStudentRef: CreateStudentRef;

export function createStudent(vars: CreateStudentVariables): MutationPromise<CreateStudentData, CreateStudentVariables>;
export function createStudent(dc: DataConnect, vars: CreateStudentVariables): MutationPromise<CreateStudentData, CreateStudentVariables>;

interface UpdateStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStudentVariables): MutationRef<UpdateStudentData, UpdateStudentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateStudentVariables): MutationRef<UpdateStudentData, UpdateStudentVariables>;
  operationName: string;
}
export const updateStudentRef: UpdateStudentRef;

export function updateStudent(vars: UpdateStudentVariables): MutationPromise<UpdateStudentData, UpdateStudentVariables>;
export function updateStudent(dc: DataConnect, vars: UpdateStudentVariables): MutationPromise<UpdateStudentData, UpdateStudentVariables>;

interface CreateStudentLanguageSelectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudentLanguageSelectionVariables): MutationRef<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateStudentLanguageSelectionVariables): MutationRef<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;
  operationName: string;
}
export const createStudentLanguageSelectionRef: CreateStudentLanguageSelectionRef;

export function createStudentLanguageSelection(vars: CreateStudentLanguageSelectionVariables): MutationPromise<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;
export function createStudentLanguageSelection(dc: DataConnect, vars: CreateStudentLanguageSelectionVariables): MutationPromise<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>;

interface UpdateStudentLanguageSelectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStudentLanguageSelectionVariables): MutationRef<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateStudentLanguageSelectionVariables): MutationRef<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;
  operationName: string;
}
export const updateStudentLanguageSelectionRef: UpdateStudentLanguageSelectionRef;

export function updateStudentLanguageSelection(vars: UpdateStudentLanguageSelectionVariables): MutationPromise<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;
export function updateStudentLanguageSelection(dc: DataConnect, vars: UpdateStudentLanguageSelectionVariables): MutationPromise<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>;

interface DeleteStudentLanguageSelectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteStudentLanguageSelectionVariables): MutationRef<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteStudentLanguageSelectionVariables): MutationRef<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;
  operationName: string;
}
export const deleteStudentLanguageSelectionRef: DeleteStudentLanguageSelectionRef;

export function deleteStudentLanguageSelection(vars: DeleteStudentLanguageSelectionVariables): MutationPromise<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;
export function deleteStudentLanguageSelection(dc: DataConnect, vars: DeleteStudentLanguageSelectionVariables): MutationPromise<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>;

interface PromoteStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: PromoteStudentVariables): MutationRef<PromoteStudentData, PromoteStudentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: PromoteStudentVariables): MutationRef<PromoteStudentData, PromoteStudentVariables>;
  operationName: string;
}
export const promoteStudentRef: PromoteStudentRef;

export function promoteStudent(vars: PromoteStudentVariables): MutationPromise<PromoteStudentData, PromoteStudentVariables>;
export function promoteStudent(dc: DataConnect, vars: PromoteStudentVariables): MutationPromise<PromoteStudentData, PromoteStudentVariables>;

interface TransferStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: TransferStudentVariables): MutationRef<TransferStudentData, TransferStudentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: TransferStudentVariables): MutationRef<TransferStudentData, TransferStudentVariables>;
  operationName: string;
}
export const transferStudentRef: TransferStudentRef;

export function transferStudent(vars: TransferStudentVariables): MutationPromise<TransferStudentData, TransferStudentVariables>;
export function transferStudent(dc: DataConnect, vars: TransferStudentVariables): MutationPromise<TransferStudentData, TransferStudentVariables>;

interface PassoutStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: PassoutStudentVariables): MutationRef<PassoutStudentData, PassoutStudentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: PassoutStudentVariables): MutationRef<PassoutStudentData, PassoutStudentVariables>;
  operationName: string;
}
export const passoutStudentRef: PassoutStudentRef;

export function passoutStudent(vars: PassoutStudentVariables): MutationPromise<PassoutStudentData, PassoutStudentVariables>;
export function passoutStudent(dc: DataConnect, vars: PassoutStudentVariables): MutationPromise<PassoutStudentData, PassoutStudentVariables>;

interface AddHolidayRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddHolidayVariables): MutationRef<AddHolidayData, AddHolidayVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddHolidayVariables): MutationRef<AddHolidayData, AddHolidayVariables>;
  operationName: string;
}
export const addHolidayRef: AddHolidayRef;

export function addHoliday(vars: AddHolidayVariables): MutationPromise<AddHolidayData, AddHolidayVariables>;
export function addHoliday(dc: DataConnect, vars: AddHolidayVariables): MutationPromise<AddHolidayData, AddHolidayVariables>;

interface DeleteTimetableEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTimetableEntryVariables): MutationRef<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTimetableEntryVariables): MutationRef<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;
  operationName: string;
}
export const deleteTimetableEntryRef: DeleteTimetableEntryRef;

export function deleteTimetableEntry(vars: DeleteTimetableEntryVariables): MutationPromise<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;
export function deleteTimetableEntry(dc: DataConnect, vars: DeleteTimetableEntryVariables): MutationPromise<DeleteTimetableEntryData, DeleteTimetableEntryVariables>;

interface CreateTimetableEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTimetableEntryVariables): MutationRef<CreateTimetableEntryData, CreateTimetableEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTimetableEntryVariables): MutationRef<CreateTimetableEntryData, CreateTimetableEntryVariables>;
  operationName: string;
}
export const createTimetableEntryRef: CreateTimetableEntryRef;

export function createTimetableEntry(vars: CreateTimetableEntryVariables): MutationPromise<CreateTimetableEntryData, CreateTimetableEntryVariables>;
export function createTimetableEntry(dc: DataConnect, vars: CreateTimetableEntryVariables): MutationPromise<CreateTimetableEntryData, CreateTimetableEntryVariables>;

interface UpdateTimetableEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTimetableEntryVariables): MutationRef<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTimetableEntryVariables): MutationRef<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;
  operationName: string;
}
export const updateTimetableEntryRef: UpdateTimetableEntryRef;

export function updateTimetableEntry(vars: UpdateTimetableEntryVariables): MutationPromise<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;
export function updateTimetableEntry(dc: DataConnect, vars: UpdateTimetableEntryVariables): MutationPromise<UpdateTimetableEntryData, UpdateTimetableEntryVariables>;

interface CreateStaffRecordRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStaffRecordVariables): MutationRef<CreateStaffRecordData, CreateStaffRecordVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateStaffRecordVariables): MutationRef<CreateStaffRecordData, CreateStaffRecordVariables>;
  operationName: string;
}
export const createStaffRecordRef: CreateStaffRecordRef;

export function createStaffRecord(vars: CreateStaffRecordVariables): MutationPromise<CreateStaffRecordData, CreateStaffRecordVariables>;
export function createStaffRecord(dc: DataConnect, vars: CreateStaffRecordVariables): MutationPromise<CreateStaffRecordData, CreateStaffRecordVariables>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserPasswordSetupStateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserPasswordSetupStateVariables): MutationRef<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserPasswordSetupStateVariables): MutationRef<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;
  operationName: string;
}
export const updateUserPasswordSetupStateRef: UpdateUserPasswordSetupStateRef;

export function updateUserPasswordSetupState(vars: UpdateUserPasswordSetupStateVariables): MutationPromise<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;
export function updateUserPasswordSetupState(dc: DataConnect, vars: UpdateUserPasswordSetupStateVariables): MutationPromise<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>;

interface UpdateStaffRecordRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStaffRecordVariables): MutationRef<UpdateStaffRecordData, UpdateStaffRecordVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateStaffRecordVariables): MutationRef<UpdateStaffRecordData, UpdateStaffRecordVariables>;
  operationName: string;
}
export const updateStaffRecordRef: UpdateStaffRecordRef;

export function updateStaffRecord(vars: UpdateStaffRecordVariables): MutationPromise<UpdateStaffRecordData, UpdateStaffRecordVariables>;
export function updateStaffRecord(dc: DataConnect, vars: UpdateStaffRecordVariables): MutationPromise<UpdateStaffRecordData, UpdateStaffRecordVariables>;

interface DeactivateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeactivateUserVariables): MutationRef<DeactivateUserData, DeactivateUserVariables>;
  operationName: string;
}
export const deactivateUserRef: DeactivateUserRef;

export function deactivateUser(vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;
export function deactivateUser(dc: DataConnect, vars: DeactivateUserVariables): MutationPromise<DeactivateUserData, DeactivateUserVariables>;

interface RecordAttendanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordAttendanceVariables): MutationRef<RecordAttendanceData, RecordAttendanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RecordAttendanceVariables): MutationRef<RecordAttendanceData, RecordAttendanceVariables>;
  operationName: string;
}
export const recordAttendanceRef: RecordAttendanceRef;

export function recordAttendance(vars: RecordAttendanceVariables): MutationPromise<RecordAttendanceData, RecordAttendanceVariables>;
export function recordAttendance(dc: DataConnect, vars: RecordAttendanceVariables): MutationPromise<RecordAttendanceData, RecordAttendanceVariables>;

interface UpdateAttendanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAttendanceVariables): MutationRef<UpdateAttendanceData, UpdateAttendanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAttendanceVariables): MutationRef<UpdateAttendanceData, UpdateAttendanceVariables>;
  operationName: string;
}
export const updateAttendanceRef: UpdateAttendanceRef;

export function updateAttendance(vars: UpdateAttendanceVariables): MutationPromise<UpdateAttendanceData, UpdateAttendanceVariables>;
export function updateAttendance(dc: DataConnect, vars: UpdateAttendanceVariables): MutationPromise<UpdateAttendanceData, UpdateAttendanceVariables>;

interface CreateAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAssignmentVariables): MutationRef<CreateAssignmentData, CreateAssignmentVariables>;
  operationName: string;
}
export const createAssignmentRef: CreateAssignmentRef;

export function createAssignment(vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;
export function createAssignment(dc: DataConnect, vars: CreateAssignmentVariables): MutationPromise<CreateAssignmentData, CreateAssignmentVariables>;

interface UpdateAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAssignmentVariables): MutationRef<UpdateAssignmentData, UpdateAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAssignmentVariables): MutationRef<UpdateAssignmentData, UpdateAssignmentVariables>;
  operationName: string;
}
export const updateAssignmentRef: UpdateAssignmentRef;

export function updateAssignment(vars: UpdateAssignmentVariables): MutationPromise<UpdateAssignmentData, UpdateAssignmentVariables>;
export function updateAssignment(dc: DataConnect, vars: UpdateAssignmentVariables): MutationPromise<UpdateAssignmentData, UpdateAssignmentVariables>;

interface DeleteAssignmentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAssignmentVariables): MutationRef<DeleteAssignmentData, DeleteAssignmentVariables>;
  operationName: string;
}
export const deleteAssignmentRef: DeleteAssignmentRef;

export function deleteAssignment(vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;
export function deleteAssignment(dc: DataConnect, vars: DeleteAssignmentVariables): MutationPromise<DeleteAssignmentData, DeleteAssignmentVariables>;

interface CreateMaterialRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMaterialVariables): MutationRef<CreateMaterialData, CreateMaterialVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateMaterialVariables): MutationRef<CreateMaterialData, CreateMaterialVariables>;
  operationName: string;
}
export const createMaterialRef: CreateMaterialRef;

export function createMaterial(vars: CreateMaterialVariables): MutationPromise<CreateMaterialData, CreateMaterialVariables>;
export function createMaterial(dc: DataConnect, vars: CreateMaterialVariables): MutationPromise<CreateMaterialData, CreateMaterialVariables>;

interface UpdateMaterialRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMaterialVariables): MutationRef<UpdateMaterialData, UpdateMaterialVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMaterialVariables): MutationRef<UpdateMaterialData, UpdateMaterialVariables>;
  operationName: string;
}
export const updateMaterialRef: UpdateMaterialRef;

export function updateMaterial(vars: UpdateMaterialVariables): MutationPromise<UpdateMaterialData, UpdateMaterialVariables>;
export function updateMaterial(dc: DataConnect, vars: UpdateMaterialVariables): MutationPromise<UpdateMaterialData, UpdateMaterialVariables>;

interface DeleteMaterialRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMaterialVariables): MutationRef<DeleteMaterialData, DeleteMaterialVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMaterialVariables): MutationRef<DeleteMaterialData, DeleteMaterialVariables>;
  operationName: string;
}
export const deleteMaterialRef: DeleteMaterialRef;

export function deleteMaterial(vars: DeleteMaterialVariables): MutationPromise<DeleteMaterialData, DeleteMaterialVariables>;
export function deleteMaterial(dc: DataConnect, vars: DeleteMaterialVariables): MutationPromise<DeleteMaterialData, DeleteMaterialVariables>;

interface EnterMarkRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: EnterMarkVariables): MutationRef<EnterMarkData, EnterMarkVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: EnterMarkVariables): MutationRef<EnterMarkData, EnterMarkVariables>;
  operationName: string;
}
export const enterMarkRef: EnterMarkRef;

export function enterMark(vars: EnterMarkVariables): MutationPromise<EnterMarkData, EnterMarkVariables>;
export function enterMark(dc: DataConnect, vars: EnterMarkVariables): MutationPromise<EnterMarkData, EnterMarkVariables>;

interface UpdateMarkRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMarkVariables): MutationRef<UpdateMarkData, UpdateMarkVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMarkVariables): MutationRef<UpdateMarkData, UpdateMarkVariables>;
  operationName: string;
}
export const updateMarkRef: UpdateMarkRef;

export function updateMark(vars: UpdateMarkVariables): MutationPromise<UpdateMarkData, UpdateMarkVariables>;
export function updateMark(dc: DataConnect, vars: UpdateMarkVariables): MutationPromise<UpdateMarkData, UpdateMarkVariables>;

interface DeleteMarkRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMarkVariables): MutationRef<DeleteMarkData, DeleteMarkVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMarkVariables): MutationRef<DeleteMarkData, DeleteMarkVariables>;
  operationName: string;
}
export const deleteMarkRef: DeleteMarkRef;

export function deleteMark(vars: DeleteMarkVariables): MutationPromise<DeleteMarkData, DeleteMarkVariables>;
export function deleteMark(dc: DataConnect, vars: DeleteMarkVariables): MutationPromise<DeleteMarkData, DeleteMarkVariables>;

interface CreateExamScheduleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExamScheduleVariables): MutationRef<CreateExamScheduleData, CreateExamScheduleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateExamScheduleVariables): MutationRef<CreateExamScheduleData, CreateExamScheduleVariables>;
  operationName: string;
}
export const createExamScheduleRef: CreateExamScheduleRef;

export function createExamSchedule(vars: CreateExamScheduleVariables): MutationPromise<CreateExamScheduleData, CreateExamScheduleVariables>;
export function createExamSchedule(dc: DataConnect, vars: CreateExamScheduleVariables): MutationPromise<CreateExamScheduleData, CreateExamScheduleVariables>;

interface UpdateExamScheduleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExamScheduleVariables): MutationRef<UpdateExamScheduleData, UpdateExamScheduleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateExamScheduleVariables): MutationRef<UpdateExamScheduleData, UpdateExamScheduleVariables>;
  operationName: string;
}
export const updateExamScheduleRef: UpdateExamScheduleRef;

export function updateExamSchedule(vars: UpdateExamScheduleVariables): MutationPromise<UpdateExamScheduleData, UpdateExamScheduleVariables>;
export function updateExamSchedule(dc: DataConnect, vars: UpdateExamScheduleVariables): MutationPromise<UpdateExamScheduleData, UpdateExamScheduleVariables>;

interface DeleteExamScheduleRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteExamScheduleVariables): MutationRef<DeleteExamScheduleData, DeleteExamScheduleVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteExamScheduleVariables): MutationRef<DeleteExamScheduleData, DeleteExamScheduleVariables>;
  operationName: string;
}
export const deleteExamScheduleRef: DeleteExamScheduleRef;

export function deleteExamSchedule(vars: DeleteExamScheduleVariables): MutationPromise<DeleteExamScheduleData, DeleteExamScheduleVariables>;
export function deleteExamSchedule(dc: DataConnect, vars: DeleteExamScheduleVariables): MutationPromise<DeleteExamScheduleData, DeleteExamScheduleVariables>;

interface CreateClassWindowEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateClassWindowEntryVariables): MutationRef<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateClassWindowEntryVariables): MutationRef<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;
  operationName: string;
}
export const createClassWindowEntryRef: CreateClassWindowEntryRef;

export function createClassWindowEntry(vars: CreateClassWindowEntryVariables): MutationPromise<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;
export function createClassWindowEntry(dc: DataConnect, vars: CreateClassWindowEntryVariables): MutationPromise<CreateClassWindowEntryData, CreateClassWindowEntryVariables>;

interface UpdateClassWindowEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateClassWindowEntryVariables): MutationRef<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateClassWindowEntryVariables): MutationRef<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;
  operationName: string;
}
export const updateClassWindowEntryRef: UpdateClassWindowEntryRef;

export function updateClassWindowEntry(vars: UpdateClassWindowEntryVariables): MutationPromise<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;
export function updateClassWindowEntry(dc: DataConnect, vars: UpdateClassWindowEntryVariables): MutationPromise<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>;

interface CreateMemoRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMemoVariables): MutationRef<CreateMemoData, CreateMemoVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateMemoVariables): MutationRef<CreateMemoData, CreateMemoVariables>;
  operationName: string;
}
export const createMemoRef: CreateMemoRef;

export function createMemo(vars: CreateMemoVariables): MutationPromise<CreateMemoData, CreateMemoVariables>;
export function createMemo(dc: DataConnect, vars: CreateMemoVariables): MutationPromise<CreateMemoData, CreateMemoVariables>;

interface UpdateMemoRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMemoVariables): MutationRef<UpdateMemoData, UpdateMemoVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMemoVariables): MutationRef<UpdateMemoData, UpdateMemoVariables>;
  operationName: string;
}
export const updateMemoRef: UpdateMemoRef;

export function updateMemo(vars: UpdateMemoVariables): MutationPromise<UpdateMemoData, UpdateMemoVariables>;
export function updateMemo(dc: DataConnect, vars: UpdateMemoVariables): MutationPromise<UpdateMemoData, UpdateMemoVariables>;

interface DeleteMemoRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMemoVariables): MutationRef<DeleteMemoData, DeleteMemoVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMemoVariables): MutationRef<DeleteMemoData, DeleteMemoVariables>;
  operationName: string;
}
export const deleteMemoRef: DeleteMemoRef;

export function deleteMemo(vars: DeleteMemoVariables): MutationPromise<DeleteMemoData, DeleteMemoVariables>;
export function deleteMemo(dc: DataConnect, vars: DeleteMemoVariables): MutationPromise<DeleteMemoData, DeleteMemoVariables>;

interface CreateActivityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
  operationName: string;
}
export const createActivityRef: CreateActivityRef;

export function createActivity(vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;
export function createActivity(dc: DataConnect, vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;

interface UpdateActivityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
  operationName: string;
}
export const updateActivityRef: UpdateActivityRef;

export function updateActivity(vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;
export function updateActivity(dc: DataConnect, vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;

interface DeleteActivityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
  operationName: string;
}
export const deleteActivityRef: DeleteActivityRef;

export function deleteActivity(vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;
export function deleteActivity(dc: DataConnect, vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;

interface CreateFeedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeedVariables): MutationRef<CreateFeedData, CreateFeedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeedVariables): MutationRef<CreateFeedData, CreateFeedVariables>;
  operationName: string;
}
export const createFeedRef: CreateFeedRef;

export function createFeed(vars: CreateFeedVariables): MutationPromise<CreateFeedData, CreateFeedVariables>;
export function createFeed(dc: DataConnect, vars: CreateFeedVariables): MutationPromise<CreateFeedData, CreateFeedVariables>;

interface UpdateFeedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateFeedVariables): MutationRef<UpdateFeedData, UpdateFeedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateFeedVariables): MutationRef<UpdateFeedData, UpdateFeedVariables>;
  operationName: string;
}
export const updateFeedRef: UpdateFeedRef;

export function updateFeed(vars: UpdateFeedVariables): MutationPromise<UpdateFeedData, UpdateFeedVariables>;
export function updateFeed(dc: DataConnect, vars: UpdateFeedVariables): MutationPromise<UpdateFeedData, UpdateFeedVariables>;

interface DeleteFeedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteFeedVariables): MutationRef<DeleteFeedData, DeleteFeedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteFeedVariables): MutationRef<DeleteFeedData, DeleteFeedVariables>;
  operationName: string;
}
export const deleteFeedRef: DeleteFeedRef;

export function deleteFeed(vars: DeleteFeedVariables): MutationPromise<DeleteFeedData, DeleteFeedVariables>;
export function deleteFeed(dc: DataConnect, vars: DeleteFeedVariables): MutationPromise<DeleteFeedData, DeleteFeedVariables>;

interface RegisterDeviceTokenRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RegisterDeviceTokenVariables): MutationRef<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RegisterDeviceTokenVariables): MutationRef<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;
  operationName: string;
}
export const registerDeviceTokenRef: RegisterDeviceTokenRef;

export function registerDeviceToken(vars: RegisterDeviceTokenVariables): MutationPromise<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;
export function registerDeviceToken(dc: DataConnect, vars: RegisterDeviceTokenVariables): MutationPromise<RegisterDeviceTokenData, RegisterDeviceTokenVariables>;

interface UpdateDeviceTokenRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDeviceTokenVariables): MutationRef<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateDeviceTokenVariables): MutationRef<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;
  operationName: string;
}
export const updateDeviceTokenRef: UpdateDeviceTokenRef;

export function updateDeviceToken(vars: UpdateDeviceTokenVariables): MutationPromise<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;
export function updateDeviceToken(dc: DataConnect, vars: UpdateDeviceTokenVariables): MutationPromise<UpdateDeviceTokenData, UpdateDeviceTokenVariables>;

interface CreateNotificationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
  operationName: string;
}
export const createNotificationRef: CreateNotificationRef;

export function createNotification(vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;
export function createNotification(dc: DataConnect, vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface MarkNotificationReadRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
  operationName: string;
}
export const markNotificationReadRef: MarkNotificationReadRef;

export function markNotificationRead(vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;
export function markNotificationRead(dc: DataConnect, vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;

interface CreateLeaveRequestRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLeaveRequestVariables): MutationRef<CreateLeaveRequestData, CreateLeaveRequestVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateLeaveRequestVariables): MutationRef<CreateLeaveRequestData, CreateLeaveRequestVariables>;
  operationName: string;
}
export const createLeaveRequestRef: CreateLeaveRequestRef;

export function createLeaveRequest(vars: CreateLeaveRequestVariables): MutationPromise<CreateLeaveRequestData, CreateLeaveRequestVariables>;
export function createLeaveRequest(dc: DataConnect, vars: CreateLeaveRequestVariables): MutationPromise<CreateLeaveRequestData, CreateLeaveRequestVariables>;

interface UpdateLeaveRequestStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLeaveRequestStatusVariables): MutationRef<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateLeaveRequestStatusVariables): MutationRef<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;
  operationName: string;
}
export const updateLeaveRequestStatusRef: UpdateLeaveRequestStatusRef;

export function updateLeaveRequestStatus(vars: UpdateLeaveRequestStatusVariables): MutationPromise<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;
export function updateLeaveRequestStatus(dc: DataConnect, vars: UpdateLeaveRequestStatusVariables): MutationPromise<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>;

interface RecordLeaveAttendanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordLeaveAttendanceVariables): MutationRef<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RecordLeaveAttendanceVariables): MutationRef<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;
  operationName: string;
}
export const recordLeaveAttendanceRef: RecordLeaveAttendanceRef;

export function recordLeaveAttendance(vars: RecordLeaveAttendanceVariables): MutationPromise<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;
export function recordLeaveAttendance(dc: DataConnect, vars: RecordLeaveAttendanceVariables): MutationPromise<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>;

interface UpdateLeaveAttendanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLeaveAttendanceVariables): MutationRef<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateLeaveAttendanceVariables): MutationRef<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;
  operationName: string;
}
export const updateLeaveAttendanceRef: UpdateLeaveAttendanceRef;

export function updateLeaveAttendance(vars: UpdateLeaveAttendanceVariables): MutationPromise<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;
export function updateLeaveAttendance(dc: DataConnect, vars: UpdateLeaveAttendanceVariables): MutationPromise<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>;

interface SetAttendanceModeRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SetAttendanceModeVariables): MutationRef<SetAttendanceModeData, SetAttendanceModeVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SetAttendanceModeVariables): MutationRef<SetAttendanceModeData, SetAttendanceModeVariables>;
  operationName: string;
}
export const setAttendanceModeRef: SetAttendanceModeRef;

export function setAttendanceMode(vars: SetAttendanceModeVariables): MutationPromise<SetAttendanceModeData, SetAttendanceModeVariables>;
export function setAttendanceMode(dc: DataConnect, vars: SetAttendanceModeVariables): MutationPromise<SetAttendanceModeData, SetAttendanceModeVariables>;

interface RecordPeriodAttendanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RecordPeriodAttendanceVariables): MutationRef<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RecordPeriodAttendanceVariables): MutationRef<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;
  operationName: string;
}
export const recordPeriodAttendanceRef: RecordPeriodAttendanceRef;

export function recordPeriodAttendance(vars: RecordPeriodAttendanceVariables): MutationPromise<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;
export function recordPeriodAttendance(dc: DataConnect, vars: RecordPeriodAttendanceVariables): MutationPromise<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>;

interface UpdatePeriodAttendanceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePeriodAttendanceVariables): MutationRef<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdatePeriodAttendanceVariables): MutationRef<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;
  operationName: string;
}
export const updatePeriodAttendanceRef: UpdatePeriodAttendanceRef;

export function updatePeriodAttendance(vars: UpdatePeriodAttendanceVariables): MutationPromise<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;
export function updatePeriodAttendance(dc: DataConnect, vars: UpdatePeriodAttendanceVariables): MutationPromise<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>;

interface CreateAcademicFeeEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAcademicFeeEntryVariables): MutationRef<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAcademicFeeEntryVariables): MutationRef<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;
  operationName: string;
}
export const createAcademicFeeEntryRef: CreateAcademicFeeEntryRef;

export function createAcademicFeeEntry(vars: CreateAcademicFeeEntryVariables): MutationPromise<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;
export function createAcademicFeeEntry(dc: DataConnect, vars: CreateAcademicFeeEntryVariables): MutationPromise<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>;

interface UpdateAcademicFeeEntryStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateAcademicFeeEntryStatusVariables): MutationRef<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateAcademicFeeEntryStatusVariables): MutationRef<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;
  operationName: string;
}
export const updateAcademicFeeEntryStatusRef: UpdateAcademicFeeEntryStatusRef;

export function updateAcademicFeeEntryStatus(vars: UpdateAcademicFeeEntryStatusVariables): MutationPromise<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;
export function updateAcademicFeeEntryStatus(dc: DataConnect, vars: UpdateAcademicFeeEntryStatusVariables): MutationPromise<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>;

interface CreateSchoolSyllabusConfigRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateSchoolSyllabusConfigVariables): MutationRef<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateSchoolSyllabusConfigVariables): MutationRef<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;
  operationName: string;
}
export const createSchoolSyllabusConfigRef: CreateSchoolSyllabusConfigRef;

export function createSchoolSyllabusConfig(vars: CreateSchoolSyllabusConfigVariables): MutationPromise<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;
export function createSchoolSyllabusConfig(dc: DataConnect, vars: CreateSchoolSyllabusConfigVariables): MutationPromise<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>;

interface UpdateSchoolSyllabusConfigRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSchoolSyllabusConfigVariables): MutationRef<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateSchoolSyllabusConfigVariables): MutationRef<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;
  operationName: string;
}
export const updateSchoolSyllabusConfigRef: UpdateSchoolSyllabusConfigRef;

export function updateSchoolSyllabusConfig(vars: UpdateSchoolSyllabusConfigVariables): MutationPromise<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;
export function updateSchoolSyllabusConfig(dc: DataConnect, vars: UpdateSchoolSyllabusConfigVariables): MutationPromise<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>;

interface GetCurrentUserContextRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserContextData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCurrentUserContextData, undefined>;
  operationName: string;
}
export const getCurrentUserContextRef: GetCurrentUserContextRef;

export function getCurrentUserContext(): QueryPromise<GetCurrentUserContextData, undefined>;
export function getCurrentUserContext(dc: DataConnect): QueryPromise<GetCurrentUserContextData, undefined>;

interface GetCurrentUserByVerifiedPhoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserByVerifiedPhoneData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCurrentUserByVerifiedPhoneData, undefined>;
  operationName: string;
}
export const getCurrentUserByVerifiedPhoneRef: GetCurrentUserByVerifiedPhoneRef;

export function getCurrentUserByVerifiedPhone(): QueryPromise<GetCurrentUserByVerifiedPhoneData, undefined>;
export function getCurrentUserByVerifiedPhone(dc: DataConnect): QueryPromise<GetCurrentUserByVerifiedPhoneData, undefined>;

interface GetCurrentUserByVerifiedEmailRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetCurrentUserByVerifiedEmailData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetCurrentUserByVerifiedEmailData, undefined>;
  operationName: string;
}
export const getCurrentUserByVerifiedEmailRef: GetCurrentUserByVerifiedEmailRef;

export function getCurrentUserByVerifiedEmail(): QueryPromise<GetCurrentUserByVerifiedEmailData, undefined>;
export function getCurrentUserByVerifiedEmail(dc: DataConnect): QueryPromise<GetCurrentUserByVerifiedEmailData, undefined>;

interface GetStudentsByVerifiedParentPhoneRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentsByVerifiedParentPhoneData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetStudentsByVerifiedParentPhoneData, undefined>;
  operationName: string;
}
export const getStudentsByVerifiedParentPhoneRef: GetStudentsByVerifiedParentPhoneRef;

export function getStudentsByVerifiedParentPhone(): QueryPromise<GetStudentsByVerifiedParentPhoneData, undefined>;
export function getStudentsByVerifiedParentPhone(dc: DataConnect): QueryPromise<GetStudentsByVerifiedParentPhoneData, undefined>;

interface GetStudentsByVerifiedParentEmailRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetStudentsByVerifiedParentEmailData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetStudentsByVerifiedParentEmailData, undefined>;
  operationName: string;
}
export const getStudentsByVerifiedParentEmailRef: GetStudentsByVerifiedParentEmailRef;

export function getStudentsByVerifiedParentEmail(): QueryPromise<GetStudentsByVerifiedParentEmailData, undefined>;
export function getStudentsByVerifiedParentEmail(dc: DataConnect): QueryPromise<GetStudentsByVerifiedParentEmailData, undefined>;

interface GetAcademicYearAttendanceStatusRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAcademicYearAttendanceStatusVariables): QueryRef<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAcademicYearAttendanceStatusVariables): QueryRef<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;
  operationName: string;
}
export const getAcademicYearAttendanceStatusRef: GetAcademicYearAttendanceStatusRef;

export function getAcademicYearAttendanceStatus(vars: GetAcademicYearAttendanceStatusVariables): QueryPromise<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;
export function getAcademicYearAttendanceStatus(dc: DataConnect, vars: GetAcademicYearAttendanceStatusVariables): QueryPromise<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>;

interface GetPlatformAdminOrganizationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetPlatformAdminOrganizationsVariables): QueryRef<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: GetPlatformAdminOrganizationsVariables): QueryRef<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;
  operationName: string;
}
export const getPlatformAdminOrganizationsRef: GetPlatformAdminOrganizationsRef;

export function getPlatformAdminOrganizations(vars?: GetPlatformAdminOrganizationsVariables): QueryPromise<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;
export function getPlatformAdminOrganizations(dc: DataConnect, vars?: GetPlatformAdminOrganizationsVariables): QueryPromise<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>;

interface GetOrganizationBranchesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationBranchesVariables): QueryRef<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrganizationBranchesVariables): QueryRef<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;
  operationName: string;
}
export const getOrganizationBranchesRef: GetOrganizationBranchesRef;

export function getOrganizationBranches(vars: GetOrganizationBranchesVariables): QueryPromise<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;
export function getOrganizationBranches(dc: DataConnect, vars: GetOrganizationBranchesVariables): QueryPromise<GetOrganizationBranchesData, GetOrganizationBranchesVariables>;

interface GetBranchStaffRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchStaffVariables): QueryRef<GetBranchStaffData, GetBranchStaffVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBranchStaffVariables): QueryRef<GetBranchStaffData, GetBranchStaffVariables>;
  operationName: string;
}
export const getBranchStaffRef: GetBranchStaffRef;

export function getBranchStaff(vars: GetBranchStaffVariables): QueryPromise<GetBranchStaffData, GetBranchStaffVariables>;
export function getBranchStaff(dc: DataConnect, vars: GetBranchStaffVariables): QueryPromise<GetBranchStaffData, GetBranchStaffVariables>;

interface GetBranchSubjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchSubjectsVariables): QueryRef<GetBranchSubjectsData, GetBranchSubjectsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBranchSubjectsVariables): QueryRef<GetBranchSubjectsData, GetBranchSubjectsVariables>;
  operationName: string;
}
export const getBranchSubjectsRef: GetBranchSubjectsRef;

export function getBranchSubjects(vars: GetBranchSubjectsVariables): QueryPromise<GetBranchSubjectsData, GetBranchSubjectsVariables>;
export function getBranchSubjects(dc: DataConnect, vars: GetBranchSubjectsVariables): QueryPromise<GetBranchSubjectsData, GetBranchSubjectsVariables>;

interface GetBranchErpContentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchErpContentVariables): QueryRef<GetBranchErpContentData, GetBranchErpContentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBranchErpContentVariables): QueryRef<GetBranchErpContentData, GetBranchErpContentVariables>;
  operationName: string;
}
export const getBranchErpContentRef: GetBranchErpContentRef;

export function getBranchErpContent(vars: GetBranchErpContentVariables): QueryPromise<GetBranchErpContentData, GetBranchErpContentVariables>;
export function getBranchErpContent(dc: DataConnect, vars: GetBranchErpContentVariables): QueryPromise<GetBranchErpContentData, GetBranchErpContentVariables>;

interface GetSyllabusBoardsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetSyllabusBoardsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetSyllabusBoardsData, undefined>;
  operationName: string;
}
export const getSyllabusBoardsRef: GetSyllabusBoardsRef;

export function getSyllabusBoards(): QueryPromise<GetSyllabusBoardsData, undefined>;
export function getSyllabusBoards(dc: DataConnect): QueryPromise<GetSyllabusBoardsData, undefined>;

interface GetSyllabusSubjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSyllabusSubjectsVariables): QueryRef<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSyllabusSubjectsVariables): QueryRef<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;
  operationName: string;
}
export const getSyllabusSubjectsRef: GetSyllabusSubjectsRef;

export function getSyllabusSubjects(vars: GetSyllabusSubjectsVariables): QueryPromise<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;
export function getSyllabusSubjects(dc: DataConnect, vars: GetSyllabusSubjectsVariables): QueryPromise<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>;

interface GetSyllabusConfigurationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSyllabusConfigurationVariables): QueryRef<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSyllabusConfigurationVariables): QueryRef<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;
  operationName: string;
}
export const getSyllabusConfigurationRef: GetSyllabusConfigurationRef;

export function getSyllabusConfiguration(vars: GetSyllabusConfigurationVariables): QueryPromise<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;
export function getSyllabusConfiguration(dc: DataConnect, vars: GetSyllabusConfigurationVariables): QueryPromise<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>;

interface GetSchoolSetupProgressRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetSchoolSetupProgressVariables): QueryRef<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetSchoolSetupProgressVariables): QueryRef<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;
  operationName: string;
}
export const getSchoolSetupProgressRef: GetSchoolSetupProgressRef;

export function getSchoolSetupProgress(vars: GetSchoolSetupProgressVariables): QueryPromise<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;
export function getSchoolSetupProgress(dc: DataConnect, vars: GetSchoolSetupProgressVariables): QueryPromise<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>;

interface GetBranchStudentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchStudentsVariables): QueryRef<GetBranchStudentsData, GetBranchStudentsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBranchStudentsVariables): QueryRef<GetBranchStudentsData, GetBranchStudentsVariables>;
  operationName: string;
}
export const getBranchStudentsRef: GetBranchStudentsRef;

export function getBranchStudents(vars: GetBranchStudentsVariables): QueryPromise<GetBranchStudentsData, GetBranchStudentsVariables>;
export function getBranchStudents(dc: DataConnect, vars: GetBranchStudentsVariables): QueryPromise<GetBranchStudentsData, GetBranchStudentsVariables>;

interface GetStudentPromotionWorkspaceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentPromotionWorkspaceVariables): QueryRef<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetStudentPromotionWorkspaceVariables): QueryRef<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;
  operationName: string;
}
export const getStudentPromotionWorkspaceRef: GetStudentPromotionWorkspaceRef;

export function getStudentPromotionWorkspace(vars: GetStudentPromotionWorkspaceVariables): QueryPromise<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;
export function getStudentPromotionWorkspace(dc: DataConnect, vars: GetStudentPromotionWorkspaceVariables): QueryPromise<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>;

interface GetStudentExitRecordsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentExitRecordsVariables): QueryRef<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetStudentExitRecordsVariables): QueryRef<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;
  operationName: string;
}
export const getStudentExitRecordsRef: GetStudentExitRecordsRef;

export function getStudentExitRecords(vars: GetStudentExitRecordsVariables): QueryPromise<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;
export function getStudentExitRecords(dc: DataConnect, vars: GetStudentExitRecordsVariables): QueryPromise<GetStudentExitRecordsData, GetStudentExitRecordsVariables>;

interface GetClassStudentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassStudentsVariables): QueryRef<GetClassStudentsData, GetClassStudentsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetClassStudentsVariables): QueryRef<GetClassStudentsData, GetClassStudentsVariables>;
  operationName: string;
}
export const getClassStudentsRef: GetClassStudentsRef;

export function getClassStudents(vars: GetClassStudentsVariables): QueryPromise<GetClassStudentsData, GetClassStudentsVariables>;
export function getClassStudents(dc: DataConnect, vars: GetClassStudentsVariables): QueryPromise<GetClassStudentsData, GetClassStudentsVariables>;

interface GetPrincipalSetupRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPrincipalSetupVariables): QueryRef<GetPrincipalSetupData, GetPrincipalSetupVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPrincipalSetupVariables): QueryRef<GetPrincipalSetupData, GetPrincipalSetupVariables>;
  operationName: string;
}
export const getPrincipalSetupRef: GetPrincipalSetupRef;

export function getPrincipalSetup(vars: GetPrincipalSetupVariables): QueryPromise<GetPrincipalSetupData, GetPrincipalSetupVariables>;
export function getPrincipalSetup(dc: DataConnect, vars: GetPrincipalSetupVariables): QueryPromise<GetPrincipalSetupData, GetPrincipalSetupVariables>;

interface GetFeeManagementWorkspaceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFeeManagementWorkspaceVariables): QueryRef<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetFeeManagementWorkspaceVariables): QueryRef<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;
  operationName: string;
}
export const getFeeManagementWorkspaceRef: GetFeeManagementWorkspaceRef;

export function getFeeManagementWorkspace(vars: GetFeeManagementWorkspaceVariables): QueryPromise<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;
export function getFeeManagementWorkspace(dc: DataConnect, vars: GetFeeManagementWorkspaceVariables): QueryPromise<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>;

interface GetBranchTimetableRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchTimetableVariables): QueryRef<GetBranchTimetableData, GetBranchTimetableVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBranchTimetableVariables): QueryRef<GetBranchTimetableData, GetBranchTimetableVariables>;
  operationName: string;
}
export const getBranchTimetableRef: GetBranchTimetableRef;

export function getBranchTimetable(vars: GetBranchTimetableVariables): QueryPromise<GetBranchTimetableData, GetBranchTimetableVariables>;
export function getBranchTimetable(dc: DataConnect, vars: GetBranchTimetableVariables): QueryPromise<GetBranchTimetableData, GetBranchTimetableVariables>;

interface GetClassDailyFeedRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassDailyFeedVariables): QueryRef<GetClassDailyFeedData, GetClassDailyFeedVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetClassDailyFeedVariables): QueryRef<GetClassDailyFeedData, GetClassDailyFeedVariables>;
  operationName: string;
}
export const getClassDailyFeedRef: GetClassDailyFeedRef;

export function getClassDailyFeed(vars: GetClassDailyFeedVariables): QueryPromise<GetClassDailyFeedData, GetClassDailyFeedVariables>;
export function getClassDailyFeed(dc: DataConnect, vars: GetClassDailyFeedVariables): QueryPromise<GetClassDailyFeedData, GetClassDailyFeedVariables>;

interface GetTeacherWorkspaceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTeacherWorkspaceVariables): QueryRef<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTeacherWorkspaceVariables): QueryRef<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;
  operationName: string;
}
export const getTeacherWorkspaceRef: GetTeacherWorkspaceRef;

export function getTeacherWorkspace(vars: GetTeacherWorkspaceVariables): QueryPromise<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;
export function getTeacherWorkspace(dc: DataConnect, vars: GetTeacherWorkspaceVariables): QueryPromise<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>;

interface GetParentWorkspaceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetParentWorkspaceVariables): QueryRef<GetParentWorkspaceData, GetParentWorkspaceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetParentWorkspaceVariables): QueryRef<GetParentWorkspaceData, GetParentWorkspaceVariables>;
  operationName: string;
}
export const getParentWorkspaceRef: GetParentWorkspaceRef;

export function getParentWorkspace(vars: GetParentWorkspaceVariables): QueryPromise<GetParentWorkspaceData, GetParentWorkspaceVariables>;
export function getParentWorkspace(dc: DataConnect, vars: GetParentWorkspaceVariables): QueryPromise<GetParentWorkspaceData, GetParentWorkspaceVariables>;

interface GetLeaveWorkspaceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLeaveWorkspaceVariables): QueryRef<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetLeaveWorkspaceVariables): QueryRef<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;
  operationName: string;
}
export const getLeaveWorkspaceRef: GetLeaveWorkspaceRef;

export function getLeaveWorkspace(vars: GetLeaveWorkspaceVariables): QueryPromise<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;
export function getLeaveWorkspace(dc: DataConnect, vars: GetLeaveWorkspaceVariables): QueryPromise<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>;

interface GetClassAttendanceByDateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassAttendanceByDateVariables): QueryRef<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetClassAttendanceByDateVariables): QueryRef<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;
  operationName: string;
}
export const getClassAttendanceByDateRef: GetClassAttendanceByDateRef;

export function getClassAttendanceByDate(vars: GetClassAttendanceByDateVariables): QueryPromise<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;
export function getClassAttendanceByDate(dc: DataConnect, vars: GetClassAttendanceByDateVariables): QueryPromise<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>;

interface GetClassExamSchedulesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetClassExamSchedulesVariables): QueryRef<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetClassExamSchedulesVariables): QueryRef<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;
  operationName: string;
}
export const getClassExamSchedulesRef: GetClassExamSchedulesRef;

export function getClassExamSchedules(vars: GetClassExamSchedulesVariables): QueryPromise<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;
export function getClassExamSchedules(dc: DataConnect, vars: GetClassExamSchedulesVariables): QueryPromise<GetClassExamSchedulesData, GetClassExamSchedulesVariables>;

interface GetBranchExamSchedulesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchExamSchedulesVariables): QueryRef<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBranchExamSchedulesVariables): QueryRef<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;
  operationName: string;
}
export const getBranchExamSchedulesRef: GetBranchExamSchedulesRef;

export function getBranchExamSchedules(vars: GetBranchExamSchedulesVariables): QueryPromise<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;
export function getBranchExamSchedules(dc: DataConnect, vars: GetBranchExamSchedulesVariables): QueryPromise<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>;

interface GetParentEventsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetParentEventsVariables): QueryRef<GetParentEventsData, GetParentEventsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetParentEventsVariables): QueryRef<GetParentEventsData, GetParentEventsVariables>;
  operationName: string;
}
export const getParentEventsRef: GetParentEventsRef;

export function getParentEvents(vars: GetParentEventsVariables): QueryPromise<GetParentEventsData, GetParentEventsVariables>;
export function getParentEvents(dc: DataConnect, vars: GetParentEventsVariables): QueryPromise<GetParentEventsData, GetParentEventsVariables>;

interface GetBranchHolidaysRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetBranchHolidaysVariables): QueryRef<GetBranchHolidaysData, GetBranchHolidaysVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetBranchHolidaysVariables): QueryRef<GetBranchHolidaysData, GetBranchHolidaysVariables>;
  operationName: string;
}
export const getBranchHolidaysRef: GetBranchHolidaysRef;

export function getBranchHolidays(vars: GetBranchHolidaysVariables): QueryPromise<GetBranchHolidaysData, GetBranchHolidaysVariables>;
export function getBranchHolidays(dc: DataConnect, vars: GetBranchHolidaysVariables): QueryPromise<GetBranchHolidaysData, GetBranchHolidaysVariables>;

interface GetPeriodAttendanceByDateRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPeriodAttendanceByDateVariables): QueryRef<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPeriodAttendanceByDateVariables): QueryRef<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;
  operationName: string;
}
export const getPeriodAttendanceByDateRef: GetPeriodAttendanceByDateRef;

export function getPeriodAttendanceByDate(vars: GetPeriodAttendanceByDateVariables): QueryPromise<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;
export function getPeriodAttendanceByDate(dc: DataConnect, vars: GetPeriodAttendanceByDateVariables): QueryPromise<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>;

interface GetAcademicFeeEntriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAcademicFeeEntriesVariables): QueryRef<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAcademicFeeEntriesVariables): QueryRef<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;
  operationName: string;
}
export const getAcademicFeeEntriesRef: GetAcademicFeeEntriesRef;

export function getAcademicFeeEntries(vars: GetAcademicFeeEntriesVariables): QueryPromise<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;
export function getAcademicFeeEntries(dc: DataConnect, vars: GetAcademicFeeEntriesVariables): QueryPromise<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>;

interface GetAllBranchClassSubjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAllBranchClassSubjectsVariables): QueryRef<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetAllBranchClassSubjectsVariables): QueryRef<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;
  operationName: string;
}
export const getAllBranchClassSubjectsRef: GetAllBranchClassSubjectsRef;

export function getAllBranchClassSubjects(vars: GetAllBranchClassSubjectsVariables): QueryPromise<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;
export function getAllBranchClassSubjects(dc: DataConnect, vars: GetAllBranchClassSubjectsVariables): QueryPromise<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>;

