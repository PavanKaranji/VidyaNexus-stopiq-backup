enum UserRole {
  teacher,
  parent,
  maintenance,
  administrator,
  principal,
  labInstructor,
  librarian,
  accountant,
}

extension UserRoleX on UserRole {
  String get label {
    switch (this) {
      case UserRole.teacher:
        return 'Teacher';
      case UserRole.parent:
        return 'Parent';
      case UserRole.maintenance:
        return 'Non-Teaching';
      case UserRole.administrator:
        return 'Administrator';
      case UserRole.principal:
        return 'Principal';
      case UserRole.labInstructor:
        return 'Lab Instructor';
      case UserRole.librarian:
        return 'Librarian';
      case UserRole.accountant:
        return 'Accountant';
    }
  }

  String get apiValue {
    switch (this) {
      case UserRole.teacher:
        return 'TEACHER';
      case UserRole.parent:
        return 'PARENT';
      case UserRole.maintenance:
        return 'MAINTENANCE';
      case UserRole.administrator:
        return 'ADMINISTRATOR';
      case UserRole.principal:
        return 'PRINCIPAL';
      case UserRole.labInstructor:
        return 'LAB_INSTRUCTOR';
      case UserRole.librarian:
        return 'LIBRARIAN';
      case UserRole.accountant:
        return 'ACCOUNTANT';
    }
  }

  /// Route for this role's dashboard
  String get dashboardRoute {
    switch (this) {
      case UserRole.teacher:
      case UserRole.principal:
        return '/teacherDashboard';
      case UserRole.parent:
        return '/parentDashboard';
      case UserRole.labInstructor:
        return '/labDashboard';
      case UserRole.librarian:
        return '/libraryDashboard';
      case UserRole.accountant:
        return '/accountantDashboard';
      case UserRole.administrator:
      case UserRole.maintenance:
        return '/dashboard';
    }
  }

  /// Check if this role has teaching capabilities
  bool get canTeach => this == UserRole.teacher || this == UserRole.principal;

  static UserRole fromApi(String value) {
    final normalized = value.toLowerCase().replaceAll('_', '');
    switch (normalized) {
      case 'teacher':
        return UserRole.teacher;
      case 'parent':
        return UserRole.parent;
      case 'maintenance':
      case 'nonteaching':
        return UserRole.maintenance;
      case 'administrator':
        return UserRole.administrator;
      case 'principal':
        return UserRole.principal;
      case 'labinstructor':
        return UserRole.labInstructor;
      case 'librarian':
        return UserRole.librarian;
      case 'accountant':
        return UserRole.accountant;
      default:
        return UserRole.parent;
    }
  }
}
