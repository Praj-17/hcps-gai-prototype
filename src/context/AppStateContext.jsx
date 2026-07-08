import { createContext, useContext, useMemo, useState, useCallback } from 'react';

const AppStateContext = createContext(null);

const ROLE_HOME = {
  community: '/homepage',
  student: '/tutor',
  parent: '/family/support',
  teacher: '/staff/insights',
  buildingAdmin: '/schedule',
  divisionLeader: '/leader/query',
};

const ROLE_LABELS = {
  community: 'Community Member',
  student: 'Student',
  parent: 'Parent / Guardian',
  teacher: 'Teacher / Staff',
  buildingAdmin: 'Building Administrator',
  divisionLeader: 'Division Leader',
};

export function AppStateProvider({ children }) {
  const [currentRole, setCurrentRole] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [chatHistory, setChatHistory] = useState({});
  const [feedbackFlags, setFeedbackFlags] = useState({});
  const [escalationOpen, setEscalationOpen] = useState(false);
  const [responsibleAIPanelOpen, setResponsibleAIPanelOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [thumbsDownStreak, setThumbsDownStreak] = useState(0);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const setRole = useCallback((role) => {
    setCurrentRole(role);
  }, []);

  const clearRole = useCallback(() => {
    setCurrentRole(null);
  }, []);

  const appendMessage = useCallback((screenId, message) => {
    setChatHistory((prev) => ({
      ...prev,
      [screenId]: [...(prev[screenId] || []), message],
    }));
  }, []);

  const setScreenHistory = useCallback((screenId, messages) => {
    setChatHistory((prev) => ({ ...prev, [screenId]: messages }));
  }, []);

  const setFeedback = useCallback((messageId, value) => {
    setFeedbackFlags((prev) => ({ ...prev, [messageId]: value }));
    if (value === 'down') {
      setThumbsDownStreak((s) => {
        const next = s + 1;
        if (next >= 1) setEscalationOpen(true);
        return next;
      });
    } else if (value === 'up') {
      setThumbsDownStreak(0);
    }
  }, []);

  const value = useMemo(
    () => ({
      currentRole,
      currentLanguage,
      chatHistory,
      feedbackFlags,
      escalationOpen,
      responsibleAIPanelOpen,
      toast,
      thumbsDownStreak,
      ROLE_HOME,
      ROLE_LABELS,
      setRole,
      clearRole,
      setCurrentLanguage,
      appendMessage,
      setScreenHistory,
      setFeedback,
      setEscalationOpen,
      setResponsibleAIPanelOpen,
      showToast,
    }),
    [
      currentRole,
      currentLanguage,
      chatHistory,
      feedbackFlags,
      escalationOpen,
      responsibleAIPanelOpen,
      toast,
      thumbsDownStreak,
      setRole,
      clearRole,
      appendMessage,
      setScreenHistory,
      setFeedback,
      showToast,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
