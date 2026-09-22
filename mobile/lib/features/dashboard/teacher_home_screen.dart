import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../providers/auth_controller.dart';
import '../../teachers/attendance/neon_attendance_screen.dart';
import '../leave/leave_requests_screen.dart';
import '../timetable/timetable_screen.dart';
import '../calendar/calendar_tabs.dart';
import '../exams/exam_screen.dart';
import '../notifications/notification_inbox.dart';
import '../class_window/class_window_screen.dart';
import '../exams/learning_resources_screen.dart';
import 'teacher_overview.dart';

class TeacherHomeScreen extends StatefulWidget {
  const TeacherHomeScreen({super.key});
  @override
  State<TeacherHomeScreen> createState() => _TeacherHomeScreenState();
}
class _TeacherHomeScreenState extends State<TeacherHomeScreen> {
  int _tab = 2;
  static const _labels = ['Dashboard', 'Calendar', 'Attendance', 'Academics', 'Class Window', 'Notices'];
  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthController>();
    return Scaffold(
      appBar: AppBar(title: Text(_labels[_tab]), actions: [
        IconButton(tooltip:'Timetable',icon:const Icon(Icons.schedule),onPressed:()=>Navigator.of(context).push(MaterialPageRoute(builder:(_)=>const TimetableScreen()))),
        IconButton(tooltip:'Leave requests',icon:const Icon(Icons.event_note),onPressed:()=>Navigator.of(context).push(MaterialPageRoute(builder:(_)=>const LeaveRequestsScreen()))),
        IconButton(tooltip: 'Logout', icon: const Icon(Icons.logout), onPressed: () async {
          try {await auth.logout();}
          finally {if (context.mounted) Navigator.of(context).pushReplacementNamed('/login');}
        }),
      ]),
      body: SafeArea(child: _tab == 2 ? const NeonAttendanceScreen() : _tab == 1 ? const TeacherCalendarTab() : _tab == 3 ? ListView(children:[
        ListTile(leading:const Icon(Icons.schedule),title:const Text('Timetable'),onTap:()=>Navigator.of(context).push(MaterialPageRoute(builder:(_)=>const TimetableScreen()))),
        ListTile(leading:const Icon(Icons.event_note),title:const Text('Exams'),onTap:()=>Navigator.of(context).push(MaterialPageRoute(builder:(_)=>const ExamScreen()))),
        ListTile(leading:const Icon(Icons.folder_outlined),title:const Text('Materials & assignments'),onTap:()=>Navigator.push(context,MaterialPageRoute(builder:(_)=>const LearningResourcesScreen()))),
      ]) : _tab == 5 ? const NotificationInbox(canCompose:true) : _tab == 4 ? const ClassWindowScreen() : const TeacherOverview()),
      bottomNavigationBar: BottomNavigationBar(type: BottomNavigationBarType.fixed, currentIndex: _tab, onTap: (value) => setState(() => _tab = value), items: const [
        BottomNavigationBarItem(icon: Icon(Icons.dashboard_outlined), label: 'Dashboard'),
        BottomNavigationBarItem(icon: Icon(Icons.calendar_today), label: 'Calendar'),
        BottomNavigationBarItem(icon: Icon(Icons.fact_check_outlined), label: 'Attendance'),
        BottomNavigationBarItem(icon: Icon(Icons.menu_book), label: 'Academics'),
        BottomNavigationBarItem(icon: Icon(Icons.view_day_outlined), label: 'Class Window'),
        BottomNavigationBarItem(icon: Icon(Icons.notifications_outlined), label: 'Notices'),
      ]),
    );
  }
}
