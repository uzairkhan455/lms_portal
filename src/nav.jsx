import { Home, LayoutDashboard, CreditCard, ClipboardList, TrendingUp, Users, ShieldCheck } from 'lucide-react'

export const NAV = {
  student: [
    ['/', 'Home', Home, ''],
    ['/dashboard', 'Dashboard', LayoutDashboard, 'Your numbers at a glance'],
    ['/payment', 'Payment', CreditCard, 'Pay fees and see your history'],
    ['/quiz', 'Quiz', ClipboardList, 'Practice and test yourself'],
    ['/progress', 'Progress', TrendingUp, 'Courses and quiz scores'],
  ],
  teacher: [
    ['/', 'Home', Home, ''],
    ['/students', 'Students', Users, 'See how each student is doing'],
    ['/quizzes', 'Quizzes', ClipboardList, 'Create and manage quizzes'],
  ],
  admin: [
    ['/', 'Home', Home, ''],
    ['/users', 'Users', ShieldCheck, 'Approve and manage accounts'],
    ['/payments', 'Payments', CreditCard, 'Track fee collection'],
  ],
}
