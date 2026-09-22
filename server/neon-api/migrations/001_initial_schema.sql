-- Generated from dataconnect/schema/schema.gql. Do not edit by hand; run scripts/generate-neon-schema-sql.mjs.

CREATE EXTENSION IF NOT EXISTS pgcrypto;



CREATE TABLE IF NOT EXISTS public."organizations" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "organizations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."branches" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "name" text NOT NULL,
  "address" text,
  CONSTRAINT "branches_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."users" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "firebase_uid" text NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "name" text NOT NULL,
  "email" text NOT NULL,
  "phone" text,
  "role" varchar(32) NOT NULL,
  "requires_password_setup" boolean DEFAULT false NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."parents" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "user_id" uuid NOT NULL,
  "name" text NOT NULL,
  "phone" text,
  "email" text,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "parents_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."teachers" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "user_id" uuid NOT NULL,
  "name" text NOT NULL,
  "phone" text,
  "email" text,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "teachers_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."academic_years" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "name" text NOT NULL,
  "start_date" date NOT NULL,
  "end_date" date NOT NULL,
  "is_active" boolean DEFAULT false NOT NULL,
  "attendance_mode" varchar(16),
  CONSTRAINT "academic_years_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."classes" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "grade" integer NOT NULL,
  "section" varchar(2) NOT NULL,
  "class_teacher_id" uuid,
  CONSTRAINT "classes_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."syllabus_boards" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "is_active" boolean DEFAULT true NOT NULL,
  CONSTRAINT "syllabus_boards_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."syllabus_subjects" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "syllabus_id" uuid NOT NULL,
  "grade" integer NOT NULL,
  "subject_name" text NOT NULL,
  CONSTRAINT "syllabus_subjects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."school_syllabus_config" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "syllabus_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  CONSTRAINT "school_syllabus_config_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."class_subjects" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "class_id" uuid NOT NULL,
  "subject_name" text NOT NULL,
  "teacher_id" uuid,
  "is_active" boolean DEFAULT true NOT NULL,
  CONSTRAINT "class_subjects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."language_options" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "name" text NOT NULL,
  "code" varchar(24),
  "display_order" integer DEFAULT 0 NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "language_options_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."grade_language_rules" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "grade" integer NOT NULL,
  "student_choice_enabled" boolean DEFAULT false NOT NULL,
  "first_language_required" boolean DEFAULT true NOT NULL,
  "second_language_required" boolean DEFAULT true NOT NULL,
  "third_language_enabled" boolean DEFAULT false NOT NULL,
  "third_language_required" boolean DEFAULT false NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "grade_language_rules_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."grade_language_rule_options" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "grade_language_rule_id" uuid NOT NULL,
  "language_option_id" uuid NOT NULL,
  "language_slot" varchar(24) NOT NULL,
  "is_default" boolean DEFAULT false NOT NULL,
  CONSTRAINT "grade_language_rule_options_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."teacher_subjects" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "teacher_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "class_subject_id" uuid,
  "subject_name" text NOT NULL,
  CONSTRAINT "teacher_subjects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."subjects" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "name" text NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  CONSTRAINT "subjects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."teacher_subject_assignments" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "teacher_id" uuid NOT NULL,
  "subject_id" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "teacher_subject_assignments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."teacher_class_assignments" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "teacher_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "teacher_class_assignments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."students" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "parent_id" uuid,
  "name" text NOT NULL,
  "dob" date,
  "gender" varchar(16),
  "category" varchar(32),
  "admission_number" text,
  "father_name" text,
  "mother_name" text,
  "parent_phone" text,
  "parent_email" text,
  "aadhaar_number" text,
  "religion" varchar(32),
  "transfer_certificate_id" text,
  "previous_school" text,
  "parent_highest_qualification" text,
  "status" varchar(24) DEFAULT 'active' NOT NULL,
  "exit_academic_year_id" uuid,
  "exit_date" date,
  "exit_reason" text,
  CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."student_language_selections" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "student_id" uuid NOT NULL,
  "language_option_id" uuid NOT NULL,
  "class_subject_id" uuid,
  "language_slot" varchar(24) NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "student_language_selections_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."student_academic_records" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "from_class_id" uuid,
  "class_id" uuid,
  "action" varchar(24) NOT NULL,
  "status" varchar(24) NOT NULL,
  "action_date" date NOT NULL,
  "created_by" uuid NOT NULL,
  "notes" text,
  CONSTRAINT "student_academic_records_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."staff" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "user_id" uuid NOT NULL,
  "designation" text NOT NULL,
  "is_class_teacher" boolean DEFAULT false NOT NULL,
  CONSTRAINT "staff_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_configs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "name" text NOT NULL,
  "amount" double precision NOT NULL,
  "frequency" varchar(16) NOT NULL,
  "fee_category" varchar(32) DEFAULT 'ACADEMIC' NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_configs_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_structures" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "name" text NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "fee_category" varchar(32) DEFAULT 'ACADEMIC' NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_structures_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_components" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "fee_structure_id" uuid NOT NULL,
  "name" text NOT NULL,
  "type" varchar(24) NOT NULL,
  "frequency" varchar(24) NOT NULL,
  CONSTRAINT "fee_components_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_grade_mapping" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "fee_structure_id" uuid NOT NULL,
  "grade_from" integer NOT NULL,
  "grade_to" integer NOT NULL,
  "total_amount" double precision NOT NULL,
  CONSTRAINT "fee_grade_mapping_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_installments" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "fee_structure_id" uuid NOT NULL,
  "name" text NOT NULL,
  "amount" double precision NOT NULL,
  "due_date" date NOT NULL,
  CONSTRAINT "fee_installments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_discounts" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL,
  "fee_structure_id" uuid NOT NULL,
  "fee_component_id" uuid,
  "discount_type" varchar(24) NOT NULL,
  "value" double precision NOT NULL,
  "reason" text NOT NULL,
  "applies_to" varchar(24) NOT NULL,
  "status" varchar(24) DEFAULT 'active' NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_discounts_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."student_fee_assignments" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL,
  "fee_structure_id" uuid NOT NULL,
  "total_amount" double precision NOT NULL,
  "assigned_date" date NOT NULL,
  CONSTRAINT "student_fee_assignments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."branch_fee_settings" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "reminder_only_mode" boolean DEFAULT false NOT NULL,
  "close_requires_paid" boolean DEFAULT false NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "branch_fee_settings_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."non_academic_fee_items" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "title" text NOT NULL,
  "amount" double precision NOT NULL,
  "due_date" date NOT NULL,
  "category" varchar(32) NOT NULL,
  "description" text,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "non_academic_fee_items_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."non_academic_fee_assignments" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL,
  "non_academic_fee_item_id" uuid NOT NULL,
  "total_amount" double precision NOT NULL,
  "assigned_date" date NOT NULL,
  "status" varchar(24) DEFAULT 'pending' NOT NULL,
  "paid_date" date,
  "closed_at" timestamptz,
  "status_note" text,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "non_academic_fee_assignments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_payments" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "fee_category" varchar(32) DEFAULT 'ACADEMIC' NOT NULL,
  "amount_paid" double precision NOT NULL,
  "payment_date" date NOT NULL,
  "payment_mode" varchar(32) NOT NULL,
  "reference" text,
  CONSTRAINT "fee_payments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_receipts" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "fee_payment_id" uuid NOT NULL,
  "receipt_number" varchar(64) NOT NULL,
  "status" varchar(24) DEFAULT 'issued' NOT NULL,
  "fee_title" text NOT NULL,
  "fee_category" varchar(32) NOT NULL,
  "subtotal_amount" double precision NOT NULL,
  "discount_amount" double precision DEFAULT 0 NOT NULL,
  "paid_amount" double precision NOT NULL,
  "balance_after_payment" double precision DEFAULT 0 NOT NULL,
  "payment_mode" varchar(32) NOT NULL,
  "payment_reference" text,
  "receipt_metadata" text,
  "issued_by" uuid NOT NULL,
  "issued_at" timestamptz DEFAULT now() NOT NULL,
  "downloaded_at" timestamptz,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_receipts_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_receipt_sequences" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "next_number" integer DEFAULT 1 NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_receipt_sequences_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_payment_submissions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "fee_category" varchar(32) NOT NULL,
  "academic_fee_entry_id" uuid,
  "non_academic_fee_assignment_id" uuid,
  "amount_claimed" double precision NOT NULL,
  "upi_transaction_id" varchar(64) NOT NULL,
  "screenshot_storage_path" text NOT NULL,
  "screenshot_sha256" varchar(64) NOT NULL,
  "submitted_by" uuid NOT NULL,
  "status" varchar(24) DEFAULT 'pending' NOT NULL,
  "rejection_reason" text,
  "reviewed_by" uuid,
  "reviewed_at" timestamptz,
  "confirmed_fee_payment_id" uuid,
  "confirmed_ledger_entry_id" uuid,
  "submitted_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_payment_submissions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_ledger_entries" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "entry_type" varchar(32) NOT NULL,
  "fee_category" varchar(32) NOT NULL,
  "source_table" varchar(64) NOT NULL,
  "source_id" uuid,
  "amount_delta" double precision DEFAULT 0 NOT NULL,
  "occurred_at" timestamptz DEFAULT now() NOT NULL,
  "memo" text,
  "metadata" text,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_ledger_entries_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_disputes" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "fee_category" varchar(32),
  "status" varchar(24) DEFAULT 'open' NOT NULL,
  "reason" text NOT NULL,
  "opened_by" uuid NOT NULL,
  "resolved_by" uuid,
  "resolution_note" text,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  "resolved_at" timestamptz,
  CONSTRAINT "fee_disputes_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_carry_forward_runs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "source_academic_year_id" uuid NOT NULL,
  "target_academic_year_id" uuid NOT NULL,
  "mode" varchar(24) NOT NULL,
  "status" varchar(24) DEFAULT 'completed' NOT NULL,
  "report_metadata" text,
  "requested_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_carry_forward_runs_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_carry_forward_entries" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "run_id" uuid NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "source_academic_year_id" uuid NOT NULL,
  "target_academic_year_id" uuid NOT NULL,
  "fee_category" varchar(32) NOT NULL,
  "entry_type" varchar(32) NOT NULL,
  "amount_delta" double precision NOT NULL,
  "ledger_entry_id" uuid,
  "status" varchar(32) DEFAULT 'processed' NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "fee_carry_forward_entries_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."fee_reminders" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL,
  "message" text NOT NULL,
  "sent_at" timestamptz DEFAULT now() NOT NULL,
  "category" varchar(32) DEFAULT 'academic' NOT NULL,
  "status" varchar(24) NOT NULL,
  CONSTRAINT "fee_reminders_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."timetable" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "class_id" uuid NOT NULL,
  "day_of_week" integer NOT NULL,
  "period_number" integer NOT NULL,
  "class_subject_id" uuid,
  "subject_id" uuid,
  "subject" text NOT NULL,
  "teacher_id" uuid NOT NULL,
  "topic" text,
  CONSTRAINT "timetable_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."holidays" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "title" text NOT NULL,
  "date" date NOT NULL,
  "description" text,
  CONSTRAINT "holidays_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."class_window_entries" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "date" date NOT NULL,
  "period_number" integer NOT NULL,
  "class_subject_id" uuid,
  "subject_id" uuid,
  "subject" text NOT NULL,
  "description" text NOT NULL,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "class_window_entries_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."attendance" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "student_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "date" date NOT NULL,
  "status" varchar(16) NOT NULL,
  CONSTRAINT "attendance_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."assignments" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "class_subject_id" uuid,
  "subject_id" uuid,
  "title" text NOT NULL,
  "description" text,
  "file_url" text,
  "due_date" date,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "assignments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."materials" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "class_subject_id" uuid,
  "subject_id" uuid,
  "title" text NOT NULL,
  "description" text,
  "file_url" text NOT NULL,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "materials_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."marks" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "class_subject_id" uuid,
  "subject_id" uuid,
  "subject" text NOT NULL,
  "exam_type" varchar(24) NOT NULL,
  "marks" double precision NOT NULL,
  "max_marks" double precision,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "marks_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."exam_schedules" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "class_subject_id" uuid,
  "subject_id" uuid,
  "subject" text NOT NULL,
  "exam_type" varchar(24) NOT NULL,
  "exam_label" varchar(80) NOT NULL,
  "exam_date" date NOT NULL,
  "start_time" varchar(8) NOT NULL,
  "end_time" varchar(8) NOT NULL,
  "max_marks" double precision,
  "syllabus" text,
  "instructions" text,
  "created_by" uuid NOT NULL,
  "updated_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "exam_schedules_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."notifications" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "user_id" uuid NOT NULL,
  "title" text NOT NULL,
  "message" text NOT NULL,
  "type" varchar(32) DEFAULT 'general' NOT NULL,
  "class_id" uuid,
  "student_id" uuid,
  "click_action" text,
  "metadata" text,
  "is_read" boolean DEFAULT false NOT NULL,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."memos" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid,
  "title" text NOT NULL,
  "message" text NOT NULL,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "memos_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."activities" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid,
  "title" text NOT NULL,
  "message" text NOT NULL,
  "activity_date" date,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "activities_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."feeds" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "class_id" uuid,
  "title" text NOT NULL,
  "message" text NOT NULL,
  "external_url" text,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "feeds_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."device_tokens" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "token" text NOT NULL,
  "platform" varchar(24) DEFAULT 'mobile' NOT NULL,
  "device_id" text,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "device_tokens_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."leave_requests" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "student_id" uuid,
  "class_id" uuid,
  "requester_id" uuid NOT NULL,
  "approver_id" uuid,
  "leave_type" varchar(24) DEFAULT 'student' NOT NULL,
  "from_date" date NOT NULL,
  "to_date" date NOT NULL,
  "reason" text NOT NULL,
  "status" varchar(24) DEFAULT 'pending' NOT NULL,
  "approver_comment" text,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "leave_requests_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."events" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "title" text NOT NULL,
  "description" text,
  "event_date" date NOT NULL,
  CONSTRAINT "events_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."period_attendance" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid,
  "branch_id" uuid,
  "student_id" uuid NOT NULL,
  "class_id" uuid NOT NULL,
  "date" date NOT NULL,
  "period_number" integer NOT NULL,
  "status" varchar(16) NOT NULL,
  "teacher_id" uuid,
  CONSTRAINT "period_attendance_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."academic_fee_entries" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "organization_id" uuid NOT NULL,
  "branch_id" uuid NOT NULL,
  "academic_year_id" uuid NOT NULL,
  "student_id" uuid NOT NULL,
  "class_id" uuid,
  "name" text NOT NULL,
  "amount" double precision NOT NULL,
  "due_date" date NOT NULL,
  "status" varchar(16) DEFAULT 'pending' NOT NULL,
  "paid_date" date,
  "closed_at" timestamptz,
  "status_note" text,
  "created_by" uuid NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT "academic_fee_entries_pkey" PRIMARY KEY ("id")
);



-- Foreign keys are added after table creation so forward references are valid.

DO $$
BEGIN
  ALTER TABLE public."branches" ADD CONSTRAINT "branches_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."users" ADD CONSTRAINT "users_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."users" ADD CONSTRAINT "users_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."parents" ADD CONSTRAINT "parents_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."parents" ADD CONSTRAINT "parents_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."parents" ADD CONSTRAINT "parents_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."parents" ADD CONSTRAINT "parents_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teachers" ADD CONSTRAINT "teachers_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teachers" ADD CONSTRAINT "teachers_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teachers" ADD CONSTRAINT "teachers_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teachers" ADD CONSTRAINT "teachers_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_years" ADD CONSTRAINT "academic_years_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_years" ADD CONSTRAINT "academic_years_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."classes" ADD CONSTRAINT "classes_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."classes" ADD CONSTRAINT "classes_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."classes" ADD CONSTRAINT "classes_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."classes" ADD CONSTRAINT "classes_class_teacher_id_fkey" FOREIGN KEY ("class_teacher_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."syllabus_subjects" ADD CONSTRAINT "syllabus_subjects_syllabus_id_fkey" FOREIGN KEY ("syllabus_id") REFERENCES public."syllabus_boards" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."school_syllabus_config" ADD CONSTRAINT "school_syllabus_config_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."school_syllabus_config" ADD CONSTRAINT "school_syllabus_config_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."school_syllabus_config" ADD CONSTRAINT "school_syllabus_config_syllabus_id_fkey" FOREIGN KEY ("syllabus_id") REFERENCES public."syllabus_boards" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."school_syllabus_config" ADD CONSTRAINT "school_syllabus_config_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_subjects" ADD CONSTRAINT "class_subjects_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_subjects" ADD CONSTRAINT "class_subjects_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_subjects" ADD CONSTRAINT "class_subjects_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_subjects" ADD CONSTRAINT "class_subjects_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."language_options" ADD CONSTRAINT "language_options_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."language_options" ADD CONSTRAINT "language_options_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."grade_language_rules" ADD CONSTRAINT "grade_language_rules_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."grade_language_rules" ADD CONSTRAINT "grade_language_rules_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."grade_language_rule_options" ADD CONSTRAINT "grade_language_rule_options_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."grade_language_rule_options" ADD CONSTRAINT "grade_language_rule_options_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."grade_language_rule_options" ADD CONSTRAINT "grade_language_rule_options_grade_language_rule_id_fkey" FOREIGN KEY ("grade_language_rule_id") REFERENCES public."grade_language_rules" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."grade_language_rule_options" ADD CONSTRAINT "grade_language_rule_options_language_option_id_fkey" FOREIGN KEY ("language_option_id") REFERENCES public."language_options" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subjects" ADD CONSTRAINT "teacher_subjects_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subjects" ADD CONSTRAINT "teacher_subjects_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subjects" ADD CONSTRAINT "teacher_subjects_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subjects" ADD CONSTRAINT "teacher_subjects_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subjects" ADD CONSTRAINT "teacher_subjects_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."subjects" ADD CONSTRAINT "subjects_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."subjects" ADD CONSTRAINT "subjects_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subject_assignments" ADD CONSTRAINT "teacher_subject_assignments_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subject_assignments" ADD CONSTRAINT "teacher_subject_assignments_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subject_assignments" ADD CONSTRAINT "teacher_subject_assignments_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_subject_assignments" ADD CONSTRAINT "teacher_subject_assignments_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES public."subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_class_assignments" ADD CONSTRAINT "teacher_class_assignments_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_class_assignments" ADD CONSTRAINT "teacher_class_assignments_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_class_assignments" ADD CONSTRAINT "teacher_class_assignments_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."teacher_class_assignments" ADD CONSTRAINT "teacher_class_assignments_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."students" ADD CONSTRAINT "students_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."students" ADD CONSTRAINT "students_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."students" ADD CONSTRAINT "students_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."students" ADD CONSTRAINT "students_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."students" ADD CONSTRAINT "students_exit_academic_year_id_fkey" FOREIGN KEY ("exit_academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_language_selections" ADD CONSTRAINT "student_language_selections_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_language_selections" ADD CONSTRAINT "student_language_selections_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_language_selections" ADD CONSTRAINT "student_language_selections_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_language_selections" ADD CONSTRAINT "student_language_selections_language_option_id_fkey" FOREIGN KEY ("language_option_id") REFERENCES public."language_options" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_language_selections" ADD CONSTRAINT "student_language_selections_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_academic_records" ADD CONSTRAINT "student_academic_records_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_academic_records" ADD CONSTRAINT "student_academic_records_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_academic_records" ADD CONSTRAINT "student_academic_records_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_academic_records" ADD CONSTRAINT "student_academic_records_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_academic_records" ADD CONSTRAINT "student_academic_records_from_class_id_fkey" FOREIGN KEY ("from_class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_academic_records" ADD CONSTRAINT "student_academic_records_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_academic_records" ADD CONSTRAINT "student_academic_records_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."staff" ADD CONSTRAINT "staff_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."staff" ADD CONSTRAINT "staff_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."staff" ADD CONSTRAINT "staff_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_configs" ADD CONSTRAINT "fee_configs_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_configs" ADD CONSTRAINT "fee_configs_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_configs" ADD CONSTRAINT "fee_configs_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_structures" ADD CONSTRAINT "fee_structures_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_structures" ADD CONSTRAINT "fee_structures_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_structures" ADD CONSTRAINT "fee_structures_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_components" ADD CONSTRAINT "fee_components_fee_structure_id_fkey" FOREIGN KEY ("fee_structure_id") REFERENCES public."fee_structures" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_grade_mapping" ADD CONSTRAINT "fee_grade_mapping_fee_structure_id_fkey" FOREIGN KEY ("fee_structure_id") REFERENCES public."fee_structures" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_installments" ADD CONSTRAINT "fee_installments_fee_structure_id_fkey" FOREIGN KEY ("fee_structure_id") REFERENCES public."fee_structures" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_discounts" ADD CONSTRAINT "fee_discounts_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_discounts" ADD CONSTRAINT "fee_discounts_fee_structure_id_fkey" FOREIGN KEY ("fee_structure_id") REFERENCES public."fee_structures" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_discounts" ADD CONSTRAINT "fee_discounts_fee_component_id_fkey" FOREIGN KEY ("fee_component_id") REFERENCES public."fee_components" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_fee_assignments" ADD CONSTRAINT "student_fee_assignments_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."student_fee_assignments" ADD CONSTRAINT "student_fee_assignments_fee_structure_id_fkey" FOREIGN KEY ("fee_structure_id") REFERENCES public."fee_structures" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."branch_fee_settings" ADD CONSTRAINT "branch_fee_settings_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."branch_fee_settings" ADD CONSTRAINT "branch_fee_settings_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."non_academic_fee_items" ADD CONSTRAINT "non_academic_fee_items_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."non_academic_fee_items" ADD CONSTRAINT "non_academic_fee_items_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."non_academic_fee_assignments" ADD CONSTRAINT "non_academic_fee_assignments_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."non_academic_fee_assignments" ADD CONSTRAINT "non_academic_fee_assignments_non_academic_fee_item_id_fkey" FOREIGN KEY ("non_academic_fee_item_id") REFERENCES public."non_academic_fee_items" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payments" ADD CONSTRAINT "fee_payments_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payments" ADD CONSTRAINT "fee_payments_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipts" ADD CONSTRAINT "fee_receipts_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipts" ADD CONSTRAINT "fee_receipts_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipts" ADD CONSTRAINT "fee_receipts_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipts" ADD CONSTRAINT "fee_receipts_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipts" ADD CONSTRAINT "fee_receipts_fee_payment_id_fkey" FOREIGN KEY ("fee_payment_id") REFERENCES public."fee_payments" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipts" ADD CONSTRAINT "fee_receipts_issued_by_fkey" FOREIGN KEY ("issued_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipt_sequences" ADD CONSTRAINT "fee_receipt_sequences_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipt_sequences" ADD CONSTRAINT "fee_receipt_sequences_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_receipt_sequences" ADD CONSTRAINT "fee_receipt_sequences_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_academic_fee_entry_fkey" FOREIGN KEY ("academic_fee_entry_id") REFERENCES public."academic_fee_entries" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_non_academic_assignment_fkey" FOREIGN KEY ("non_academic_fee_assignment_id") REFERENCES public."non_academic_fee_assignments" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_submitter_fkey" FOREIGN KEY ("submitted_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_reviewer_fkey" FOREIGN KEY ("reviewed_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_payment_fkey" FOREIGN KEY ("confirmed_fee_payment_id") REFERENCES public."fee_payments" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_payment_submissions" ADD CONSTRAINT "fee_payment_submissions_ledger_fkey" FOREIGN KEY ("confirmed_ledger_entry_id") REFERENCES public."fee_ledger_entries" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_ledger_entries" ADD CONSTRAINT "fee_ledger_entries_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_ledger_entries" ADD CONSTRAINT "fee_ledger_entries_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_ledger_entries" ADD CONSTRAINT "fee_ledger_entries_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_ledger_entries" ADD CONSTRAINT "fee_ledger_entries_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_ledger_entries" ADD CONSTRAINT "fee_ledger_entries_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_disputes" ADD CONSTRAINT "fee_disputes_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_disputes" ADD CONSTRAINT "fee_disputes_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_disputes" ADD CONSTRAINT "fee_disputes_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_disputes" ADD CONSTRAINT "fee_disputes_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_disputes" ADD CONSTRAINT "fee_disputes_opened_by_fkey" FOREIGN KEY ("opened_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_disputes" ADD CONSTRAINT "fee_disputes_resolved_by_fkey" FOREIGN KEY ("resolved_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_runs" ADD CONSTRAINT "fee_carry_forward_runs_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_runs" ADD CONSTRAINT "fee_carry_forward_runs_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_runs" ADD CONSTRAINT "fee_cf_runs_source_ay_fkey" FOREIGN KEY ("source_academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_runs" ADD CONSTRAINT "fee_cf_runs_target_ay_fkey" FOREIGN KEY ("target_academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_runs" ADD CONSTRAINT "fee_carry_forward_runs_requested_by_fkey" FOREIGN KEY ("requested_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_entries" ADD CONSTRAINT "fee_cf_entries_run_fkey" FOREIGN KEY ("run_id") REFERENCES public."fee_carry_forward_runs" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_entries" ADD CONSTRAINT "fee_carry_forward_entries_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_entries" ADD CONSTRAINT "fee_carry_forward_entries_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_entries" ADD CONSTRAINT "fee_carry_forward_entries_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_entries" ADD CONSTRAINT "fee_cf_entries_source_ay_fkey" FOREIGN KEY ("source_academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_entries" ADD CONSTRAINT "fee_cf_entries_target_ay_fkey" FOREIGN KEY ("target_academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_carry_forward_entries" ADD CONSTRAINT "fee_cf_entries_ledger_fkey" FOREIGN KEY ("ledger_entry_id") REFERENCES public."fee_ledger_entries" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."fee_reminders" ADD CONSTRAINT "fee_reminders_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."timetable" ADD CONSTRAINT "timetable_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."timetable" ADD CONSTRAINT "timetable_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."timetable" ADD CONSTRAINT "timetable_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."timetable" ADD CONSTRAINT "timetable_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."timetable" ADD CONSTRAINT "timetable_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES public."subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."timetable" ADD CONSTRAINT "timetable_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."holidays" ADD CONSTRAINT "holidays_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."holidays" ADD CONSTRAINT "holidays_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_window_entries" ADD CONSTRAINT "class_window_entries_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_window_entries" ADD CONSTRAINT "class_window_entries_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_window_entries" ADD CONSTRAINT "class_window_entries_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_window_entries" ADD CONSTRAINT "class_window_entries_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_window_entries" ADD CONSTRAINT "class_window_entries_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES public."subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."class_window_entries" ADD CONSTRAINT "class_window_entries_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."attendance" ADD CONSTRAINT "attendance_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."attendance" ADD CONSTRAINT "attendance_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."assignments" ADD CONSTRAINT "assignments_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."assignments" ADD CONSTRAINT "assignments_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."assignments" ADD CONSTRAINT "assignments_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."assignments" ADD CONSTRAINT "assignments_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."assignments" ADD CONSTRAINT "assignments_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES public."subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."assignments" ADD CONSTRAINT "assignments_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."materials" ADD CONSTRAINT "materials_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."materials" ADD CONSTRAINT "materials_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."materials" ADD CONSTRAINT "materials_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."materials" ADD CONSTRAINT "materials_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."materials" ADD CONSTRAINT "materials_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES public."subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."materials" ADD CONSTRAINT "materials_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."marks" ADD CONSTRAINT "marks_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."marks" ADD CONSTRAINT "marks_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."marks" ADD CONSTRAINT "marks_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."marks" ADD CONSTRAINT "marks_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."marks" ADD CONSTRAINT "marks_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."marks" ADD CONSTRAINT "marks_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES public."subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."marks" ADD CONSTRAINT "marks_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_class_subject_id_fkey" FOREIGN KEY ("class_subject_id") REFERENCES public."class_subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES public."subjects" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."exam_schedules" ADD CONSTRAINT "exam_schedules_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."notifications" ADD CONSTRAINT "notifications_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."notifications" ADD CONSTRAINT "notifications_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."notifications" ADD CONSTRAINT "notifications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."notifications" ADD CONSTRAINT "notifications_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."notifications" ADD CONSTRAINT "notifications_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."notifications" ADD CONSTRAINT "notifications_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."memos" ADD CONSTRAINT "memos_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."memos" ADD CONSTRAINT "memos_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."memos" ADD CONSTRAINT "memos_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."memos" ADD CONSTRAINT "memos_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."activities" ADD CONSTRAINT "activities_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."activities" ADD CONSTRAINT "activities_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."activities" ADD CONSTRAINT "activities_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."activities" ADD CONSTRAINT "activities_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."feeds" ADD CONSTRAINT "feeds_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."feeds" ADD CONSTRAINT "feeds_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."feeds" ADD CONSTRAINT "feeds_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."feeds" ADD CONSTRAINT "feeds_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."device_tokens" ADD CONSTRAINT "device_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."leave_requests" ADD CONSTRAINT "leave_requests_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."leave_requests" ADD CONSTRAINT "leave_requests_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."leave_requests" ADD CONSTRAINT "leave_requests_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."leave_requests" ADD CONSTRAINT "leave_requests_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."leave_requests" ADD CONSTRAINT "leave_requests_requester_id_fkey" FOREIGN KEY ("requester_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."leave_requests" ADD CONSTRAINT "leave_requests_approver_id_fkey" FOREIGN KEY ("approver_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."events" ADD CONSTRAINT "events_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."events" ADD CONSTRAINT "events_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."period_attendance" ADD CONSTRAINT "period_attendance_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."period_attendance" ADD CONSTRAINT "period_attendance_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."period_attendance" ADD CONSTRAINT "period_attendance_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."period_attendance" ADD CONSTRAINT "period_attendance_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."period_attendance" ADD CONSTRAINT "period_attendance_teacher_id_fkey" FOREIGN KEY ("teacher_id") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_fee_entries" ADD CONSTRAINT "academic_fee_entries_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES public."organizations" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_fee_entries" ADD CONSTRAINT "academic_fee_entries_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES public."branches" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_fee_entries" ADD CONSTRAINT "academic_fee_entries_academic_year_id_fkey" FOREIGN KEY ("academic_year_id") REFERENCES public."academic_years" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_fee_entries" ADD CONSTRAINT "academic_fee_entries_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES public."students" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_fee_entries" ADD CONSTRAINT "academic_fee_entries_class_id_fkey" FOREIGN KEY ("class_id") REFERENCES public."classes" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public."academic_fee_entries" ADD CONSTRAINT "academic_fee_entries_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES public."users" ("id");
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;



-- Unique constraints and secondary indexes from Data Connect directives.

CREATE INDEX IF NOT EXISTS "organizations_created_at_idx" ON public."organizations" ("created_at");

CREATE UNIQUE INDEX IF NOT EXISTS "branches_organization_id_name_uidx" ON public."branches" ("organization_id", "name");

CREATE INDEX IF NOT EXISTS "branches_organization_id_name_idx" ON public."branches" ("organization_id", "name");

CREATE UNIQUE INDEX IF NOT EXISTS "users_email_uidx" ON public."users" ("email");

CREATE UNIQUE INDEX IF NOT EXISTS "users_firebase_uid_uidx" ON public."users" ("firebase_uid");

CREATE UNIQUE INDEX IF NOT EXISTS "users_phone_uidx" ON public."users" ("phone");

CREATE INDEX IF NOT EXISTS "users_organization_id_branch_id_role_idx" ON public."users" ("organization_id", "branch_id", "role");

CREATE INDEX IF NOT EXISTS "users_branch_id_is_active_idx" ON public."users" ("branch_id", "is_active");

CREATE UNIQUE INDEX IF NOT EXISTS "parents_user_id_uidx" ON public."parents" ("user_id");

CREATE INDEX IF NOT EXISTS "parents_organization_id_branch_id_idx" ON public."parents" ("organization_id", "branch_id");

CREATE INDEX IF NOT EXISTS "parents_phone_idx" ON public."parents" ("phone");

CREATE INDEX IF NOT EXISTS "parents_email_idx" ON public."parents" ("email");

CREATE UNIQUE INDEX IF NOT EXISTS "teachers_user_id_uidx" ON public."teachers" ("user_id");

CREATE INDEX IF NOT EXISTS "teachers_organization_id_branch_id_idx" ON public."teachers" ("organization_id", "branch_id");

CREATE INDEX IF NOT EXISTS "teachers_phone_idx" ON public."teachers" ("phone");

CREATE INDEX IF NOT EXISTS "teachers_email_idx" ON public."teachers" ("email");

CREATE UNIQUE INDEX IF NOT EXISTS "academic_years_branch_id_name_uidx" ON public."academic_years" ("branch_id", "name");

CREATE INDEX IF NOT EXISTS "academic_years_organization_id_branch_id_is_active_idx" ON public."academic_years" ("organization_id", "branch_id", "is_active");

CREATE UNIQUE INDEX IF NOT EXISTS "classes_branch_id_academic_year_id_grade_section_uidx" ON public."classes" ("branch_id", "academic_year_id", "grade", "section");

CREATE INDEX IF NOT EXISTS "classes_organization_id_branch_id_academic_year_id_idx" ON public."classes" ("organization_id", "branch_id", "academic_year_id");

CREATE INDEX IF NOT EXISTS "classes_class_teacher_id_idx" ON public."classes" ("class_teacher_id");

CREATE UNIQUE INDEX IF NOT EXISTS "syllabus_boards_name_uidx" ON public."syllabus_boards" ("name");

CREATE INDEX IF NOT EXISTS "syllabus_boards_name_idx" ON public."syllabus_boards" ("name");

CREATE INDEX IF NOT EXISTS "syllabus_boards_is_active_idx" ON public."syllabus_boards" ("is_active");

CREATE UNIQUE INDEX IF NOT EXISTS "syllabus_subjects_syllabus_id_grade_subject_name_uidx" ON public."syllabus_subjects" ("syllabus_id", "grade", "subject_name");

CREATE INDEX IF NOT EXISTS "syllabus_subjects_syllabus_id_grade_idx" ON public."syllabus_subjects" ("syllabus_id", "grade");

CREATE INDEX IF NOT EXISTS "syllabus_subjects_subject_name_idx" ON public."syllabus_subjects" ("subject_name");

CREATE UNIQUE INDEX IF NOT EXISTS "school_syllabus_config_branch_id_academic_year_id_uidx" ON public."school_syllabus_config" ("branch_id", "academic_year_id");

CREATE INDEX IF NOT EXISTS "school_syllabus_config_organization_id_branch_id_ac_3lbcxc" ON public."school_syllabus_config" ("organization_id", "branch_id", "academic_year_id");

CREATE INDEX IF NOT EXISTS "school_syllabus_config_syllabus_id_idx" ON public."school_syllabus_config" ("syllabus_id");

CREATE UNIQUE INDEX IF NOT EXISTS "class_subjects_class_id_subject_name_uidx" ON public."class_subjects" ("class_id", "subject_name");

CREATE INDEX IF NOT EXISTS "class_subjects_organization_id_branch_id_class_id_i_39khis" ON public."class_subjects" ("organization_id", "branch_id", "class_id", "is_active");

CREATE INDEX IF NOT EXISTS "class_subjects_teacher_id_idx" ON public."class_subjects" ("teacher_id");

CREATE UNIQUE INDEX IF NOT EXISTS "language_options_branch_id_name_uidx" ON public."language_options" ("branch_id", "name");

CREATE INDEX IF NOT EXISTS "language_options_organization_id_branch_id_is_active_idx" ON public."language_options" ("organization_id", "branch_id", "is_active");

CREATE INDEX IF NOT EXISTS "language_options_branch_id_display_order_idx" ON public."language_options" ("branch_id", "display_order");

CREATE UNIQUE INDEX IF NOT EXISTS "grade_language_rules_branch_id_grade_uidx" ON public."grade_language_rules" ("branch_id", "grade");

CREATE INDEX IF NOT EXISTS "grade_language_rules_organization_id_branch_id_grade_idx" ON public."grade_language_rules" ("organization_id", "branch_id", "grade");

CREATE INDEX IF NOT EXISTS "grade_language_rules_branch_id_student_choice_enabled_idx" ON public."grade_language_rules" ("branch_id", "student_choice_enabled");

CREATE UNIQUE INDEX IF NOT EXISTS "glro_rule_slot_option_uidx" ON public."grade_language_rule_options" ("grade_language_rule_id", "language_slot", "language_option_id");

CREATE INDEX IF NOT EXISTS "grade_language_rule_options_grade_language_rule_id__j6r82w" ON public."grade_language_rule_options" ("grade_language_rule_id", "language_slot");

CREATE INDEX IF NOT EXISTS "grade_language_rule_options_organization_id_branch__w29slc" ON public."grade_language_rule_options" ("organization_id", "branch_id", "language_option_id");

CREATE UNIQUE INDEX IF NOT EXISTS "teacher_subjects_teacher_id_class_subject_id_uidx" ON public."teacher_subjects" ("teacher_id", "class_subject_id");

CREATE INDEX IF NOT EXISTS "teacher_subjects_organization_id_branch_id_teacher__vqbfd9" ON public."teacher_subjects" ("organization_id", "branch_id", "teacher_id", "class_id");

CREATE INDEX IF NOT EXISTS "teacher_subjects_class_subject_id_idx" ON public."teacher_subjects" ("class_subject_id");

CREATE UNIQUE INDEX IF NOT EXISTS "subjects_branch_id_name_uidx" ON public."subjects" ("branch_id", "name");

CREATE INDEX IF NOT EXISTS "subjects_organization_id_branch_id_name_idx" ON public."subjects" ("organization_id", "branch_id", "name");

CREATE INDEX IF NOT EXISTS "subjects_organization_id_branch_id_is_active_idx" ON public."subjects" ("organization_id", "branch_id", "is_active");

CREATE INDEX IF NOT EXISTS "teacher_subject_assignments_organization_id_branch__qtion6" ON public."teacher_subject_assignments" ("organization_id", "branch_id", "teacher_id");

CREATE INDEX IF NOT EXISTS "teacher_subject_assignments_subject_id_idx" ON public."teacher_subject_assignments" ("subject_id");

CREATE UNIQUE INDEX IF NOT EXISTS "teacher_class_assignments_teacher_id_class_id_uidx" ON public."teacher_class_assignments" ("teacher_id", "class_id");

CREATE INDEX IF NOT EXISTS "teacher_class_assignments_organization_id_branch_id_spwgcu" ON public."teacher_class_assignments" ("organization_id", "branch_id", "teacher_id");

CREATE INDEX IF NOT EXISTS "teacher_class_assignments_class_id_idx" ON public."teacher_class_assignments" ("class_id");

CREATE UNIQUE INDEX IF NOT EXISTS "students_admission_number_uidx" ON public."students" ("admission_number");

CREATE INDEX IF NOT EXISTS "students_organization_id_branch_id_class_id_idx" ON public."students" ("organization_id", "branch_id", "class_id");

CREATE INDEX IF NOT EXISTS "students_organization_id_branch_id_status_idx" ON public."students" ("organization_id", "branch_id", "status");

CREATE INDEX IF NOT EXISTS "students_parent_id_idx" ON public."students" ("parent_id");

CREATE INDEX IF NOT EXISTS "students_exit_academic_year_id_idx" ON public."students" ("exit_academic_year_id");

CREATE INDEX IF NOT EXISTS "students_admission_number_idx" ON public."students" ("admission_number");

CREATE UNIQUE INDEX IF NOT EXISTS "student_language_selections_student_id_language_slot_uidx" ON public."student_language_selections" ("student_id", "language_slot");

CREATE INDEX IF NOT EXISTS "student_language_selections_student_id_idx" ON public."student_language_selections" ("student_id");

CREATE INDEX IF NOT EXISTS "student_language_selections_organization_id_branch__ihnw34" ON public."student_language_selections" ("organization_id", "branch_id", "language_option_id");

CREATE INDEX IF NOT EXISTS "student_language_selections_class_subject_id_idx" ON public."student_language_selections" ("class_subject_id");

CREATE INDEX IF NOT EXISTS "student_academic_records_organization_id_branch_id__9tjo6e" ON public."student_academic_records" ("organization_id", "branch_id", "academic_year_id", "status");

CREATE INDEX IF NOT EXISTS "student_academic_records_student_id_academic_year_id_idx" ON public."student_academic_records" ("student_id", "academic_year_id");

CREATE INDEX IF NOT EXISTS "student_academic_records_class_id_idx" ON public."student_academic_records" ("class_id");

CREATE INDEX IF NOT EXISTS "student_academic_records_created_by_idx" ON public."student_academic_records" ("created_by");

CREATE UNIQUE INDEX IF NOT EXISTS "staff_user_id_uidx" ON public."staff" ("user_id");

CREATE INDEX IF NOT EXISTS "staff_organization_id_branch_id_idx" ON public."staff" ("organization_id", "branch_id");

CREATE INDEX IF NOT EXISTS "staff_user_id_idx" ON public."staff" ("user_id");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_configs_branch_id_academic_year_id_name_frequen_tvxxaz" ON public."fee_configs" ("branch_id", "academic_year_id", "name", "frequency", "fee_category");

CREATE INDEX IF NOT EXISTS "fee_configs_organization_id_branch_id_academic_year_68mxgb" ON public."fee_configs" ("organization_id", "branch_id", "academic_year_id", "is_active");

CREATE INDEX IF NOT EXISTS "fee_structures_organization_id_branch_id_academic_y_hdq3lo" ON public."fee_structures" ("organization_id", "branch_id", "academic_year_id", "is_active");

CREATE INDEX IF NOT EXISTS "fee_structures_academic_year_id_idx" ON public."fee_structures" ("academic_year_id");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_components_fee_structure_id_name_uidx" ON public."fee_components" ("fee_structure_id", "name");

CREATE INDEX IF NOT EXISTS "fee_components_fee_structure_id_idx" ON public."fee_components" ("fee_structure_id");

CREATE INDEX IF NOT EXISTS "fee_grade_mapping_fee_structure_id_grade_from_grade_to_idx" ON public."fee_grade_mapping" ("fee_structure_id", "grade_from", "grade_to");

CREATE INDEX IF NOT EXISTS "fee_installments_fee_structure_id_due_date_idx" ON public."fee_installments" ("fee_structure_id", "due_date");

CREATE INDEX IF NOT EXISTS "fee_discounts_student_id_fee_structure_id_idx" ON public."fee_discounts" ("student_id", "fee_structure_id");

CREATE INDEX IF NOT EXISTS "fee_discounts_fee_component_id_idx" ON public."fee_discounts" ("fee_component_id");

CREATE INDEX IF NOT EXISTS "fee_discounts_status_idx" ON public."fee_discounts" ("status");

CREATE UNIQUE INDEX IF NOT EXISTS "student_fee_assignments_student_id_fee_structure_id_uidx" ON public."student_fee_assignments" ("student_id", "fee_structure_id");

CREATE INDEX IF NOT EXISTS "student_fee_assignments_student_id_idx" ON public."student_fee_assignments" ("student_id");

CREATE INDEX IF NOT EXISTS "student_fee_assignments_fee_structure_id_idx" ON public."student_fee_assignments" ("fee_structure_id");

CREATE UNIQUE INDEX IF NOT EXISTS "branch_fee_settings_branch_id_uidx" ON public."branch_fee_settings" ("branch_id");

CREATE INDEX IF NOT EXISTS "branch_fee_settings_organization_id_branch_id_idx" ON public."branch_fee_settings" ("organization_id", "branch_id");

CREATE INDEX IF NOT EXISTS "non_academic_fee_items_organization_id_branch_id_is_xkfu6c" ON public."non_academic_fee_items" ("organization_id", "branch_id", "is_active");

CREATE INDEX IF NOT EXISTS "non_academic_fee_items_due_date_idx" ON public."non_academic_fee_items" ("due_date");

CREATE UNIQUE INDEX IF NOT EXISTS "nafa_student_item_uidx" ON public."non_academic_fee_assignments" ("student_id", "non_academic_fee_item_id");

CREATE INDEX IF NOT EXISTS "non_academic_fee_assignments_student_id_status_idx" ON public."non_academic_fee_assignments" ("student_id", "status");

CREATE INDEX IF NOT EXISTS "non_academic_fee_assignments_non_academic_fee_item__qqmdzj" ON public."non_academic_fee_assignments" ("non_academic_fee_item_id", "status");

CREATE INDEX IF NOT EXISTS "fee_payments_student_id_academic_year_id_payment_date_idx" ON public."fee_payments" ("student_id", "academic_year_id", "payment_date");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_receipts_receipt_number_uidx" ON public."fee_receipts" ("receipt_number");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_receipts_fee_payment_id_uidx" ON public."fee_receipts" ("fee_payment_id");

CREATE INDEX IF NOT EXISTS "fee_receipts_organization_id_branch_id_issued_at_idx" ON public."fee_receipts" ("organization_id", "branch_id", "issued_at");

CREATE INDEX IF NOT EXISTS "fee_receipts_student_id_issued_at_idx" ON public."fee_receipts" ("student_id", "issued_at");

CREATE INDEX IF NOT EXISTS "fee_receipts_status_idx" ON public."fee_receipts" ("status");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_receipt_sequences_branch_id_academic_year_id_uidx" ON public."fee_receipt_sequences" ("branch_id", "academic_year_id");

CREATE INDEX IF NOT EXISTS "fee_receipt_sequences_organization_id_branch_id_idx" ON public."fee_receipt_sequences" ("organization_id", "branch_id");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_payment_submission_utr_uidx" ON public."fee_payment_submissions" ("organization_id", "branch_id", "upi_transaction_id");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_payment_submission_hash_uidx" ON public."fee_payment_submissions" ("organization_id", "branch_id", "screenshot_sha256");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_payment_submission_path_uidx" ON public."fee_payment_submissions" ("screenshot_storage_path");

CREATE INDEX IF NOT EXISTS "fee_payment_submissions_organization_id_branch_id_a_h5nwov" ON public."fee_payment_submissions" ("organization_id", "branch_id", "academic_year_id", "status");

CREATE INDEX IF NOT EXISTS "fee_payment_submissions_student_id_academic_year_id_d6yjjo" ON public."fee_payment_submissions" ("student_id", "academic_year_id", "status");

CREATE INDEX IF NOT EXISTS "fee_payment_submissions_submitted_by_submitted_at_idx" ON public."fee_payment_submissions" ("submitted_by", "submitted_at");

CREATE INDEX IF NOT EXISTS "fee_payment_submissions_reviewed_by_reviewed_at_idx" ON public."fee_payment_submissions" ("reviewed_by", "reviewed_at");

CREATE INDEX IF NOT EXISTS "fee_ledger_entries_organization_id_branch_id_academ_itxdqk" ON public."fee_ledger_entries" ("organization_id", "branch_id", "academic_year_id", "student_id");

CREATE INDEX IF NOT EXISTS "fee_ledger_entries_source_table_source_id_idx" ON public."fee_ledger_entries" ("source_table", "source_id");

CREATE INDEX IF NOT EXISTS "fee_ledger_entries_created_at_idx" ON public."fee_ledger_entries" ("created_at");

CREATE INDEX IF NOT EXISTS "fee_disputes_organization_id_branch_id_academic_yea_6ma44s" ON public."fee_disputes" ("organization_id", "branch_id", "academic_year_id", "status");

CREATE INDEX IF NOT EXISTS "fee_disputes_student_id_academic_year_id_status_idx" ON public."fee_disputes" ("student_id", "academic_year_id", "status");

CREATE INDEX IF NOT EXISTS "fee_carry_forward_runs_organization_id_branch_id_so_b546ck" ON public."fee_carry_forward_runs" ("organization_id", "branch_id", "source_academic_year_id", "target_academic_year_id");

CREATE INDEX IF NOT EXISTS "fee_carry_forward_runs_requested_by_created_at_idx" ON public."fee_carry_forward_runs" ("requested_by", "created_at");

CREATE UNIQUE INDEX IF NOT EXISTS "fee_carry_forward_entry_uidx" ON public."fee_carry_forward_entries" ("student_id", "source_academic_year_id", "target_academic_year_id", "fee_category");

CREATE INDEX IF NOT EXISTS "fee_carry_forward_entries_run_id_idx" ON public."fee_carry_forward_entries" ("run_id");

CREATE INDEX IF NOT EXISTS "fee_carry_forward_entries_ledger_entry_id_idx" ON public."fee_carry_forward_entries" ("ledger_entry_id");

CREATE INDEX IF NOT EXISTS "fee_carry_forward_entries_status_idx" ON public."fee_carry_forward_entries" ("status");

CREATE INDEX IF NOT EXISTS "fee_reminders_student_id_status_idx" ON public."fee_reminders" ("student_id", "status");

CREATE INDEX IF NOT EXISTS "fee_reminders_student_id_category_idx" ON public."fee_reminders" ("student_id", "category");

CREATE INDEX IF NOT EXISTS "fee_reminders_sent_at_idx" ON public."fee_reminders" ("sent_at");

CREATE UNIQUE INDEX IF NOT EXISTS "timetable_class_id_day_of_week_period_number_uidx" ON public."timetable" ("class_id", "day_of_week", "period_number");

CREATE INDEX IF NOT EXISTS "timetable_organization_id_branch_id_class_id_day_of_cc1uyn" ON public."timetable" ("organization_id", "branch_id", "class_id", "day_of_week", "period_number");

CREATE INDEX IF NOT EXISTS "timetable_teacher_id_idx" ON public."timetable" ("teacher_id");

CREATE INDEX IF NOT EXISTS "timetable_class_subject_id_idx" ON public."timetable" ("class_subject_id");

CREATE INDEX IF NOT EXISTS "timetable_subject_id_idx" ON public."timetable" ("subject_id");

CREATE UNIQUE INDEX IF NOT EXISTS "holidays_organization_id_branch_id_date_uidx" ON public."holidays" ("organization_id", "branch_id", "date");

CREATE INDEX IF NOT EXISTS "holidays_organization_id_branch_id_date_idx" ON public."holidays" ("organization_id", "branch_id", "date");

CREATE UNIQUE INDEX IF NOT EXISTS "class_window_entries_class_id_date_period_number_uidx" ON public."class_window_entries" ("class_id", "date", "period_number");

CREATE INDEX IF NOT EXISTS "class_window_entries_organization_id_branch_id_clas_k1usct" ON public."class_window_entries" ("organization_id", "branch_id", "class_id", "date");

CREATE INDEX IF NOT EXISTS "class_window_entries_created_by_idx" ON public."class_window_entries" ("created_by");

CREATE UNIQUE INDEX IF NOT EXISTS "attendance_student_id_date_uidx" ON public."attendance" ("student_id", "date");

CREATE INDEX IF NOT EXISTS "attendance_class_id_date_idx" ON public."attendance" ("class_id", "date");

CREATE INDEX IF NOT EXISTS "attendance_student_id_idx" ON public."attendance" ("student_id");

CREATE UNIQUE INDEX IF NOT EXISTS "assignments_class_id_title_due_date_uidx" ON public."assignments" ("class_id", "title", "due_date");

CREATE INDEX IF NOT EXISTS "assignments_organization_id_branch_id_class_id_idx" ON public."assignments" ("organization_id", "branch_id", "class_id");

CREATE INDEX IF NOT EXISTS "assignments_created_by_idx" ON public."assignments" ("created_by");

CREATE INDEX IF NOT EXISTS "assignments_class_id_due_date_idx" ON public."assignments" ("class_id", "due_date");

CREATE UNIQUE INDEX IF NOT EXISTS "materials_class_id_title_file_url_uidx" ON public."materials" ("class_id", "title", "file_url");

CREATE INDEX IF NOT EXISTS "materials_organization_id_branch_id_class_id_idx" ON public."materials" ("organization_id", "branch_id", "class_id");

CREATE INDEX IF NOT EXISTS "materials_created_by_idx" ON public."materials" ("created_by");

CREATE UNIQUE INDEX IF NOT EXISTS "marks_student_id_subject_exam_type_uidx" ON public."marks" ("student_id", "subject", "exam_type");

CREATE INDEX IF NOT EXISTS "marks_organization_id_branch_id_class_id_idx" ON public."marks" ("organization_id", "branch_id", "class_id");

CREATE INDEX IF NOT EXISTS "marks_student_id_idx" ON public."marks" ("student_id");

CREATE INDEX IF NOT EXISTS "marks_class_subject_id_idx" ON public."marks" ("class_subject_id");

CREATE INDEX IF NOT EXISTS "marks_created_by_idx" ON public."marks" ("created_by");

CREATE INDEX IF NOT EXISTS "marks_subject_exam_type_idx" ON public."marks" ("subject", "exam_type");

CREATE UNIQUE INDEX IF NOT EXISTS "exam_schedules_class_id_class_subject_id_exam_type__pg38se" ON public."exam_schedules" ("class_id", "class_subject_id", "exam_type", "exam_label");

CREATE INDEX IF NOT EXISTS "exam_schedules_organization_id_branch_id_academic_y_mwx1a3" ON public."exam_schedules" ("organization_id", "branch_id", "academic_year_id");

CREATE INDEX IF NOT EXISTS "exam_schedules_class_id_exam_date_idx" ON public."exam_schedules" ("class_id", "exam_date");

CREATE INDEX IF NOT EXISTS "exam_schedules_class_subject_id_idx" ON public."exam_schedules" ("class_subject_id");

CREATE INDEX IF NOT EXISTS "exam_schedules_exam_type_idx" ON public."exam_schedules" ("exam_type");

CREATE INDEX IF NOT EXISTS "exam_schedules_created_by_idx" ON public."exam_schedules" ("created_by");

CREATE INDEX IF NOT EXISTS "exam_schedules_updated_by_idx" ON public."exam_schedules" ("updated_by");

CREATE INDEX IF NOT EXISTS "notifications_organization_id_branch_id_idx" ON public."notifications" ("organization_id", "branch_id");

CREATE INDEX IF NOT EXISTS "notifications_user_id_is_read_idx" ON public."notifications" ("user_id", "is_read");

CREATE INDEX IF NOT EXISTS "notifications_type_created_at_idx" ON public."notifications" ("type", "created_at");

CREATE INDEX IF NOT EXISTS "notifications_created_by_idx" ON public."notifications" ("created_by");

CREATE INDEX IF NOT EXISTS "notifications_class_id_idx" ON public."notifications" ("class_id");

CREATE INDEX IF NOT EXISTS "notifications_student_id_idx" ON public."notifications" ("student_id");

CREATE INDEX IF NOT EXISTS "memos_organization_id_branch_id_created_at_idx" ON public."memos" ("organization_id", "branch_id", "created_at");

CREATE INDEX IF NOT EXISTS "memos_class_id_idx" ON public."memos" ("class_id");

CREATE INDEX IF NOT EXISTS "memos_created_by_idx" ON public."memos" ("created_by");

CREATE INDEX IF NOT EXISTS "activities_organization_id_branch_id_activity_date_idx" ON public."activities" ("organization_id", "branch_id", "activity_date");

CREATE INDEX IF NOT EXISTS "activities_class_id_idx" ON public."activities" ("class_id");

CREATE INDEX IF NOT EXISTS "activities_created_by_idx" ON public."activities" ("created_by");

CREATE INDEX IF NOT EXISTS "feeds_organization_id_branch_id_created_at_idx" ON public."feeds" ("organization_id", "branch_id", "created_at");

CREATE INDEX IF NOT EXISTS "feeds_class_id_idx" ON public."feeds" ("class_id");

CREATE INDEX IF NOT EXISTS "feeds_created_by_idx" ON public."feeds" ("created_by");

CREATE UNIQUE INDEX IF NOT EXISTS "device_tokens_token_uidx" ON public."device_tokens" ("token");

CREATE INDEX IF NOT EXISTS "device_tokens_user_id_is_active_idx" ON public."device_tokens" ("user_id", "is_active");

CREATE INDEX IF NOT EXISTS "device_tokens_platform_idx" ON public."device_tokens" ("platform");

CREATE INDEX IF NOT EXISTS "leave_requests_branch_id_status_from_date_idx" ON public."leave_requests" ("branch_id", "status", "from_date");

CREATE INDEX IF NOT EXISTS "leave_requests_class_id_status_idx" ON public."leave_requests" ("class_id", "status");

CREATE INDEX IF NOT EXISTS "leave_requests_student_id_from_date_idx" ON public."leave_requests" ("student_id", "from_date");

CREATE INDEX IF NOT EXISTS "leave_requests_requester_id_idx" ON public."leave_requests" ("requester_id");

CREATE INDEX IF NOT EXISTS "events_organization_id_branch_id_event_date_idx" ON public."events" ("organization_id", "branch_id", "event_date");

CREATE UNIQUE INDEX IF NOT EXISTS "period_attendance_student_id_class_id_date_period_n_vjcw9w" ON public."period_attendance" ("student_id", "class_id", "date", "period_number");

CREATE INDEX IF NOT EXISTS "period_attendance_organization_id_branch_id_class_i_td3ewq" ON public."period_attendance" ("organization_id", "branch_id", "class_id", "date", "period_number");

CREATE INDEX IF NOT EXISTS "period_attendance_student_id_date_idx" ON public."period_attendance" ("student_id", "date");

CREATE UNIQUE INDEX IF NOT EXISTS "academic_fee_entries_student_id_name_academic_year_id_uidx" ON public."academic_fee_entries" ("student_id", "name", "academic_year_id");

CREATE INDEX IF NOT EXISTS "academic_fee_entries_branch_id_academic_year_id_status_idx" ON public."academic_fee_entries" ("branch_id", "academic_year_id", "status");

CREATE INDEX IF NOT EXISTS "academic_fee_entries_student_id_status_idx" ON public."academic_fee_entries" ("student_id", "status");

CREATE INDEX IF NOT EXISTS "academic_fee_entries_class_id_status_idx" ON public."academic_fee_entries" ("class_id", "status");

CREATE INDEX IF NOT EXISTS "academic_fee_entries_due_date_idx" ON public."academic_fee_entries" ("due_date");

