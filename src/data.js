const q = (q, o, a) => ({ q, o, a })

export const money = (n) => 'Rs. ' + n.toLocaleString('en-PK')

export const seedUsers = [
  { id: 1, name: 'Ali Raza', email: 'student@demo.com', password: '1234', role: 'student', status: 'approved' },
  { id: 2, name: 'Hamza Khan', email: 'teacher@demo.com', password: '1234', role: 'teacher', status: 'approved' },
  { id: 3, name: 'Portal Admin', email: 'admin@demo.com', password: '1234', role: 'admin', status: 'approved' },
]

export const seedQuizzes = [
  { id: 1, title: 'HTML Basics', course: 'Web Development', questions: [
    q('Which tag creates a link?', ['<link>', '<a>', '<href>', '<url>'], 1),
    q('Which tag is the largest heading?', ['<h6>', '<head>', '<h1>', '<header>'], 2),
    q('Which attribute gives an image its alt text?', ['title', 'src', 'alt', 'name'], 2)] },
  { id: 2, title: 'CSS Layouts', course: 'Web Development', questions: [
    q('Which property creates a flex container?', ['display', 'position', 'float', 'flow'], 0),
    q('Which unit is relative to viewport width?', ['px', 'vw', 'pt', 'cm'], 1),
    q('Which property adds space inside the border?', ['margin', 'gap', 'padding', 'outline'], 2)] },
  { id: 3, title: 'React Essentials', course: 'React', questions: [
    q('Which hook stores component state?', ['useRef', 'useMemo', 'useState', 'useId'], 2),
    q('What does JSX stand for?', ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extra'], 0),
    q('How do you pass data to a child component?', ['props', 'state', 'refs', 'hooks only'], 0)] },
]

export const seedPayments = [
  { id: 1, userId: 1, title: 'Admission fee', amount: 2000, status: 'paid', method: 'Easypaisa', date: '2026-08-05' },
  { id: 2, userId: 1, title: 'Monthly fee - October', amount: 3500, status: 'unpaid' },
  { id: 3, userId: 1, title: 'Monthly fee - November', amount: 3500, status: 'unpaid' },
]

export const courses = [
  { name: 'Web Development', done: 72 },
  { name: 'JavaScript', done: 60 },
  { name: 'React', done: 35 },
  { name: 'UI Design', done: 45 },
]

export const news = [
  { t: 'Mid-term quizzes open this Friday', d: 'Check the Quiz page for the full list.' },
  { t: 'October fee deadline is the 25th', d: 'Pay from the Payment page to avoid a late charge.' },
  { t: 'Weekend lab session for React', d: 'Saturday, 3 PM in Lab 2.' },
]

export const deadlines = [
  { t: 'Portfolio landing page', c: 'Web Development', d: 'Oct 18' },
  { t: 'Todo app with hooks', c: 'React', d: 'Oct 22' },
  { t: 'Figma wireframes', c: 'UI Design', d: 'Oct 27' },
]
