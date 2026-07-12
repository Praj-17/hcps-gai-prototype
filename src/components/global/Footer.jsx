import PlaceholderSeal from './PlaceholderSeal';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div>
            <h3>Families</h3>
            <a href="#families">Register / Enroll</a>
            <a href="#families">Transportation</a>
            <a href="#families">Family Engagement</a>
          </div>
          <div>
            <h3>Students</h3>
            <a href="#students">Academics</a>
            <a href="#students">Athletics</a>
            <a href="#students">CTE Pathways</a>
          </div>
          <div>
            <h3>Employees</h3>
            <a href="#employees">Staff Portal</a>
            <a href="#employees">Careers</a>
            <a href="#employees">Professional Learning</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="#contact">Central Office</a>
            <a href="#contact">School Directory</a>
            <a href="#contact">Helpdesk</a>
          </div>
        </div>
        <div className="footer-brand">
          <PlaceholderSeal size={48} />
          <div>
            <strong>Henrico County Public Schools</strong>
            <p>© 2026 Henrico County Public Schools — Generative AI Solution</p>
            <p className="footer-disclaimer">
              Prototype for evaluation purposes only — not an official HCPS system.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
