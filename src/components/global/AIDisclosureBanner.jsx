import { useAppState } from '../../context/AppStateContext';
import { uiString } from '../../utils/i18n';
import './AIDisclosureBanner.css';

export default function AIDisclosureBanner() {
  const { currentLanguage } = useAppState();

  return (
    <div className="ai-disclosure" role="status" aria-live="polite">
      {uiString('aiDisclosure', currentLanguage)}
    </div>
  );
}
