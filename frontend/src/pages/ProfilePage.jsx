import { ArrowLeft, Box } from 'lucide-react';

const TEAM_MEMBERS = [
  {
    initials: 'HA',
    name: 'Hasel Admaja',
    nim: '103012400142',
    role: 'Front End Developer'
  },
  {
    initials: 'MZ',
    name: 'Mochamad Zeidane Dhava Dwiputra',
    nim: '103012400038',
    role: 'Back End Developer'
  },
  {
    initials: 'AK',
    name: 'Alnajwan Ksatria Davianto',
    nim: '103012430060',
    role: 'Back End Developer'
  },
  {
    initials: 'AA',
    name: 'Arsha Athallah Putra Satya',
    nim: '103012400142',
    role: 'UI/UX Designer'
  }
];

export default function ProfilePage({ onBack }) {
  return (
    <div className="profile-page">
      <header className="profile-topbar">
        <div className="profile-brand">
          <div className="auth-brand-icon">
            <Box size={19} />
          </div>
          <span>LabLoan</span>
        </div>

        <button type="button" className="btn btn-outline btn-sm" onClick={onBack}>
          <ArrowLeft size={14} /> Kembali ke Aplikasi
        </button>
      </header>

      <main className="profile-container">
        <div className="profile-header">
          <h1>Profil Anggota Kelompok</h1>
          <p>Tugas 12 PaaS — Komputasi Awan dan Terdistribusi (CAK3EAB3), Universitas Telkom</p>
        </div>

        <div className="profile-grid">
          {TEAM_MEMBERS.map((member) => (
            <article className="profile-card" key={`${member.initials}-${member.name}`}>
              <div className="profile-avatar">{member.initials}</div>
              <h2 className="profile-name">{member.name}</h2>
              <div className="profile-nim">{member.nim}</div>
              <span className="profile-role-badge">{member.role}</span>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
