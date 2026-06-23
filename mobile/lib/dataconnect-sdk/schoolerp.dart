library vidyanexus_dataconnect;
import 'package:firebase_data_connect/firebase_data_connect.dart';
import 'package:flutter/foundation.dart';
import 'dart:convert';

part 'create_organization.dart';

part 'create_branch.dart';

part 'create_user.dart';

part 'link_current_parent_account.dart';

part 'create_parent_user_for_current_auth.dart';

part 'create_parent_profile.dart';

part 'create_teacher_profile.dart';

part 'link_student_parent.dart';

part 'create_academic_year.dart';

part 'create_class.dart';

part 'assign_class_teacher.dart';

part 'delete_class.dart';

part 'create_subject.dart';

part 'create_class_subject.dart';

part 'rename_class_subject.dart';

part 'assign_class_subject_teacher.dart';

part 'remove_class_subject.dart';

part 'update_class_subject_state.dart';

part 'create_language_option.dart';

part 'update_language_option.dart';

part 'create_grade_language_rule.dart';

part 'update_grade_language_rule.dart';

part 'create_grade_language_rule_option.dart';

part 'delete_grade_language_rule_option.dart';

part 'create_teacher_subject.dart';

part 'assign_teacher_subject.dart';

part 'remove_teacher_subject.dart';

part 'assign_teacher_class.dart';

part 'create_fee_config.dart';

part 'create_fee_structure.dart';

part 'create_fee_component.dart';

part 'create_fee_grade_mapping.dart';

part 'create_fee_installment.dart';

part 'create_fee_discount.dart';

part 'create_student_fee_assignment.dart';

part 'create_branch_fee_setting.dart';

part 'update_branch_fee_setting.dart';

part 'create_non_academic_fee_item.dart';

part 'create_non_academic_fee_assignment.dart';

part 'update_non_academic_fee_assignment_status.dart';

part 'record_fee_payment.dart';

part 'record_fee_payment_with_receipt.dart';

part 'mark_fee_receipt_downloaded.dart';

part 'update_payment_gateway_reconciliation.dart';

part 'create_fee_reminder.dart';

part 'create_event.dart';

part 'update_event.dart';

part 'create_student.dart';

part 'update_student.dart';

part 'create_student_language_selection.dart';

part 'update_student_language_selection.dart';

part 'delete_student_language_selection.dart';

part 'promote_student.dart';

part 'transfer_student.dart';

part 'passout_student.dart';

part 'add_holiday.dart';

part 'delete_timetable_entry.dart';

part 'create_timetable_entry.dart';

part 'update_timetable_entry.dart';

part 'create_staff_record.dart';

part 'update_user.dart';

part 'update_user_password_setup_state.dart';

part 'update_staff_record.dart';

part 'deactivate_user.dart';

part 'record_attendance.dart';

part 'update_attendance.dart';

part 'create_assignment.dart';

part 'update_assignment.dart';

part 'delete_assignment.dart';

part 'create_material.dart';

part 'update_material.dart';

part 'delete_material.dart';

part 'enter_mark.dart';

part 'update_mark.dart';

part 'delete_mark.dart';

part 'create_exam_schedule.dart';

part 'update_exam_schedule.dart';

part 'delete_exam_schedule.dart';

part 'create_class_window_entry.dart';

part 'update_class_window_entry.dart';

part 'create_memo.dart';

part 'update_memo.dart';

part 'delete_memo.dart';

part 'create_activity.dart';

part 'update_activity.dart';

part 'delete_activity.dart';

part 'create_feed.dart';

part 'update_feed.dart';

part 'delete_feed.dart';

part 'register_device_token.dart';

part 'update_device_token.dart';

part 'create_notification.dart';

part 'mark_notification_read.dart';

part 'create_leave_request.dart';

part 'update_leave_request_status.dart';

part 'record_leave_attendance.dart';

part 'update_leave_attendance.dart';

part 'set_attendance_mode.dart';

part 'record_period_attendance.dart';

part 'update_period_attendance.dart';

part 'create_academic_fee_entry.dart';

part 'update_academic_fee_entry_status.dart';

part 'create_school_syllabus_config.dart';

part 'update_school_syllabus_config.dart';

part 'get_current_user_context.dart';

part 'get_current_user_by_verified_phone.dart';

part 'get_current_user_by_verified_email.dart';

part 'get_students_by_verified_parent_phone.dart';

part 'get_students_by_verified_parent_email.dart';

part 'get_academic_year_attendance_status.dart';

part 'get_platform_admin_organizations.dart';

part 'get_organization_branches.dart';

part 'get_branch_staff.dart';

part 'get_branch_subjects.dart';

part 'get_branch_erp_content.dart';

part 'get_syllabus_boards.dart';

part 'get_syllabus_subjects.dart';

part 'get_syllabus_configuration.dart';

part 'get_school_setup_progress.dart';

part 'get_branch_students.dart';

part 'get_student_promotion_workspace.dart';

part 'get_student_exit_records.dart';

part 'get_class_students.dart';

part 'get_principal_setup.dart';

part 'get_fee_management_workspace.dart';

part 'get_branch_timetable.dart';

part 'get_class_daily_feed.dart';

part 'get_teacher_workspace.dart';

part 'get_parent_workspace.dart';

part 'get_leave_workspace.dart';

part 'get_class_attendance_by_date.dart';

part 'get_class_exam_schedules.dart';

part 'get_branch_exam_schedules.dart';

part 'get_parent_events.dart';

part 'get_branch_holidays.dart';

part 'get_period_attendance_by_date.dart';

part 'get_academic_fee_entries.dart';

part 'get_all_branch_class_subjects.dart';







class SchoolerpConnector {
  
  
  CreateOrganizationVariablesBuilder createOrganization ({required String name, }) {
    return CreateOrganizationVariablesBuilder(dataConnect, name: name,);
  }
  
  
  CreateBranchVariablesBuilder createBranch ({required String organizationId, required String name, }) {
    return CreateBranchVariablesBuilder(dataConnect, organizationId: organizationId,name: name,);
  }
  
  
  CreateUserVariablesBuilder createUser ({required String firebaseUid, required String name, required String email, required String role, }) {
    return CreateUserVariablesBuilder(dataConnect, firebaseUid: firebaseUid,name: name,email: email,role: role,);
  }
  
  
  LinkCurrentParentAccountVariablesBuilder linkCurrentParentAccount ({required String userId, }) {
    return LinkCurrentParentAccountVariablesBuilder(dataConnect, userId: userId,);
  }
  
  
  CreateParentUserForCurrentAuthVariablesBuilder createParentUserForCurrentAuth ({required String organizationId, required String branchId, required String name, required String email, }) {
    return CreateParentUserForCurrentAuthVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,name: name,email: email,);
  }
  
  
  CreateParentProfileVariablesBuilder createParentProfile ({required String organizationId, required String branchId, required String userId, required String name, required String createdBy, }) {
    return CreateParentProfileVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,userId: userId,name: name,createdBy: createdBy,);
  }
  
  
  CreateTeacherProfileVariablesBuilder createTeacherProfile ({required String organizationId, required String branchId, required String userId, required String name, required String createdBy, }) {
    return CreateTeacherProfileVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,userId: userId,name: name,createdBy: createdBy,);
  }
  
  
  LinkStudentParentVariablesBuilder linkStudentParent ({required String studentId, required String parentId, }) {
    return LinkStudentParentVariablesBuilder(dataConnect, studentId: studentId,parentId: parentId,);
  }
  
  
  CreateAcademicYearVariablesBuilder createAcademicYear ({required String organizationId, required String branchId, required String name, required DateTime startDate, required DateTime endDate, required bool isActive, }) {
    return CreateAcademicYearVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,name: name,startDate: startDate,endDate: endDate,isActive: isActive,);
  }
  
  
  CreateClassVariablesBuilder createClass ({required String organizationId, required String branchId, required String academicYearId, required int grade, required String section, }) {
    return CreateClassVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,grade: grade,section: section,);
  }
  
  
  AssignClassTeacherVariablesBuilder assignClassTeacher ({required String classId, }) {
    return AssignClassTeacherVariablesBuilder(dataConnect, classId: classId,);
  }
  
  
  DeleteClassVariablesBuilder deleteClass ({required String classId, }) {
    return DeleteClassVariablesBuilder(dataConnect, classId: classId,);
  }
  
  
  CreateSubjectVariablesBuilder createSubject ({required String organizationId, required String branchId, required String name, }) {
    return CreateSubjectVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,name: name,);
  }
  
  
  CreateClassSubjectVariablesBuilder createClassSubject ({required String organizationId, required String branchId, required String classId, required String subjectName, }) {
    return CreateClassSubjectVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,classId: classId,subjectName: subjectName,);
  }
  
  
  RenameClassSubjectVariablesBuilder renameClassSubject ({required String classSubjectId, required String subjectName, }) {
    return RenameClassSubjectVariablesBuilder(dataConnect, classSubjectId: classSubjectId,subjectName: subjectName,);
  }
  
  
  AssignClassSubjectTeacherVariablesBuilder assignClassSubjectTeacher ({required String classSubjectId, }) {
    return AssignClassSubjectTeacherVariablesBuilder(dataConnect, classSubjectId: classSubjectId,);
  }
  
  
  RemoveClassSubjectVariablesBuilder removeClassSubject ({required String classSubjectId, }) {
    return RemoveClassSubjectVariablesBuilder(dataConnect, classSubjectId: classSubjectId,);
  }
  
  
  UpdateClassSubjectStateVariablesBuilder updateClassSubjectState ({required String classSubjectId, required String subjectName, required bool isActive, }) {
    return UpdateClassSubjectStateVariablesBuilder(dataConnect, classSubjectId: classSubjectId,subjectName: subjectName,isActive: isActive,);
  }
  
  
  CreateLanguageOptionVariablesBuilder createLanguageOption ({required String organizationId, required String branchId, required String name, }) {
    return CreateLanguageOptionVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,name: name,);
  }
  
  
  UpdateLanguageOptionVariablesBuilder updateLanguageOption ({required String languageOptionId, required String name, }) {
    return UpdateLanguageOptionVariablesBuilder(dataConnect, languageOptionId: languageOptionId,name: name,);
  }
  
  
  CreateGradeLanguageRuleVariablesBuilder createGradeLanguageRule ({required String organizationId, required String branchId, required int grade, }) {
    return CreateGradeLanguageRuleVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,grade: grade,);
  }
  
  
  UpdateGradeLanguageRuleVariablesBuilder updateGradeLanguageRule ({required String gradeLanguageRuleId, }) {
    return UpdateGradeLanguageRuleVariablesBuilder(dataConnect, gradeLanguageRuleId: gradeLanguageRuleId,);
  }
  
  
  CreateGradeLanguageRuleOptionVariablesBuilder createGradeLanguageRuleOption ({required String organizationId, required String branchId, required String gradeLanguageRuleId, required String languageOptionId, required String languageSlot, }) {
    return CreateGradeLanguageRuleOptionVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,gradeLanguageRuleId: gradeLanguageRuleId,languageOptionId: languageOptionId,languageSlot: languageSlot,);
  }
  
  
  DeleteGradeLanguageRuleOptionVariablesBuilder deleteGradeLanguageRuleOption ({required String gradeLanguageRuleOptionId, }) {
    return DeleteGradeLanguageRuleOptionVariablesBuilder(dataConnect, gradeLanguageRuleOptionId: gradeLanguageRuleOptionId,);
  }
  
  
  CreateTeacherSubjectVariablesBuilder createTeacherSubject ({required String organizationId, required String branchId, required String teacherId, required String classId, required String classSubjectId, required String subjectName, }) {
    return CreateTeacherSubjectVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,teacherId: teacherId,classId: classId,classSubjectId: classSubjectId,subjectName: subjectName,);
  }
  
  
  AssignTeacherSubjectVariablesBuilder assignTeacherSubject ({required String organizationId, required String branchId, required String teacherId, required String subjectId, }) {
    return AssignTeacherSubjectVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,teacherId: teacherId,subjectId: subjectId,);
  }
  
  
  RemoveTeacherSubjectVariablesBuilder removeTeacherSubject ({required String id, }) {
    return RemoveTeacherSubjectVariablesBuilder(dataConnect, id: id,);
  }
  
  
  AssignTeacherClassVariablesBuilder assignTeacherClass ({required String organizationId, required String branchId, required String teacherId, required String classId, }) {
    return AssignTeacherClassVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,teacherId: teacherId,classId: classId,);
  }
  
  
  CreateFeeConfigVariablesBuilder createFeeConfig ({required String organizationId, required String branchId, required String name, required double amount, required String frequency, }) {
    return CreateFeeConfigVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,name: name,amount: amount,frequency: frequency,);
  }
  
  
  CreateFeeStructureVariablesBuilder createFeeStructure ({required String organizationId, required String branchId, required String name, }) {
    return CreateFeeStructureVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,name: name,);
  }
  
  
  CreateFeeComponentVariablesBuilder createFeeComponent ({required String feeStructureId, required String name, required String type, required String frequency, }) {
    return CreateFeeComponentVariablesBuilder(dataConnect, feeStructureId: feeStructureId,name: name,type: type,frequency: frequency,);
  }
  
  
  CreateFeeGradeMappingVariablesBuilder createFeeGradeMapping ({required String feeStructureId, required int gradeFrom, required int gradeTo, required double totalAmount, }) {
    return CreateFeeGradeMappingVariablesBuilder(dataConnect, feeStructureId: feeStructureId,gradeFrom: gradeFrom,gradeTo: gradeTo,totalAmount: totalAmount,);
  }
  
  
  CreateFeeInstallmentVariablesBuilder createFeeInstallment ({required String feeStructureId, required String name, required double amount, required DateTime dueDate, }) {
    return CreateFeeInstallmentVariablesBuilder(dataConnect, feeStructureId: feeStructureId,name: name,amount: amount,dueDate: dueDate,);
  }
  
  
  CreateFeeDiscountVariablesBuilder createFeeDiscount ({required String studentId, required String feeStructureId, required String discountType, required double value, required String reason, required String appliesTo, }) {
    return CreateFeeDiscountVariablesBuilder(dataConnect, studentId: studentId,feeStructureId: feeStructureId,discountType: discountType,value: value,reason: reason,appliesTo: appliesTo,);
  }
  
  
  CreateStudentFeeAssignmentVariablesBuilder createStudentFeeAssignment ({required String studentId, required String feeStructureId, required double totalAmount, required DateTime assignedDate, }) {
    return CreateStudentFeeAssignmentVariablesBuilder(dataConnect, studentId: studentId,feeStructureId: feeStructureId,totalAmount: totalAmount,assignedDate: assignedDate,);
  }
  
  
  CreateBranchFeeSettingVariablesBuilder createBranchFeeSetting ({required String organizationId, required String branchId, }) {
    return CreateBranchFeeSettingVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,);
  }
  
  
  UpdateBranchFeeSettingVariablesBuilder updateBranchFeeSetting ({required String branchFeeSettingId, }) {
    return UpdateBranchFeeSettingVariablesBuilder(dataConnect, branchFeeSettingId: branchFeeSettingId,);
  }
  
  
  CreateNonAcademicFeeItemVariablesBuilder createNonAcademicFeeItem ({required String organizationId, required String branchId, required String title, required double amount, required DateTime dueDate, required String category, }) {
    return CreateNonAcademicFeeItemVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,title: title,amount: amount,dueDate: dueDate,category: category,);
  }
  
  
  CreateNonAcademicFeeAssignmentVariablesBuilder createNonAcademicFeeAssignment ({required String studentId, required String nonAcademicFeeItemId, required double totalAmount, required DateTime assignedDate, }) {
    return CreateNonAcademicFeeAssignmentVariablesBuilder(dataConnect, studentId: studentId,nonAcademicFeeItemId: nonAcademicFeeItemId,totalAmount: totalAmount,assignedDate: assignedDate,);
  }
  
  
  UpdateNonAcademicFeeAssignmentStatusVariablesBuilder updateNonAcademicFeeAssignmentStatus ({required String nonAcademicFeeAssignmentId, required String status, }) {
    return UpdateNonAcademicFeeAssignmentStatusVariablesBuilder(dataConnect, nonAcademicFeeAssignmentId: nonAcademicFeeAssignmentId,status: status,);
  }
  
  
  RecordFeePaymentVariablesBuilder recordFeePayment ({required String studentId, required double amountPaid, required DateTime paymentDate, required String paymentMode, }) {
    return RecordFeePaymentVariablesBuilder(dataConnect, studentId: studentId,amountPaid: amountPaid,paymentDate: paymentDate,paymentMode: paymentMode,);
  }
  
  
  RecordFeePaymentWithReceiptVariablesBuilder recordFeePaymentWithReceipt ({required String paymentId, required String receiptId, required String organizationId, required String branchId, required String studentId, required double amountPaid, required DateTime paymentDate, required String paymentMode, required String receiptNumber, required String feeTitle, required String feeCategory, required double subtotalAmount, required String issuedBy, required double gatewayExpectedAmount, }) {
    return RecordFeePaymentWithReceiptVariablesBuilder(dataConnect, paymentId: paymentId,receiptId: receiptId,organizationId: organizationId,branchId: branchId,studentId: studentId,amountPaid: amountPaid,paymentDate: paymentDate,paymentMode: paymentMode,receiptNumber: receiptNumber,feeTitle: feeTitle,feeCategory: feeCategory,subtotalAmount: subtotalAmount,issuedBy: issuedBy,gatewayExpectedAmount: gatewayExpectedAmount,);
  }
  
  
  MarkFeeReceiptDownloadedVariablesBuilder markFeeReceiptDownloaded ({required String feeReceiptId, }) {
    return MarkFeeReceiptDownloadedVariablesBuilder(dataConnect, feeReceiptId: feeReceiptId,);
  }
  
  
  UpdatePaymentGatewayReconciliationVariablesBuilder updatePaymentGatewayReconciliation ({required String paymentGatewayReconciliationId, required String status, }) {
    return UpdatePaymentGatewayReconciliationVariablesBuilder(dataConnect, paymentGatewayReconciliationId: paymentGatewayReconciliationId,status: status,);
  }
  
  
  CreateFeeReminderVariablesBuilder createFeeReminder ({required String studentId, required String message, required String status, }) {
    return CreateFeeReminderVariablesBuilder(dataConnect, studentId: studentId,message: message,status: status,);
  }
  
  
  CreateEventVariablesBuilder createEvent ({required String organizationId, required String branchId, required String title, required DateTime eventDate, }) {
    return CreateEventVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,title: title,eventDate: eventDate,);
  }
  
  
  UpdateEventVariablesBuilder updateEvent ({required String eventId, required String organizationId, required String branchId, required String title, required DateTime eventDate, }) {
    return UpdateEventVariablesBuilder(dataConnect, eventId: eventId,organizationId: organizationId,branchId: branchId,title: title,eventDate: eventDate,);
  }
  
  
  CreateStudentVariablesBuilder createStudent ({required String organizationId, required String branchId, required String classId, required String name, }) {
    return CreateStudentVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,classId: classId,name: name,);
  }
  
  
  UpdateStudentVariablesBuilder updateStudent ({required String studentId, required String classId, required String name, }) {
    return UpdateStudentVariablesBuilder(dataConnect, studentId: studentId,classId: classId,name: name,);
  }
  
  
  CreateStudentLanguageSelectionVariablesBuilder createStudentLanguageSelection ({required String organizationId, required String branchId, required String studentId, required String languageOptionId, required String languageSlot, }) {
    return CreateStudentLanguageSelectionVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,studentId: studentId,languageOptionId: languageOptionId,languageSlot: languageSlot,);
  }
  
  
  UpdateStudentLanguageSelectionVariablesBuilder updateStudentLanguageSelection ({required String studentLanguageSelectionId, required String languageOptionId, }) {
    return UpdateStudentLanguageSelectionVariablesBuilder(dataConnect, studentLanguageSelectionId: studentLanguageSelectionId,languageOptionId: languageOptionId,);
  }
  
  
  DeleteStudentLanguageSelectionVariablesBuilder deleteStudentLanguageSelection ({required String studentLanguageSelectionId, }) {
    return DeleteStudentLanguageSelectionVariablesBuilder(dataConnect, studentLanguageSelectionId: studentLanguageSelectionId,);
  }
  
  
  PromoteStudentVariablesBuilder promoteStudent ({required String organizationId, required String branchId, required String studentId, required String sourceClassId, required String targetClassId, required String targetAcademicYearId, required DateTime actionDate, required String createdBy, }) {
    return PromoteStudentVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,studentId: studentId,sourceClassId: sourceClassId,targetClassId: targetClassId,targetAcademicYearId: targetAcademicYearId,actionDate: actionDate,createdBy: createdBy,);
  }
  
  
  TransferStudentVariablesBuilder transferStudent ({required String organizationId, required String branchId, required String studentId, required String sourceClassId, required String academicYearId, required DateTime actionDate, required String createdBy, }) {
    return TransferStudentVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,studentId: studentId,sourceClassId: sourceClassId,academicYearId: academicYearId,actionDate: actionDate,createdBy: createdBy,);
  }
  
  
  PassoutStudentVariablesBuilder passoutStudent ({required String organizationId, required String branchId, required String studentId, required String sourceClassId, required String academicYearId, required DateTime actionDate, required String createdBy, }) {
    return PassoutStudentVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,studentId: studentId,sourceClassId: sourceClassId,academicYearId: academicYearId,actionDate: actionDate,createdBy: createdBy,);
  }
  
  
  AddHolidayVariablesBuilder addHoliday ({required String organizationId, required String branchId, required String title, required DateTime date, }) {
    return AddHolidayVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,title: title,date: date,);
  }
  
  
  DeleteTimetableEntryVariablesBuilder deleteTimetableEntry ({required String timetableEntryId, }) {
    return DeleteTimetableEntryVariablesBuilder(dataConnect, timetableEntryId: timetableEntryId,);
  }
  
  
  CreateTimetableEntryVariablesBuilder createTimetableEntry ({required String organizationId, required String branchId, required String classId, required int dayOfWeek, required int periodNumber, required String subject, required String teacherId, }) {
    return CreateTimetableEntryVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,classId: classId,dayOfWeek: dayOfWeek,periodNumber: periodNumber,subject: subject,teacherId: teacherId,);
  }
  
  
  UpdateTimetableEntryVariablesBuilder updateTimetableEntry ({required String timetableEntryId, required String classId, required int dayOfWeek, required int periodNumber, required String subject, required String teacherId, }) {
    return UpdateTimetableEntryVariablesBuilder(dataConnect, timetableEntryId: timetableEntryId,classId: classId,dayOfWeek: dayOfWeek,periodNumber: periodNumber,subject: subject,teacherId: teacherId,);
  }
  
  
  CreateStaffRecordVariablesBuilder createStaffRecord ({required String organizationId, required String branchId, required String userId, required String designation, required bool isClassTeacher, }) {
    return CreateStaffRecordVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,userId: userId,designation: designation,isClassTeacher: isClassTeacher,);
  }
  
  
  UpdateUserVariablesBuilder updateUser ({required String userId, required String name, required String role, }) {
    return UpdateUserVariablesBuilder(dataConnect, userId: userId,name: name,role: role,);
  }
  
  
  UpdateUserPasswordSetupStateVariablesBuilder updateUserPasswordSetupState ({required String userId, required bool requiresPasswordSetup, }) {
    return UpdateUserPasswordSetupStateVariablesBuilder(dataConnect, userId: userId,requiresPasswordSetup: requiresPasswordSetup,);
  }
  
  
  UpdateStaffRecordVariablesBuilder updateStaffRecord ({required String staffId, required String designation, required bool isClassTeacher, }) {
    return UpdateStaffRecordVariablesBuilder(dataConnect, staffId: staffId,designation: designation,isClassTeacher: isClassTeacher,);
  }
  
  
  DeactivateUserVariablesBuilder deactivateUser ({required String userId, }) {
    return DeactivateUserVariablesBuilder(dataConnect, userId: userId,);
  }
  
  
  RecordAttendanceVariablesBuilder recordAttendance ({required String studentId, required String classId, required DateTime date, required String status, }) {
    return RecordAttendanceVariablesBuilder(dataConnect, studentId: studentId,classId: classId,date: date,status: status,);
  }
  
  
  UpdateAttendanceVariablesBuilder updateAttendance ({required String id, required String status, }) {
    return UpdateAttendanceVariablesBuilder(dataConnect, id: id,status: status,);
  }
  
  
  CreateAssignmentVariablesBuilder createAssignment ({required String organizationId, required String branchId, required String classId, required String title, required String createdBy, }) {
    return CreateAssignmentVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,classId: classId,title: title,createdBy: createdBy,);
  }
  
  
  UpdateAssignmentVariablesBuilder updateAssignment ({required String assignmentId, required String title, }) {
    return UpdateAssignmentVariablesBuilder(dataConnect, assignmentId: assignmentId,title: title,);
  }
  
  
  DeleteAssignmentVariablesBuilder deleteAssignment ({required String assignmentId, }) {
    return DeleteAssignmentVariablesBuilder(dataConnect, assignmentId: assignmentId,);
  }
  
  
  CreateMaterialVariablesBuilder createMaterial ({required String organizationId, required String branchId, required String classId, required String title, required String fileUrl, required String createdBy, }) {
    return CreateMaterialVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,classId: classId,title: title,fileUrl: fileUrl,createdBy: createdBy,);
  }
  
  
  UpdateMaterialVariablesBuilder updateMaterial ({required String materialId, required String title, required String fileUrl, }) {
    return UpdateMaterialVariablesBuilder(dataConnect, materialId: materialId,title: title,fileUrl: fileUrl,);
  }
  
  
  DeleteMaterialVariablesBuilder deleteMaterial ({required String materialId, }) {
    return DeleteMaterialVariablesBuilder(dataConnect, materialId: materialId,);
  }
  
  
  EnterMarkVariablesBuilder enterMark ({required String organizationId, required String branchId, required String classId, required String studentId, required String subject, required String examType, required double marks, required String createdBy, }) {
    return EnterMarkVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,classId: classId,studentId: studentId,subject: subject,examType: examType,marks: marks,createdBy: createdBy,);
  }
  
  
  UpdateMarkVariablesBuilder updateMark ({required String markId, required String subject, required String examType, required double marks, }) {
    return UpdateMarkVariablesBuilder(dataConnect, markId: markId,subject: subject,examType: examType,marks: marks,);
  }
  
  
  DeleteMarkVariablesBuilder deleteMark ({required String markId, }) {
    return DeleteMarkVariablesBuilder(dataConnect, markId: markId,);
  }
  
  
  CreateExamScheduleVariablesBuilder createExamSchedule ({required String organizationId, required String branchId, required String academicYearId, required String classId, required String subject, required String examType, required String examLabel, required DateTime examDate, required String startTime, required String endTime, required String createdBy, }) {
    return CreateExamScheduleVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,classId: classId,subject: subject,examType: examType,examLabel: examLabel,examDate: examDate,startTime: startTime,endTime: endTime,createdBy: createdBy,);
  }
  
  
  UpdateExamScheduleVariablesBuilder updateExamSchedule ({required String examScheduleId, required String subject, required String examType, required String examLabel, required DateTime examDate, required String startTime, required String endTime, required String updatedBy, }) {
    return UpdateExamScheduleVariablesBuilder(dataConnect, examScheduleId: examScheduleId,subject: subject,examType: examType,examLabel: examLabel,examDate: examDate,startTime: startTime,endTime: endTime,updatedBy: updatedBy,);
  }
  
  
  DeleteExamScheduleVariablesBuilder deleteExamSchedule ({required String examScheduleId, }) {
    return DeleteExamScheduleVariablesBuilder(dataConnect, examScheduleId: examScheduleId,);
  }
  
  
  CreateClassWindowEntryVariablesBuilder createClassWindowEntry ({required String organizationId, required String branchId, required String classId, required DateTime date, required int periodNumber, required String subject, required String description, required String createdBy, }) {
    return CreateClassWindowEntryVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,classId: classId,date: date,periodNumber: periodNumber,subject: subject,description: description,createdBy: createdBy,);
  }
  
  
  UpdateClassWindowEntryVariablesBuilder updateClassWindowEntry ({required String classWindowEntryId, required String subject, required String description, }) {
    return UpdateClassWindowEntryVariablesBuilder(dataConnect, classWindowEntryId: classWindowEntryId,subject: subject,description: description,);
  }
  
  
  CreateMemoVariablesBuilder createMemo ({required String organizationId, required String branchId, required String title, required String message, required String createdBy, }) {
    return CreateMemoVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,title: title,message: message,createdBy: createdBy,);
  }
  
  
  UpdateMemoVariablesBuilder updateMemo ({required String memoId, required String title, required String message, }) {
    return UpdateMemoVariablesBuilder(dataConnect, memoId: memoId,title: title,message: message,);
  }
  
  
  DeleteMemoVariablesBuilder deleteMemo ({required String memoId, }) {
    return DeleteMemoVariablesBuilder(dataConnect, memoId: memoId,);
  }
  
  
  CreateActivityVariablesBuilder createActivity ({required String organizationId, required String branchId, required String title, required String message, required String createdBy, }) {
    return CreateActivityVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,title: title,message: message,createdBy: createdBy,);
  }
  
  
  UpdateActivityVariablesBuilder updateActivity ({required String activityId, required String title, required String message, }) {
    return UpdateActivityVariablesBuilder(dataConnect, activityId: activityId,title: title,message: message,);
  }
  
  
  DeleteActivityVariablesBuilder deleteActivity ({required String activityId, }) {
    return DeleteActivityVariablesBuilder(dataConnect, activityId: activityId,);
  }
  
  
  CreateFeedVariablesBuilder createFeed ({required String organizationId, required String branchId, required String title, required String message, required String createdBy, }) {
    return CreateFeedVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,title: title,message: message,createdBy: createdBy,);
  }
  
  
  UpdateFeedVariablesBuilder updateFeed ({required String feedId, required String title, required String message, }) {
    return UpdateFeedVariablesBuilder(dataConnect, feedId: feedId,title: title,message: message,);
  }
  
  
  DeleteFeedVariablesBuilder deleteFeed ({required String feedId, }) {
    return DeleteFeedVariablesBuilder(dataConnect, feedId: feedId,);
  }
  
  
  RegisterDeviceTokenVariablesBuilder registerDeviceToken ({required String userId, required String token, }) {
    return RegisterDeviceTokenVariablesBuilder(dataConnect, userId: userId,token: token,);
  }
  
  
  UpdateDeviceTokenVariablesBuilder updateDeviceToken ({required String deviceTokenId, }) {
    return UpdateDeviceTokenVariablesBuilder(dataConnect, deviceTokenId: deviceTokenId,);
  }
  
  
  CreateNotificationVariablesBuilder createNotification ({required String organizationId, required String branchId, required String userId, required String title, required String message, required String type, required String createdBy, }) {
    return CreateNotificationVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,userId: userId,title: title,message: message,type: type,createdBy: createdBy,);
  }
  
  
  MarkNotificationReadVariablesBuilder markNotificationRead ({required String notificationId, }) {
    return MarkNotificationReadVariablesBuilder(dataConnect, notificationId: notificationId,);
  }
  
  
  CreateLeaveRequestVariablesBuilder createLeaveRequest ({required String organizationId, required String branchId, required String requesterId, required DateTime fromDate, required DateTime toDate, required String reason, }) {
    return CreateLeaveRequestVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,requesterId: requesterId,fromDate: fromDate,toDate: toDate,reason: reason,);
  }
  
  
  UpdateLeaveRequestStatusVariablesBuilder updateLeaveRequestStatus ({required String leaveRequestId, required String status, required String approverId, }) {
    return UpdateLeaveRequestStatusVariablesBuilder(dataConnect, leaveRequestId: leaveRequestId,status: status,approverId: approverId,);
  }
  
  
  RecordLeaveAttendanceVariablesBuilder recordLeaveAttendance ({required String studentId, required String classId, required DateTime date, }) {
    return RecordLeaveAttendanceVariablesBuilder(dataConnect, studentId: studentId,classId: classId,date: date,);
  }
  
  
  UpdateLeaveAttendanceVariablesBuilder updateLeaveAttendance ({required String id, }) {
    return UpdateLeaveAttendanceVariablesBuilder(dataConnect, id: id,);
  }
  
  
  SetAttendanceModeVariablesBuilder setAttendanceMode ({required String academicYearId, required String attendanceMode, }) {
    return SetAttendanceModeVariablesBuilder(dataConnect, academicYearId: academicYearId,attendanceMode: attendanceMode,);
  }
  
  
  RecordPeriodAttendanceVariablesBuilder recordPeriodAttendance ({required String organizationId, required String branchId, required String studentId, required String classId, required DateTime date, required int periodNumber, required String status, }) {
    return RecordPeriodAttendanceVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,studentId: studentId,classId: classId,date: date,periodNumber: periodNumber,status: status,);
  }
  
  
  UpdatePeriodAttendanceVariablesBuilder updatePeriodAttendance ({required String id, required String status, }) {
    return UpdatePeriodAttendanceVariablesBuilder(dataConnect, id: id,status: status,);
  }
  
  
  CreateAcademicFeeEntryVariablesBuilder createAcademicFeeEntry ({required String organizationId, required String branchId, required String academicYearId, required String studentId, required String name, required double amount, required DateTime dueDate, required String createdBy, }) {
    return CreateAcademicFeeEntryVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,studentId: studentId,name: name,amount: amount,dueDate: dueDate,createdBy: createdBy,);
  }
  
  
  UpdateAcademicFeeEntryStatusVariablesBuilder updateAcademicFeeEntryStatus ({required String academicFeeEntryId, required String status, }) {
    return UpdateAcademicFeeEntryStatusVariablesBuilder(dataConnect, academicFeeEntryId: academicFeeEntryId,status: status,);
  }
  
  
  CreateSchoolSyllabusConfigVariablesBuilder createSchoolSyllabusConfig ({required String organizationId, required String branchId, required String academicYearId, required String syllabusId, }) {
    return CreateSchoolSyllabusConfigVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,syllabusId: syllabusId,);
  }
  
  
  UpdateSchoolSyllabusConfigVariablesBuilder updateSchoolSyllabusConfig ({required String id, required String syllabusId, }) {
    return UpdateSchoolSyllabusConfigVariablesBuilder(dataConnect, id: id,syllabusId: syllabusId,);
  }
  
  
  GetCurrentUserContextVariablesBuilder getCurrentUserContext () {
    return GetCurrentUserContextVariablesBuilder(dataConnect, );
  }
  
  
  GetCurrentUserByVerifiedPhoneVariablesBuilder getCurrentUserByVerifiedPhone () {
    return GetCurrentUserByVerifiedPhoneVariablesBuilder(dataConnect, );
  }
  
  
  GetCurrentUserByVerifiedEmailVariablesBuilder getCurrentUserByVerifiedEmail () {
    return GetCurrentUserByVerifiedEmailVariablesBuilder(dataConnect, );
  }
  
  
  GetStudentsByVerifiedParentPhoneVariablesBuilder getStudentsByVerifiedParentPhone () {
    return GetStudentsByVerifiedParentPhoneVariablesBuilder(dataConnect, );
  }
  
  
  GetStudentsByVerifiedParentEmailVariablesBuilder getStudentsByVerifiedParentEmail () {
    return GetStudentsByVerifiedParentEmailVariablesBuilder(dataConnect, );
  }
  
  
  GetAcademicYearAttendanceStatusVariablesBuilder getAcademicYearAttendanceStatus ({required String academicYearId, }) {
    return GetAcademicYearAttendanceStatusVariablesBuilder(dataConnect, academicYearId: academicYearId,);
  }
  
  
  GetPlatformAdminOrganizationsVariablesBuilder getPlatformAdminOrganizations () {
    return GetPlatformAdminOrganizationsVariablesBuilder(dataConnect, );
  }
  
  
  GetOrganizationBranchesVariablesBuilder getOrganizationBranches ({required String organizationId, }) {
    return GetOrganizationBranchesVariablesBuilder(dataConnect, organizationId: organizationId,);
  }
  
  
  GetBranchStaffVariablesBuilder getBranchStaff ({required String branchId, }) {
    return GetBranchStaffVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetBranchSubjectsVariablesBuilder getBranchSubjects ({required String branchId, }) {
    return GetBranchSubjectsVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetBranchErpContentVariablesBuilder getBranchErpContent ({required String branchId, }) {
    return GetBranchErpContentVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetSyllabusBoardsVariablesBuilder getSyllabusBoards () {
    return GetSyllabusBoardsVariablesBuilder(dataConnect, );
  }
  
  
  GetSyllabusSubjectsVariablesBuilder getSyllabusSubjects ({required String syllabusId, }) {
    return GetSyllabusSubjectsVariablesBuilder(dataConnect, syllabusId: syllabusId,);
  }
  
  
  GetSyllabusConfigurationVariablesBuilder getSyllabusConfiguration ({required String branchId, required String academicYearId, }) {
    return GetSyllabusConfigurationVariablesBuilder(dataConnect, branchId: branchId,academicYearId: academicYearId,);
  }
  
  
  GetSchoolSetupProgressVariablesBuilder getSchoolSetupProgress ({required String branchId, }) {
    return GetSchoolSetupProgressVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetBranchStudentsVariablesBuilder getBranchStudents ({required String branchId, }) {
    return GetBranchStudentsVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetStudentPromotionWorkspaceVariablesBuilder getStudentPromotionWorkspace ({required String branchId, required String sourceAcademicYearId, }) {
    return GetStudentPromotionWorkspaceVariablesBuilder(dataConnect, branchId: branchId,sourceAcademicYearId: sourceAcademicYearId,);
  }
  
  
  GetStudentExitRecordsVariablesBuilder getStudentExitRecords ({required String branchId, required String academicYearId, required String status, }) {
    return GetStudentExitRecordsVariablesBuilder(dataConnect, branchId: branchId,academicYearId: academicYearId,status: status,);
  }
  
  
  GetClassStudentsVariablesBuilder getClassStudents ({required String classId, }) {
    return GetClassStudentsVariablesBuilder(dataConnect, classId: classId,);
  }
  
  
  GetPrincipalSetupVariablesBuilder getPrincipalSetup ({required String branchId, }) {
    return GetPrincipalSetupVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetFeeManagementWorkspaceVariablesBuilder getFeeManagementWorkspace ({required String branchId, }) {
    return GetFeeManagementWorkspaceVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetBranchTimetableVariablesBuilder getBranchTimetable ({required String branchId, }) {
    return GetBranchTimetableVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetClassDailyFeedVariablesBuilder getClassDailyFeed ({required String classId, required DateTime date, required int dayOfWeek, }) {
    return GetClassDailyFeedVariablesBuilder(dataConnect, classId: classId,date: date,dayOfWeek: dayOfWeek,);
  }
  
  
  GetTeacherWorkspaceVariablesBuilder getTeacherWorkspace ({required DateTime date, }) {
    return GetTeacherWorkspaceVariablesBuilder(dataConnect, date: date,);
  }
  
  
  GetParentWorkspaceVariablesBuilder getParentWorkspace ({required DateTime date, }) {
    return GetParentWorkspaceVariablesBuilder(dataConnect, date: date,);
  }
  
  
  GetLeaveWorkspaceVariablesBuilder getLeaveWorkspace ({required String branchId, }) {
    return GetLeaveWorkspaceVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetClassAttendanceByDateVariablesBuilder getClassAttendanceByDate ({required String classId, required DateTime date, }) {
    return GetClassAttendanceByDateVariablesBuilder(dataConnect, classId: classId,date: date,);
  }
  
  
  GetClassExamSchedulesVariablesBuilder getClassExamSchedules ({required String classId, }) {
    return GetClassExamSchedulesVariablesBuilder(dataConnect, classId: classId,);
  }
  
  
  GetBranchExamSchedulesVariablesBuilder getBranchExamSchedules ({required String branchId, }) {
    return GetBranchExamSchedulesVariablesBuilder(dataConnect, branchId: branchId,);
  }
  
  
  GetParentEventsVariablesBuilder getParentEvents ({required String branchId, required DateTime date, }) {
    return GetParentEventsVariablesBuilder(dataConnect, branchId: branchId,date: date,);
  }
  
  
  GetBranchHolidaysVariablesBuilder getBranchHolidays ({required String branchId, required DateTime date, }) {
    return GetBranchHolidaysVariablesBuilder(dataConnect, branchId: branchId,date: date,);
  }
  
  
  GetPeriodAttendanceByDateVariablesBuilder getPeriodAttendanceByDate ({required String classId, required DateTime date, }) {
    return GetPeriodAttendanceByDateVariablesBuilder(dataConnect, classId: classId,date: date,);
  }
  
  
  GetAcademicFeeEntriesVariablesBuilder getAcademicFeeEntries ({required String branchId, required String academicYearId, }) {
    return GetAcademicFeeEntriesVariablesBuilder(dataConnect, branchId: branchId,academicYearId: academicYearId,);
  }
  
  
  GetAllBranchClassSubjectsVariablesBuilder getAllBranchClassSubjects ({required String branchId, }) {
    return GetAllBranchClassSubjectsVariablesBuilder(dataConnect, branchId: branchId,);
  }
  

  static ConnectorConfig connectorConfig = ConnectorConfig(
    'us-east4',
    'schoolerp',
    'vidya-nexus-dev-2-service',
  );

  SchoolerpConnector({required this.dataConnect});
  static SchoolerpConnector get instance {
    return SchoolerpConnector(
        dataConnect: FirebaseDataConnect.instanceFor(
            connectorConfig: connectorConfig,
            sdkType: CallerSDKType.generated));
  }

  FirebaseDataConnect dataConnect;
}
