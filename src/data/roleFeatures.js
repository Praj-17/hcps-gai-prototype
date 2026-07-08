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
      description: 'Public website chatbot for policies, calendars, and general questions.',
      path: '/homepage',
      icon: MessageCircle,
    },
  ],
  student: [
    {
      id: 'tutor',
      title: 'GAI Tutor',
      description: 'Socratic homework help — guided step by step, not answer dumps.',
      path: '/tutor',
      icon: GraduationCap,
    },
    {
      id: 'planner',
      title: 'Academic & Career Planner',
      description: 'Explore strengths, post-high-school paths, and personalized course plans.',
      path: '/planner',
      icon: Map,
    },
  ],
  parent: [
    {
      id: 'family',
      title: 'Family Support',
      description: 'Guided intake for academic, attendance, and wellness resources.',
      path: '/family/support',
      icon: Users,
    },
    {
      id: 'chatbot',
      title: 'Ask HCPS',
      description: 'Chat with the division assistant about policies and how to get help.',
      path: '/homepage',
      icon: MessageCircle,
    },
  ],
  teacher: [
    {
      id: 'insights',
      title: 'Student Insights',
      description: 'Search the demo roster and generate suggested intervention plans.',
      path: '/staff/insights',
      icon: School,
    },
  ],
  buildingAdmin: [
    {
      id: 'schedule',
      title: 'Master Schedule Builder',
      description: 'Auto-generate draft schedules and resolve conflicts.',
      path: '/schedule',
      icon: Calendar,
    },
    {
      id: 'analysis',
      title: 'Data Analysis',
      description: 'Enrollment KPIs and trend charts for your building.',
      path: '/schedule/analysis',
      icon: BarChart3,
    },
    {
      id: 'analytics',
      title: 'Analytics & Audit',
      description: 'Usage logs, filters, and export for responsible AI oversight.',
      path: '/analytics',
      icon: Shield,
    },
  ],
  divisionLeader: [
    {
      id: 'query',
      title: 'Division Decision Support',
      description: 'Ask questions about division data and root-cause analysis.',
      path: '/leader/query',
      icon: Landmark,
    },
    {
      id: 'analytics',
      title: 'Analytics & Audit',
      description: 'Usage logs, filters, and export for responsible AI oversight.',
      path: '/analytics',
      icon: Shield,
    },
  ],
};

export function getFeaturesForRole(roleId) {
  return ROLE_FEATURES[roleId] || [];
}
