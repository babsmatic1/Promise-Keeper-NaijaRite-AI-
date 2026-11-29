import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {registerPromiseKeeperServiceWorker} from './utils/pushNotifications';

if (typeof window !== 'undefined') {
  const isBrowserExtensionError = (source?: string, detail?: string): boolean => {
    const src = source ?? '';
    const msg = detail ?? '';
    return (
      src.startsWith('chrome-extension://') ||
      src.startsWith('moz-extension://') ||
      src.startsWith('safari-extension://') ||
      msg.includes('Failed to connect to MetaMask') ||
      msg.includes('nkbihfbeogaeaoehlefnkodbefgpgknn')
    );
  };

  window.addEventListener(
    'error',
    (event) => {
      const stack = event.error instanceof Error ? event.error.stack : undefined;
      if (isBrowserExtensionError(event.filename, `${event.message ?? ''} ${stack ?? ''}`)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );

  window.addEventListener(
    'unhandledrejection',
    (event) => {
      const reason = event.reason;
      const detail =
        reason instanceof Error
          ? `${reason.message} ${reason.stack ?? ''}`
          : typeof reason === 'string'
            ? reason
            : JSON.stringify(reason ?? '');
      if (isBrowserExtensionError(undefined, detail)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    true
  );
}

void registerPromiseKeeperServiceWorker();

createRoot(document.getElementById('root')!).render(<App />);
