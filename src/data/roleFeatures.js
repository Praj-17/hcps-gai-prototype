import {
  MessageCircle,
  GraduationCap,
  Map,
  Users,
  School,
  Calendar,
  BarChart3,
  Shield,
  Landmark,
} from 'lucide-react';

/** Features available per role. Single-feature roles auto-redirect from the hub. */
export const ROLE_FEATURES = {
  community: [
    {
      id: 'chatbot',
      title: 'Ask HCPS',
      titleKey: 'featureAskHcps',
      description: 'Public website chatbot for policies, calendars, and general questions.',
      path: '/homepage',
      icon: MessageCircle,
      useCase: 1,
    },
  ],
  student: [
    {
      id: 'tutor',
      title: 'GAI Tutor',
      titleKey: 'featureTutor',
      description: 'Socratic homework help — guided step by step, not answer dumps.',
      path: '/tutor',
      icon: GraduationCap,
      useCase: 2,
    },
    {
      id: 'planner',
      title: 'Academic & Career Planner',
      titleKey: 'featurePlanner',
      description: 'Explore strengths, post-high-school paths, and personalized course plans.',
      path: '/planner',
      icon: Map,
      useCase: 2,
    },
  ],
  parent: [
    {
      id: 'family',
      title: 'Family Support',
      titleKey: 'featureFamily',
      description: 'Guided intake for academic, attendance, and wellness resources.',
      path: '/family/support',
      icon: Users,
      useCase: 3,
    },
    {
      id: 'chatbot',
      title: 'Ask HCPS',
      titleKey: 'featureAskHcps',
      description: 'Chat with the division assistant about policies and how to get help.',
      path: '/homepage',
      icon: MessageCircle,
      useCase: 1,
    },
  ],
  teacher: [
    {
      id: 'insights',
      title: 'Student Insights',
      titleKey: 'featureInsights',
      description: 'Search the student roster and generate suggested intervention plans.',
      path: '/staff/insights',
      icon: School,
      useCase: 3,
    },
  ],
  buildingAdmin: [
    {
      id: 'schedule',
      title: 'Master Schedule Builder',
      titleKey: 'featureSchedule',
      description: 'Auto-generate draft schedules and resolve conflicts.',
      path: '/schedule',
      icon: Calendar,
      useCase: 4,
    },
    {
      id: 'analysis',
      title: 'Data Analysis',
      titleKey: 'featureAnalysis',
      description: 'Enrollment KPIs and trend charts for your building.',
      path: '/schedule/analysis',
      icon: BarChart3,
      useCase: 4,
    },
    {
      id: 'analytics',
      title: 'Analytics & Audit',
      titleKey: 'featureAnalytics',
      description: 'Usage logs, filters, and export for responsible AI oversight.',
      path: '/analytics',
      icon: Shield,
      useCase: 4,
    },
  ],
  divisionLeader: [
    {
      id: 'query',
      title: 'Division Decision Support',
      titleKey: 'featureLeader',
      description: 'Ask questions about division data and root-cause analysis.',
      path: '/leader/query',
      icon: Landmark,
      useCase: 5,
    },
    {
      id: 'analytics',
      title: 'Analytics & Audit',
      titleKey: 'featureAnalytics',
      description: 'Usage logs, filters, and export for responsible AI oversight.',
      path: '/analytics',
      icon: Shield,
      useCase: 4,
    },
  ],
};

export function getFeaturesForRole(roleId) {
  return ROLE_FEATURES[roleId] || [];
}
