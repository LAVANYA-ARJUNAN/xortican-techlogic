const TECH_BADGE_MAP = {
  HTML5: { code: 'H5', bg: '#FFF1EB', text: '#E34F26' },
  CSS3: { code: 'C3', bg: '#EBF5FF', text: '#1572B6' },
  JavaScript: { code: 'JS', bg: '#FEF9C3', text: '#B45309' },
  'React.js': { code: 'Re', bg: '#ECFEFF', text: '#0891B2' },
  'Next.js': { code: 'Nx', bg: '#F1F5F9', text: '#0F172A' },
  TypeScript: { code: 'TS', bg: '#EFF6FF', text: '#2563EB' },
  'Tailwind CSS': { code: 'TW', bg: '#ECFEFF', text: '#0284C7' },
  'Vue.js': { code: 'Vu', bg: '#ECFDF5', text: '#059669' },
  Angular: { code: 'Ng', bg: '#FEF2F2', text: '#DC2626' },
  'Node.js': { code: 'Nd', bg: '#ECFDF5', text: '#16A34A' },
  'Express.js': { code: 'Ex', bg: '#F1F5F9', text: '#334155' },
  Python: { code: 'Py', bg: '#EFF6FF', text: '#2563EB' },
  Django: { code: 'Dj', bg: '#ECFDF5', text: '#047857' },
  FastAPI: { code: 'FA', bg: '#ECFEFF', text: '#0D9488' },
  Laravel: { code: 'Lv', bg: '#FEF2F2', text: '#E11D48' },
  PHP: { code: 'PHP', bg: '#EEF2FF', text: '#4F46E5' },
  '.NET': { code: '.N', bg: '#F5F3FF', text: '#6D28D9' },
  'Spring Boot': { code: 'SB', bg: '#ECFDF5', text: '#15803D' },
  PostgreSQL: { code: 'PG', bg: '#EFF6FF', text: '#1D4ED8' },
  MongoDB: { code: 'MG', bg: '#ECFDF5', text: '#15803D' },
  MySQL: { code: 'My', bg: '#ECFEFF', text: '#0369A1' },
  Redis: { code: 'Rd', bg: '#FEF2F2', text: '#DC2626' },
  Firebase: { code: 'Fb', bg: '#FFFBEB', text: '#D97706' },
  'Microsoft SQL Server': { code: 'SQL', bg: '#FEF2F2', text: '#B91C1C' },
  SQLite: { code: 'SL', bg: '#EFF6FF', text: '#0284C7' },
  Figma: { code: 'Fg', bg: '#FDF2F8', text: '#DB2777' },
  'Adobe XD': { code: 'Xd', bg: '#FDF2F8', text: '#9D174D' },
  Framer: { code: 'Fr', bg: '#EFF6FF', text: '#2563EB' },
  Storybook: { code: 'Sb', bg: '#FDF2F8', text: '#E11D48' },
  Git: { code: 'Gt', bg: '#FFF1EB', text: '#EA580C' },
  GitHub: { code: 'GH', bg: '#F1F5F9', text: '#0F172A' },
  'VS Code': { code: 'VS', bg: '#EFF6FF', text: '#0284C7' },
  Vite: { code: 'Vt', bg: '#F5F3FF', text: '#7C3AED' },
  Postman: { code: 'PM', bg: '#FFF7ED', text: '#EA580C' },
  'GitHub Actions': { code: 'GA', bg: '#EFF6FF', text: '#2563EB' },
  Vercel: { code: '▲', bg: '#F1F5F9', text: '#0F172A' },
  Netlify: { code: 'Nl', bg: '#ECFEFF', text: '#0D9488' },
  AWS: { code: 'AWS', bg: '#FFF7ED', text: '#C2410C' },
  Cloudflare: { code: 'CF', bg: '#FFF7ED', text: '#EA580C' },
  Docker: { code: 'Dk', bg: '#EFF6FF', text: '#0284C7' },
  'Microsoft Azure': { code: 'Az', bg: '#EFF6FF', text: '#2563EB' },
  'Google Cloud Platform': { code: 'GCP', bg: '#EFF6FF', text: '#1D4ED8' },
};

const TechLogo = ({ name }) => {
  const badge = TECH_BADGE_MAP[name] || {
    code: name.slice(0, 2).toUpperCase(),
    bg: '#2D1B4E',
    text: '#A855F7',
  };

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: badge.bg, color: badge.text }}
      className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[9px] font-extrabold tracking-tighter shrink-0"
    >
      {badge.code}
    </span>
  );
};

export default TechLogo;
