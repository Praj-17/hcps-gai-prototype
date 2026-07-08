import plans from '../data/scripts/uc2_planner_plans.json';
import routes from '../data/scripts/uc2_planner_routes.json';

const PATH_SCORE = 8;
const CAREER_SCORE = 12;
const STRENGTH_SCORE = 3;

function scoreRoute(route, { strengths, path, careers }) {
  let score = 0;

  if (route.paths?.length) {
    if (!route.paths.includes(path)) return null;
    score += PATH_SCORE;
  }

  const careerHits = (route.careers || []).filter((c) => careers.includes(c));
  if (route.careers?.length) {
    if (careerHits.length === 0) return null;
    score += careerHits.length * CAREER_SCORE;
  } else if (route.paths?.includes(path) && careers.length === 0) {
    score += PATH_SCORE;
  }

  const strengthHits = (route.strengths || []).filter((s) => strengths.includes(s));
  score += strengthHits.length * STRENGTH_SCORE;

  return score;
}

/**
 * Return ranked plan matches for the student's selections.
 * When multiple careers are selected, each career can surface its own best plan.
 */
export function matchPlans({ strengths, path, careers }) {
  const ranked = new Map();

  for (const route of routes.routes) {
    const score = scoreRoute(route, { strengths, path, careers });
    if (score == null || score <= 0) continue;

    const plan = plans[route.planId];
    if (!plan) continue;

    const existing = ranked.get(route.planId);
    if (!existing || score > existing.score) {
      ranked.set(route.planId, { plan, score });
    }
  }

  let results = [...ranked.values()].sort((a, b) => b.score - a.score);

  if (results.length === 0) {
    results = [{ plan: plans.exploration, score: 0 }];
  }

  return results.map((r) => r.plan);
}

export function getPlanById(planId) {
  return plans[planId] || plans.exploration;
}
