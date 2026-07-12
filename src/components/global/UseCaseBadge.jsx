import './UseCaseBadge.css';

const USE_CASES = {
  1: 'Use Case 1: GAI Web Chatbot',
  2: 'Use Case 2: GAI Tutor & Academic Planner',
  3: 'Use Case 3: Customized Student Academic Support',
  4: 'Use Case 4: Master Scheduling & Data Analysis',
  5: 'Use Case 5: Division Leader Decision Support',
};

export default function UseCaseBadge({ number, compact = false, label: customLabel }) {
  const label = customLabel ?? (number != null ? USE_CASES[number] : null);
  if (!label) return null;
  return (
    <span className={`use-case-badge ${compact ? 'use-case-badge--compact' : ''}`}>
      {compact && number != null && !customLabel ? `UC${number}` : label}
    </span>
  );
}

export { USE_CASES };
