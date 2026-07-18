import { createContext, useContext, useMemo, useState, useCallback, useEffect } from 'react';
import auditLogSeed from '../data/mock/audit_log.json';
import { isRtl } from '../utils/i18n';

const AppStateContext = createContext(null);

const ROLE_HOME = {
  community: '/hub',
  student: '/hub',
  parent: '/hub',
  teacher: '/hub',
  buildingAdmin: '/hub',
  divisionLeader: '/hub',
};

const ROLE_LABELS = {
  community: 'Community Member',
  student: 'Student',
  parent: 'Parent / Guardian',
  teacher: 'Teacher / Staff',
  buildingAdmin: 'Building Administrator',
  divisionLeader: 'Division Leader',
};

const MODEL_OPTIONS = [
  { id: 'gpt-4', label: 'GPT-4', vendor: 'OpenAI' },
  { id: 'gemini', label: 'Gemini', vendor: 'Google' },
  { id: 'copilot', label: 'Copilot-aligned', vendor: 'Microsoft' },
  { id: 'llama', label: 'LLaMA', vendor: 'Meta' },
];

function seedTriageItems() {
  return auditLogSeed
    .filter((r) => r.status === 'Escalated' || r.status === 'Under review')
    .map((r) => ({ ...r, triageId: r.id }));
}

export function AppStateProvider({ children }) {
  const [currentRole, setCurrentRole] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [chatHistory, setChatHistory] = useState({});
  const [conversationState, setConversationState] = useState({});
  const [feedbackFlags, setFeedbackFlags] = useState({});
  const [satisfactionFlags, setSatisfactionFlags] = useState({});
  const [escalationOpen, setEscalationOpen] = useState(false);
  const [responsibleAIPanelOpen, setResponsibleAIPanelOpen] = useState(false);
  const [modelRoutingOpen, setModelRoutingOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const [toast, setToast] = useState(null);
  const [thumbsDownStreak, setThumbsDownStreak] = useState(0);
  const [runtimeAuditEvents, setRuntimeAuditEvents] = useState([]);
  const [triageItems, setTriageItems] = useState(seedTriageItems);

  useEffect(() => {
    document.documentElement.lang = currentLanguage === 'prs' ? 'fa' : currentLanguage;
    document.documentElement.dir = isRtl(currentLanguage) ? 'rtl' : 'ltr';
  }, [currentLanguage]);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const logAuditEvent = useCallback((event) => {
    const row = {
      id: `runtime-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: event.status || 'Logged',
      severity: event.severity || 'low',
      ...event,
    };
    setRuntimeAuditEvents((prev) => [row, ...prev]);
    if (event.status === 'Escalated' || event.eventType === 'Thumbs down') {
      setTriageItems((prev) => [{ ...row, triageId: row.id, status: 'Escalated' }, ...prev]);
    }
    return row;
  }, []);

  const updateTriageStatus = useCallback((triageId, status) => {
    setTriageItems((prev) =>
      prev.map((item) => (item.triageId === triageId ? { ...item, status } : item))
    );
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

  const setScreenConversationState = useCallback((screenId, state) => {
    setConversationState((prev) => ({ ...prev, [screenId]: state }));
  }, []);

  const setSatisfaction = useCallback((messageId, value, meta = {}) => {
    setSatisfactionFlags((prev) => ({ ...prev, [messageId]: value }));
    logAuditEvent({
      role: meta.role || 'Unknown',
      eventType: 'Satisfaction prompt',
      severity: 'info',
      status: 'Logged',
      detail: `Emoji satisfaction: ${value}`,
    });
  }, [logAuditEvent]);

  const setFeedback = useCallback((messageId, value, meta = {}) => {
    setFeedbackFlags((prev) => ({ ...prev, [messageId]: value }));
    if (value === 'down') {
      logAuditEvent({
        role: meta.role || 'Unknown',
        eventType: 'Thumbs down',
        severity: 'medium',
        status: 'Escalated',
        detail: meta.detail || 'User flagged AI response',
      });
      setThumbsDownStreak((s) => {
        const next = s + 1;
        if (next >= 1) setEscalationOpen(true);
        return next;
      });
    } else if (value === 'up') {
      setThumbsDownStreak(0);
    }
  }, [logAuditEvent]);

  const allAuditRows = useMemo(
    () => [...runtimeAuditEvents, ...auditLogSeed],
    [runtimeAuditEvents]
  );

  const value = useMemo(
    () => ({
      currentRole,
      currentLanguage,
      chatHistory,
      conversationState,
      feedbackFlags,
      satisfactionFlags,
      escalationOpen,
      responsibleAIPanelOpen,
      modelRoutingOpen,
      selectedModel,
      MODEL_OPTIONS,
      toast,
      thumbsDownStreak,
      runtimeAuditEvents,
      allAuditRows,
      triageItems,
      ROLE_HOME,
      ROLE_LABELS,
      setRole,
      clearRole,
      setCurrentLanguage,
      appendMessage,
      setScreenHistory,
      setScreenConversationState,
      setFeedback,
      setSatisfaction,
      setEscalationOpen,
      setResponsibleAIPanelOpen,
      setModelRoutingOpen,
      setSelectedModel,
      showToast,
      logAuditEvent,
      updateTriageStatus,
    }),
    [
      currentRole,
      currentLanguage,
      chatHistory,
      conversationState,
      feedbackFlags,
      satisfactionFlags,
      escalationOpen,
      responsibleAIPanelOpen,
      modelRoutingOpen,
      selectedModel,
      toast,
      thumbsDownStreak,
      runtimeAuditEvents,
      allAuditRows,
      triageItems,
      setRole,
      clearRole,
      appendMessage,
      setScreenHistory,
      setScreenConversationState,
      setFeedback,
      setSatisfaction,
      showToast,
      logAuditEvent,
      updateTriageStatus,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
