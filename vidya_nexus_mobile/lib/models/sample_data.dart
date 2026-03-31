import 'user_profile.dart';
import 'user_role.dart';

class SampleData {
  static final Map<UserRole, UserProfile> _users = {
    UserRole.teacher: UserProfile(
      id: 'teacher-001',
      displayName: 'Pavan Sharma',
      email: 'pavan.sharma@vidyanexus.edu',
      avatarUrl: '',
      role: UserRole.teacher,
      permissions: const {'attendance.mark', 'memos.publish'},
      metadata: const {
        'homeroom': 'Grade 5 · Section A',
        'isClassTeacher': true,
        'classId': '5A',
        'sectionId': 'A',
      },
    ),
    UserRole.parent: UserProfile(
      id: 'parent-204',
      displayName: 'Anita Rao',
      email: 'anita.rao@mail.com',
      avatarUrl: '',
      role: UserRole.parent,
      permissions: const {'fees.pay', 'child.view'},
      metadata: const {
        'child': 'Vihaan Rao',
        'childIds': ['student-001'],
        'children': [
          {'id': 'student-001', 'name': 'Vihaan Rao'},
        ],
      },
    ),
    UserRole.maintenance: UserProfile(
      id: 'maint-078',
      displayName: 'Rahul Verma',
      email: 'rahul.verma@vidyanexus.edu',
      avatarUrl: '',
      role: UserRole.maintenance,
      permissions: const {
        'assets.manage',
        'assets.scan',
        'inventory.view',
        'requests.manage',
      },
      metadata: const {
        'department': 'Facilities',
      },
    ),
    UserRole.admin: UserProfile(
      id: 'admin-001',
      displayName: 'Dr. Meera Iyer',
      email: 'meera.iyer@vidyanexus.edu',
      avatarUrl: '',
      role: UserRole.admin,
      permissions: const {
        'assets.manage',
        'assets.scan',
        'inventory.view',
        'requests.manage',
        'users.manage',
        'reports.export',
      },
    ),
    UserRole.principal: UserProfile(
      id: 'principal-001',
      displayName: 'Dr. Rajesh Kumar',
      email: 'principal@school.edu',
      avatarUrl: '',
      role: UserRole.principal,
      permissions: const {
        'school.manage',
        'holidays.manage',
        'reports.view',
      },
    ),
    UserRole.labInstructor: UserProfile(
      id: 'lab-042',
      displayName: 'Mr. Vikram Singh',
      email: 'instructor@school.edu',
      avatarUrl: '',
      role: UserRole.labInstructor,
      permissions: const {
        'lab.manage',
        'inventory.manage',
      },
    ),
    UserRole.librarian: UserProfile(
      id: 'lib-007',
      displayName: 'Mrs. Lakshmi Iyer',
      email: 'librarian@school.edu',
      avatarUrl: '',
      role: UserRole.librarian,
      permissions: const {
        'library.manage',
        'books.manage',
      },
    ),
  };

  static UserProfile userForRole(UserRole role) {
    return _users[role] ?? _users[UserRole.teacher]!;
  }

  static UserRole roleFromToken(String token) {
    final suffix = token.split('-').last;
    switch (suffix) {
      case 'teacher':
        return UserRole.teacher;
      case 'parent':
        return UserRole.parent;
      case 'maintenance':
        return UserRole.maintenance;
      case 'admin':
        return UserRole.admin;
      case 'principal':
        return UserRole.principal;
      case 'labInstructor':
        return UserRole.labInstructor;
      case 'librarian':
        return UserRole.librarian;
      default:
        return UserRole.teacher;
    }
  }

  static Map<String, dynamic> sampleUserJson(UserRole role) {
    return userForRole(role).toJson();
  }
}
