import { GraduationCap } from 'lucide-react';
import './SocraticBanner.css';

export default function SocraticBanner() {
  return (
    <div className="socratic-banner" role="note">
      <GraduationCap size={16} aria-hidden="true" />
      <span>
        <strong>Socratic mode</strong> — I guide you through the thought process; I do not give the final answer.
      </span>
    </div>
  );
}
