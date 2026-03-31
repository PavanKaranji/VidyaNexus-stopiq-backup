/// API configuration for the Vidya Nexus backend
class ApiConfig {
  // ═══════════════════════════════════════════════════════════════════════════
  // IMPORTANT: Update this IP with your computer's local network IP!
  // 
  // To find your IP:
  // - Windows: Open Command Prompt, run 'ipconfig', look for IPv4 Address
  // - Mac/Linux: Run 'ifconfig' or check WiFi settings
  // 
  // Example: If your IP is 192.168.1.100, use 'http://192.168.1.100:3000/api'
  // ═══════════════════════════════════════════════════════════════════════════
  
  // For real device testing (update with your IP):
  static const String baseUrl = 'http://192.168.1.100:3000/api';
  
  // For Android Emulator only (uncomment if using emulator):
  // static const String baseUrl = 'http://10.0.2.2:3000/api';
  
  static const Duration timeout = Duration(seconds: 30);
  
  // API Endpoints
  static const String auth = '/auth';
  static const String login = '/auth/login';
  static const String register = '/auth/register';
  static const String refreshToken = '/auth/refresh';
  static const String logout = '/auth/logout';
  static const String me = '/auth/me';
  
  static const String organizations = '/organizations';
  static const String branches = '/branches';
  static const String academicYears = '/academic-years';
  static const String students = '/students';
  static const String attendance = '/attendance';
  static const String invoices = '/invoices';
  static const String assets = '/assets';
  static const String memos = '/memos';
}
