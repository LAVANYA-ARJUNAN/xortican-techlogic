import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  CalendarClock,
  Presentation,
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  UserCheck,
  DollarSign,
  Building2,
  Bell,
  ChevronLeft,
  LogOut,
  TrendingUp,
  Search,
  Menu,
  X,
  ArrowLeft,
  Moon,
  Sun,
} from 'lucide-react';

const BRANCH_DATA = {
  all: {
    label: 'All Branches',
    kpis: {
      totalLeads: 148,
      leadsNote: '+14 new leads today',
      students: 86,
      studentsNote: '+12 admissions this month',
      conversion: '58.1%',
      conversionNote: 'Lead enrollment metrics',
      pendingFees: '$35,000',
      pendingNote: 'Awaiting fee collections',
      todayCollection: '$2,450',
      todayCollectionNote: 'Payments collected today',
      monthlyCollection: '$24,800',
      monthlyCollectionNote: 'Collections in current month',
      todayFollowups: 12,
      followupsNote: '3 followups scheduled next',
      coursesRunning: 8,
      coursesNote: 'Active curriculum tracks',
    },
    leadSeries: [
      { month: 'Jun 2026', leads: 28, admissions: 16 },
      { month: 'Jul 2026', leads: 34, admissions: 20 },
      { month: 'Aug 2026', leads: 42, admissions: 24 },
      { month: 'Sep 2026', leads: 38, admissions: 23 },
      { month: 'Oct 2026', leads: 46, admissions: 27 },
      { month: 'Nov 2026', leads: 52, admissions: 31 },
    ],
    feeSeries: [
      { month: 'Jun 2026', amount: 14200 },
      { month: 'Jul 2026', amount: 18500 },
      { month: 'Aug 2026', amount: 24800 },
      { month: 'Sep 2026', amount: 21400 },
      { month: 'Oct 2026', amount: 23100 },
      { month: 'Nov 2026', amount: 24800 },
    ],
  },
  main: {
    label: 'Coimbatore HQ',
    kpis: {
      totalLeads: 84,
      leadsNote: '+8 new leads today',
      students: 52,
      studentsNote: '+7 admissions this month',
      conversion: '61.9%',
      conversionNote: 'Lead enrollment metrics',
      pendingFees: '$18,500',
      pendingNote: 'Awaiting fee collections',
      todayCollection: '$1,600',
      todayCollectionNote: 'Payments collected today',
      monthlyCollection: '$15,200',
      monthlyCollectionNote: 'Collections in current month',
      todayFollowups: 7,
      followupsNote: '2 followups scheduled next',
      coursesRunning: 5,
      coursesNote: 'Active curriculum tracks',
    },
    leadSeries: [
      { month: 'Jun 2026', leads: 18, admissions: 10 },
      { month: 'Jul 2026', leads: 20, admissions: 13 },
      { month: 'Aug 2026', leads: 24, admissions: 15 },
      { month: 'Sep 2026', leads: 22, admissions: 14 },
      { month: 'Oct 2026', leads: 27, admissions: 17 },
      { month: 'Nov 2026', leads: 31, admissions: 19 },
    ],
    feeSeries: [
      { month: 'Jun 2026', amount: 8800 },
      { month: 'Jul 2026', amount: 11200 },
      { month: 'Aug 2026', amount: 15200 },
      { month: 'Sep 2026', amount: 13100 },
      { month: 'Oct 2026', amount: 14400 },
      { month: 'Nov 2026', amount: 15200 },
    ],
  },
  north: {
    label: 'Chennai Center',
    kpis: {
      totalLeads: 64,
      leadsNote: '+6 new leads today',
      students: 34,
      studentsNote: '+5 admissions this month',
      conversion: '53.1%',
      conversionNote: 'Lead enrollment metrics',
      pendingFees: '$16,500',
      pendingNote: 'Awaiting fee collections',
      todayCollection: '$850',
      todayCollectionNote: 'Payments collected today',
      monthlyCollection: '$9,600',
      monthlyCollectionNote: 'Collections in current month',
      todayFollowups: 5,
      followupsNote: '1 followup scheduled next',
      coursesRunning: 3,
      coursesNote: 'Active curriculum tracks',
    },
    leadSeries: [
      { month: 'Jun 2026', leads: 10, admissions: 6 },
      { month: 'Jul 2026', leads: 14, admissions: 7 },
      { month: 'Aug 2026', leads: 18, admissions: 9 },
      { month: 'Sep 2026', leads: 16, admissions: 9 },
      { month: 'Oct 2026', leads: 19, admissions: 10 },
      { month: 'Nov 2026', leads: 21, admissions: 12 },
    ],
    feeSeries: [
      { month: 'Jun 2026', amount: 5400 },
      { month: 'Jul 2026', amount: 7300 },
      { month: 'Aug 2026', amount: 9600 },
      { month: 'Sep 2026', amount: 8300 },
      { month: 'Oct 2026', amount: 8700 },
      { month: 'Nov 2026', amount: 9600 },
    ],
  },
};

const SIDEBAR_GROUPS = [
  {
    title: 'MAIN',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'reports', label: 'Reports', icon: BarChart3 },
    ],
  },
  {
    title: 'CRM MODULES',
    items: [
      { id: 'leads', label: 'Leads', icon: Users },
      { id: 'followups', label: 'Follow-up Leads', icon: CalendarClock },
      { id: 'demos', label: 'Demo Classes', icon: Presentation },
    ],
  },
  {
    title: 'ACADEMICS',
    items: [
      { id: 'courses', label: 'Courses', icon: BookOpen },
      { id: 'students', label: 'Students', icon: GraduationCap },
      { id: 'enrollments', label: 'Enrollments', icon: ClipboardCheck },
      { id: 'trainers', label: 'Trainers', icon: UserCheck },
    ],
  },
  {
    title: 'FINANCE',
    items: [{ id: 'finance', label: 'Fee Receipts', icon: DollarSign }],
  },
];

const DEMO_RECORDS = {
  leads: [
    { name: 'Arun Prakash', course: 'Full Stack Web Dev', source: 'Website Form', status: 'Qualified', branch: 'Coimbatore HQ' },
    { name: 'Divya Bharathi', course: 'Data Science & AI', source: 'Referral', status: 'Demo Scheduled', branch: 'Chennai Center' },
    { name: 'Karthik Raja', course: 'Cloud DevOps AWS', source: 'Walk-in', status: 'New Inquiry', branch: 'Coimbatore HQ' },
    { name: 'Sneha Nair', course: 'UI/UX Product Design', source: 'LinkedIn', status: 'Enrolled', branch: 'Coimbatore HQ' },
  ],
  followups: [
    { name: 'Karthik Raja', course: 'Cloud DevOps AWS', due: 'Today · 3:30 PM', counselor: 'Meena S.', priority: 'High' },
    { name: 'Vignesh Kumar', course: 'Full Stack Web Dev', due: 'Today · 5:00 PM', counselor: 'Aravind R.', priority: 'Medium' },
    { name: 'Priya Dharshini', course: 'Python Backend', due: 'Tomorrow · 11:00 AM', counselor: 'Meena S.', priority: 'Normal' },
  ],
  demos: [
    { topic: 'React & Modern Web Architecture', trainer: 'Sanjay M.', time: 'Today · 4:00 PM', attendees: '14 Leads', mode: 'Live Hybrid' },
    { topic: 'Applied AI & Python Pipelines', trainer: 'Anitha V.', time: 'Tomorrow · 10:30 AM', attendees: '9 Leads', mode: 'Classroom' },
    { topic: 'AWS & Docker Production Deployments', trainer: 'Naveen K.', time: 'Sat · 11:00 AM', attendees: '18 Leads', mode: 'Online' },
  ],
  courses: [
    { name: 'Full Stack Engineering', duration: '16 Weeks', batches: '3 Active', enrolled: 34, fee: '$1,250' },
    { name: 'Data Science & Applied AI', duration: '14 Weeks', batches: '2 Active', enrolled: 22, fee: '$1,400' },
    { name: 'Cloud Architecture & DevOps', duration: '12 Weeks', batches: '2 Active', enrolled: 18, fee: '$1,150' },
    { name: 'UI/UX Systems & Figma', duration: '10 Weeks', batches: '1 Active', enrolled: 12, fee: '$950' },
  ],
  students: [
    { id: 'STU-2041', name: 'Harishankar M.', track: 'Full Stack Engineering', attendance: '96%', feeStatus: 'Paid' },
    { id: 'STU-2042', name: 'Keerthana R.', track: 'Data Science & Applied AI', attendance: '94%', feeStatus: 'Partial' },
    { id: 'STU-2043', name: 'Praveen Kumar', track: 'Cloud Architecture & DevOps', attendance: '91%', feeStatus: 'Paid' },
    { id: 'STU-2044', name: 'Aishwarya S.', track: 'UI/UX Systems & Figma', attendance: '98%', feeStatus: 'Paid' },
  ],
  enrollments: [
    { code: 'ENR-881', student: 'Harishankar M.', cohort: 'Cohort Oct-A', date: 'Nov 02, 2026', status: 'Active' },
    { code: 'ENR-882', student: 'Keerthana R.', cohort: 'Cohort Nov-B', date: 'Nov 10, 2026', status: 'Active' },
    { code: 'ENR-883', student: 'Praveen Kumar', cohort: 'Cohort Nov-A', date: 'Nov 15, 2026', status: 'Verified' },
  ],
  trainers: [
    { name: 'Sanjay Madhavan', specialty: 'Frontend & React Systems', batches: '2 Cohorts', rating: '4.9 / 5' },
    { name: 'Anitha Venkat', specialty: 'AI / Machine Learning', batches: '2 Cohorts', rating: '4.8 / 5' },
    { name: 'Naveen Krishnan', specialty: 'Cloud & Kubernetes', batches: '1 Cohort', rating: '4.9 / 5' },
  ],
  finance: [
    { receipt: 'RCP-4091', student: 'Harishankar M.', amount: '$1,250', method: 'Bank Transfer', date: 'Nov 18, 2026' },
    { receipt: 'RCP-4092', student: 'Keerthana R.', amount: '$700', method: 'UPI / Card', date: 'Nov 20, 2026' },
    { receipt: 'RCP-4093', student: 'Aishwarya S.', amount: '$950', method: 'Online Portal', date: 'Nov 22, 2026' },
  ],
  reports: [
    { metric: 'Lead-to-Admission Conversion', current: '58.1%', previous: '51.4%', trend: '+6.7%' },
    { metric: 'Average Batch Attendance', current: '94.8%', previous: '92.1%', trend: '+2.7%' },
    { metric: 'On-Time Fee Collection Rate', current: '89.4%', previous: '84.0%', trend: '+5.4%' },
  ],
};

const InstituteAdminDemo = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [branch, setBranch] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkPreview, setDarkPreview] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);

  const currentData = BRANCH_DATA[branch] || BRANCH_DATA.all;
  const k = currentData.kpis;
  const maxFee = Math.max(...currentData.feeSeries.map((d) => d.amount), 25000);
  const maxLead = Math.max(...currentData.leadSeries.map((d) => d.leads), 50);

  const kpiCards = [
    {
      label: 'TOTAL LEADS',
      value: k.totalLeads,
      sub: k.leadsNote,
      subColor: darkPreview ? 'text-indigo-400' : 'text-[#5B5CE6]',
      icon: Users,
      badgeBg: darkPreview ? 'bg-indigo-500/20 text-indigo-300' : 'bg-[#EEF0FF] text-[#5B5CE6]',
    },
    {
      label: 'STUDENTS',
      value: k.students,
      sub: k.studentsNote,
      subColor: darkPreview ? 'text-emerald-400' : 'text-[#10B981]',
      icon: GraduationCap,
      badgeBg: darkPreview ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#ECFDF5] text-[#10B981]',
    },
    {
      label: 'CONVERSION RATE',
      value: k.conversion,
      sub: k.conversionNote,
      subColor: darkPreview ? 'text-indigo-400' : 'text-[#5B5CE6]',
      icon: TrendingUp,
      badgeBg: darkPreview ? 'bg-indigo-500/20 text-indigo-300' : 'bg-[#EEF0FF] text-[#5B5CE6]',
    },
    {
      label: 'PENDING FEES',
      value: k.pendingFees,
      sub: k.pendingNote,
      subColor: darkPreview ? 'text-rose-400' : 'text-[#EF4444]',
      icon: DollarSign,
      badgeBg: darkPreview ? 'bg-rose-500/20 text-rose-300' : 'bg-[#FEF2F2] text-[#EF4444]',
    },
    {
      label: "TODAY'S COLLECTION",
      value: k.todayCollection,
      sub: k.todayCollectionNote,
      subColor: darkPreview ? 'text-emerald-400' : 'text-[#10B981]',
      icon: DollarSign,
      badgeBg: darkPreview ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#ECFDF5] text-[#10B981]',
    },
    {
      label: 'MONTHLY COLLECTION',
      value: k.monthlyCollection,
      sub: k.monthlyCollectionNote,
      subColor: darkPreview ? 'text-indigo-400' : 'text-[#5B5CE6]',
      icon: DollarSign,
      badgeBg: darkPreview ? 'bg-indigo-500/20 text-indigo-300' : 'bg-[#EEF0FF] text-[#5B5CE6]',
    },
    {
      label: "TODAY'S FOLLOWUPS",
      value: k.todayFollowups,
      sub: k.followupsNote,
      subColor: darkPreview ? 'text-amber-400' : 'text-[#F59E0B]',
      icon: CalendarClock,
      badgeBg: darkPreview ? 'bg-amber-500/20 text-amber-300' : 'bg-[#FFFBEB] text-[#F59E0B]',
    },
    {
      label: 'COURSES RUNNING',
      value: k.coursesRunning,
      sub: k.coursesNote,
      subColor: darkPreview ? 'text-slate-400' : 'text-[#64748B]',
      icon: BookOpen,
      badgeBg: darkPreview ? 'bg-slate-700 text-slate-300' : 'bg-[#F1F5F9] text-[#475569]',
    },
  ];

  const surfaceClass = darkPreview ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-[#E8ECF3] text-[#1E293B]';
  const mutedText = darkPreview ? 'text-slate-400' : 'text-[#64748B]';
  const pageBg = darkPreview ? 'bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-[#1E293B]';

  const activeRows = (DEMO_RECORDS[activeTab] || []).filter((row) =>
    Object.values(row).some((val) => String(val).toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const buildPolyline = (key) => {
    const pts = currentData.leadSeries;
    const width = 460;
    const height = 160;
    const padX = 20;
    const padY = 16;
    return pts
      .map((item, idx) => {
        const x = padX + (idx * (width - padX * 2)) / Math.max(pts.length - 1, 1);
        const y = height - padY - ((item[key] / maxLead) * (height - padY * 2));
        return `${x},${y}`;
      })
      .join(' ');
  };

  return (
    <div className={`min-h-screen flex ${pageBg} font-sans transition-colors duration-200`}>
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Left Admin Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 border-r flex flex-col transition-transform duration-200 ${surfaceClass} ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className={`px-5 h-16 border-b flex items-center justify-between ${darkPreview ? 'border-slate-800' : 'border-[#E8ECF3]'}`}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#5B5CE6] to-[#3B82F6] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              IC
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">Institute CRM</p>
              <p className={`text-[10px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Example Admin Demo
              </p>
            </div>
          </div>

          <Link
            to="/portfolio"
            title="Back to Portfolio"
            className={`hidden lg:flex w-7 h-7 rounded-full border items-center justify-center transition-colors ${
              darkPreview
                ? 'border-slate-700 text-slate-300 hover:bg-slate-800'
                : 'border-[#E8ECF3] text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#1E293B]'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#64748B] cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {SIDEBAR_GROUPS.map((group) => (
            <div key={group.title}>
              <p className={`px-3 mb-2 text-[10px] font-bold uppercase tracking-wider ${mutedText}`}>
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setSearchQuery('');
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#5B5CE6] to-[#4F46E5] text-white shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)]'
                          : darkPreview
                          ? 'text-slate-300 hover:bg-slate-800'
                          : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#1E293B]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className={`p-3 border-t space-y-2 ${darkPreview ? 'border-slate-800' : 'border-[#E8ECF3]'}`}>
          <div className={`px-3.5 py-2.5 rounded-xl border ${darkPreview ? 'bg-slate-800/70 border-slate-700' : 'bg-[#F8FAFC] border-[#E8ECF3]'}`}>
            <p className="text-xs font-bold">Super Admin</p>
            <p className={`text-[10px] font-semibold uppercase tracking-wider ${mutedText}`}>
              SUPER ADMIN
            </p>
          </div>

          <Link
            to="/portfolio"
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#EF4444] hover:bg-[#FEF2F2] transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Exit Demo to Portfolio</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Portal Header */}
        <header className={`sticky top-0 z-30 h-16 px-4 sm:px-6 border-b flex items-center justify-between gap-4 ${surfaceClass}`}>
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className={`lg:hidden p-2 rounded-lg border cursor-pointer ${
                darkPreview ? 'border-slate-700 text-slate-300' : 'border-[#E8ECF3] text-[#475569]'
              }`}
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-sm font-bold text-[#5B5CE6] shrink-0">
              <Building2 className="w-4 h-4" />
              <span className="hidden sm:inline">HQ Portal</span>
            </div>

            <div className="flex items-center gap-2 min-w-0">
              <span className={`hidden md:inline text-xs font-medium ${mutedText}`}>Viewing Branch:</span>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                aria-label="Viewing Branch"
                className={`text-xs sm:text-sm font-medium rounded-lg border px-3 py-1.5 outline-none cursor-pointer ${
                  darkPreview
                    ? 'bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#1E293B]'
                }`}
              >
                <option value="all">All Branches</option>
                <option value="main">Coimbatore HQ</option>
                <option value="north">Chennai Center</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/portfolio/institute-crm-erp-admin-panel"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                darkPreview
                  ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'border-[#E8ECF3] bg-[#F8FAFC] text-[#1E293B] hover:bg-[#E6F5FB] hover:text-[#0894CC]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Case Study</span>
            </Link>

            <button
              type="button"
              onClick={() => setDarkPreview((prev) => !prev)}
              aria-label="Toggle theme"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                darkPreview ? 'bg-slate-800 text-amber-300 hover:bg-slate-700' : 'hover:bg-[#F1F5F9] text-[#64748B]'
              }`}
            >
              {darkPreview ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowAlerts((prev) => !prev)}
                aria-label="Notifications"
                className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  darkPreview ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-[#F1F5F9] text-[#64748B]'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#EF4444]" />
              </button>

              {showAlerts && (
                <div
                  className={`absolute right-0 mt-2 w-72 rounded-2xl border p-4 shadow-xl z-40 ${surfaceClass}`}
                >
                  <p className="text-xs font-bold mb-2">Recent Portal Updates</p>
                  <ul className={`space-y-2 text-xs ${mutedText}`}>
                    <li>• 3 new admission inquiries assigned to Coimbatore HQ.</li>
                    <li>• Monthly fee collection crossed {k.monthlyCollection}.</li>
                    <li>• Evening demo session starts at 4:00 PM.</li>
                  </ul>
                </div>
              )}
            </div>

            <div className="w-8 h-8 rounded-full bg-[#4F46E5] text-white text-xs font-bold flex items-center justify-center">
              S
            </div>
          </div>
        </header>

        {/* Main Dashboard / Module Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' ? (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">Welcome back, Super Admin</h1>
                  <p className={`text-sm mt-1 ${mutedText}`}>
                    Monitor conversions, metrics, fee receipts and academic updates ({currentData.label}).
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-xs font-semibold w-fit">
                  Interactive Demo Preview
                </span>
              </div>

              {/* 8 KPI Cards (2 rows x 4 columns matching reference) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                {kpiCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className={`rounded-2xl border p-5 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)] ${surfaceClass}`}
                    >
                      <div className="min-w-0">
                        <p className={`text-[11px] font-bold uppercase tracking-wider ${mutedText}`}>
                          {card.label}
                        </p>
                        <p className="text-2xl font-extrabold mt-1.5 leading-none">{card.value}</p>
                        <p className={`text-[11px] font-medium mt-2 truncate ${card.subColor}`}>
                          {card.sub}
                        </p>
                      </div>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.badgeBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Monthly Lead & Admissions Chart */}
                <div className={`rounded-2xl border p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] ${surfaceClass}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold">Monthly Lead &amp; Admissions</h2>
                    <div className="flex items-center gap-4 text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full border-2 border-[#5B5CE6] bg-white" />
                        Leads
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full border-2 border-[#10B981] bg-white" />
                        Admissions
                      </span>
                    </div>
                  </div>

                  <div className="w-full overflow-hidden">
                    <svg viewBox="0 0 460 185" className="w-full h-52">
                      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                        const y = 16 + t * 128;
                        const labelVal = Math.round(maxLead * (1 - t));
                        return (
                          <g key={t}>
                            <line
                              x1="28"
                              y1={y}
                              x2="445"
                              y2={y}
                              stroke={darkPreview ? '#334155' : '#E2E8F0'}
                              strokeDasharray="3 3"
                            />
                            <text
                              x="4"
                              y={y + 4}
                              fontSize="10"
                              fill={darkPreview ? '#94A3B8' : '#64748B'}
                            >
                              {labelVal}
                            </text>
                          </g>
                        );
                      })}

                      <polyline
                        fill="none"
                        stroke="#5B5CE6"
                        strokeWidth="2.5"
                        points={buildPolyline('leads')}
                      />
                      <polyline
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2.5"
                        points={buildPolyline('admissions')}
                      />

                      {currentData.leadSeries.map((pt, idx) => {
                        const x = 20 + (idx * 420) / Math.max(currentData.leadSeries.length - 1, 1);
                        const yLeads = 144 - (pt.leads / maxLead) * 128;
                        const yAdm = 144 - (pt.admissions / maxLead) * 128;
                        return (
                          <g key={pt.month}>
                            <circle cx={x} cy={yLeads} r="4" fill="#FFFFFF" stroke="#5B5CE6" strokeWidth="2" />
                            <circle cx={x} cy={yAdm} r="4" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
                            <text
                              x={x}
                              y="174"
                              textAnchor="middle"
                              fontSize="10"
                              fill={darkPreview ? '#94A3B8' : '#64748B'}
                            >
                              {pt.month.split(' ')[0]}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* Monthly Fee Collection Chart */}
                <div className={`rounded-2xl border p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] ${surfaceClass}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold">Monthly Fee Collection</h2>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#F59238]" />
                      Amount Collected ($)
                    </span>
                  </div>

                  <div className="h-52 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-[#E2E8F0]">
                    {currentData.feeSeries.map((item) => {
                      const heightPct = Math.max(12, Math.round((item.amount / maxFee) * 100));
                      return (
                        <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                          <span className={`text-[10px] font-semibold ${mutedText}`}>
                            ${(item.amount / 1000).toFixed(1)}k
                          </span>
                          <div
                            className="w-full max-w-[46px] rounded-t-lg bg-[#F59238] hover:bg-[#E07C22] transition-all"
                            style={{ height: `${heightPct}%` }}
                            title={`${item.month}: $${item.amount.toLocaleString()}`}
                          />
                          <span className={`text-[10px] font-medium ${mutedText}`}>
                            {item.month.split(' ')[0]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Inquiries Quick Snapshot */}
              <div className={`rounded-2xl border p-5 sm:p-6 ${surfaceClass}`}>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h2 className="text-base font-bold">Recent Student Inquiries</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('leads')}
                    className="text-xs font-semibold text-[#5B5CE6] hover:underline cursor-pointer"
                  >
                    Open Leads Module →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className={`border-b text-[11px] uppercase tracking-wider ${mutedText} ${darkPreview ? 'border-slate-800' : 'border-[#E8ECF3]'}`}>
                        <th className="py-2.5 pr-4">Applicant</th>
                        <th className="py-2.5 pr-4">Course Interest</th>
                        <th className="py-2.5 pr-4">Source</th>
                        <th className="py-2.5 pr-4">Branch</th>
                        <th className="py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DEMO_RECORDS.leads.map((lead) => (
                        <tr key={lead.name} className={`border-b last:border-b-0 ${darkPreview ? 'border-slate-800' : 'border-[#F1F5F9]'}`}>
                          <td className="py-3 pr-4 font-semibold">{lead.name}</td>
                          <td className={`py-3 pr-4 ${mutedText}`}>{lead.course}</td>
                          <td className={`py-3 pr-4 ${mutedText}`}>{lead.source}</td>
                          <td className={`py-3 pr-4 ${mutedText}`}>{lead.branch}</td>
                          <td className="py-3">
                            <span className="px-2.5 py-1 rounded-full bg-[#EEF0FF] text-[#4F46E5] text-[11px] font-semibold">
                              {lead.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className={`rounded-2xl border p-5 sm:p-6 ${surfaceClass}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-xl font-bold capitalize">
                    {SIDEBAR_GROUPS.flatMap((g) => g.items).find((i) => i.id === activeTab)?.label || activeTab}
                  </h1>
                  <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                    Interactive module preview — {currentData.label}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter records..."
                      className={`pl-9 pr-3 py-1.5 rounded-xl border text-xs sm:text-sm outline-none ${
                        darkPreview
                          ? 'bg-slate-800 border-slate-700 text-slate-100'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#1E293B]'
                      }`}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('dashboard')}
                    className="px-3.5 py-1.5 rounded-xl bg-[#4F46E5] text-white text-xs font-semibold cursor-pointer"
                  >
                    Overview
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={`border-b text-[11px] uppercase tracking-wider ${mutedText} ${darkPreview ? 'border-slate-800' : 'border-[#E8ECF3]'}`}>
                      {activeRows[0] &&
                        Object.keys(activeRows[0]).map((col) => (
                          <th key={col} className="py-3 pr-4">
                            {col}
                          </th>
                        ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeRows.map((row, idx) => (
                      <tr key={idx} className={`border-b last:border-b-0 ${darkPreview ? 'border-slate-800' : 'border-[#F1F5F9]'}`}>
                        {Object.values(row).map((val, cellIdx) => (
                          <td
                            key={cellIdx}
                            className={`py-3.5 pr-4 ${cellIdx === 0 ? 'font-semibold' : mutedText}`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {activeRows.length === 0 && (
                  <p className={`py-8 text-center text-sm ${mutedText}`}>
                    No matching records found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default InstituteAdminDemo;
