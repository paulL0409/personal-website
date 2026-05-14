export default function Footer() {
  return (
    <footer style={{ background: '#0f172a', padding: '32px 0' }}>
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <span style={{ fontWeight: 800, fontSize: 15, color: '#f8fafc', letterSpacing: '-0.01em' }}>Paul Lin</span>
        <span style={{ fontSize: 13, color: '#475569' }}>Built with React & Tailwind CSS</span>
        <span style={{ fontSize: 13, color: '#334155' }}>© {new Date().getFullYear()} Paul Lin</span>
      </div>
    </footer>
  )
}
