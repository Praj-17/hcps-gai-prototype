import { useEffect } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import UseCaseBadge from '../components/global/UseCaseBadge';
import { useAppState } from '../context/AppStateContext';
import { getFeaturesForRole } from '../data/roleFeatures';
import { uiString } from '../utils/i18n';
import './FeatureHub.css';

export default function FeatureHub() {
  const { currentRole, ROLE_LABELS, currentLanguage } = useAppState();
  const navigate = useNavigate();
  const features = getFeaturesForRole(currentRole);

  useEffect(() => {
    if (!currentRole) return;
    if (features.length === 1) {
      navigate(features[0].path, { replace: true });
    }
  }, [currentRole, features, navigate]);

  if (!currentRole) {
    return <Navigate to="/" replace />;
  }

  if (features.length === 0) {
    return (
      <div className="feature-hub">
        <h1 className="page-title">No features available</h1>
        <p className="page-subtitle">Switch role to explore another persona.</p>
        <Link to="/" className="btn btn-primary">Switch Role</Link>
      </div>
    );
  }

  if (features.length === 1) {
    return null;
  }

  return (
    <div className="feature-hub">
      <h1 className="page-title">{ROLE_LABELS[currentRole]}</h1>
      <p className="page-subtitle">Choose a feature to get started.</p>

      <div className="feature-grid">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.id} to={feature.path} className="feature-card card">
              {feature.useCase && <UseCaseBadge number={feature.useCase} compact />}
              <div className="feature-card-icon" aria-hidden="true">
                <Icon size={28} />
              </div>
              <h2>{feature.titleKey ? uiString(feature.titleKey, currentLanguage) : feature.title}</h2>
              <p>{feature.description}</p>
              <span className="feature-card-cta">Open →</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
