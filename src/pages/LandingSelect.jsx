import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  Building2,
  UserRound,
  School,
  Landmark,
  Chrome,
  AppWindow,
} from 'lucide-react';
import PlaceholderSeal from '../components/global/PlaceholderSeal';
import { useAppState } from '../context/AppStateContext';
import './LandingSelect.css';

const ROLES = [
  { id: 'community', label: 'Community Member', desc: 'Public website chatbot', icon: UserRound },
  { id: 'student', label: 'Student', desc: 'Tutor & academic planner', icon: GraduationCap },
  { id: 'teacher', label: 'Teacher / Staff', desc: 'Student insights & interventions', icon: School },
  { id: 'buildingAdmin', label: 'Building Administrator', desc: 'Master schedule & analytics', icon: Building2 },
  { id: 'divisionLeader', label: 'Division Leader', desc: 'Root-cause decision support', icon: Landmark },
  { id: 'parent', label: 'Parent / Guardian', desc: 'Family support resources', icon: Users },
];

export default function LandingSelect() {
  const { setRole } = useAppState();
  const navigate = useNavigate();

  const pick = (roleId) => {
    setRole(roleId);
    navigate('/hub');
  };

  const ssoPick = (roleId) => {
    setRole(roleId);
    navigate('/hub');
  };

  return (
    <div className="landing">
      <div className="landing-card">
        <div className="landing-brand">
          <PlaceholderSeal size={56} />
          <div>
            <h1>HCPS Generative AI</h1>
            <p>Sign in with your HCPS account to explore the solution</p>
          </div>
        </div>

        <div className="sso-row">
          <button type="button" className="sso-btn" onClick={() => ssoPick('community')}>
            <AppWindow size={18} /> Sign in with Microsoft / EntraID
          </button>
          <button type="button" className="sso-btn" onClick={() => ssoPick('parent')}>
            <Chrome size={18} /> Sign in with Google Workspace
          </button>
          <button type="button" className="sso-btn" onClick={() => ssoPick('student')}>
            <School size={18} /> Sign in with Clever
          </button>
        </div>
        <p className="landing-hint">Or choose a role below to explore the solution.</p>

        <div className="role-grid">
          {ROLES.map((r) => {
            const Icon = r.icon;
            return (
              <button key={r.id} type="button" className="role-tile" onClick={() => pick(r.id)}>
                <Icon size={22} aria-hidden="true" />
                <strong>{r.label}</strong>
                <span>{r.desc}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
