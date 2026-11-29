import { PromiseDeadlineAlertPayload } from '../service-worker';

export interface PromisePushMeta {
  promiseId: string;
  officialName: string;
  summary: string;
  deadline: string;
  state: string;
}

export interface PushSubscriptionResult {
  mode: 'web-push' | 'service-worker' | 'in-app';
  endpoint?: string;
}

const ENDPOINT_STORAGE_KEY = 'pk-push-endpoint';

let registrationPromise: Promise<ServiceWorkerRegistration | null> | null = null;

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function getStoredEndpoint(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(ENDPOINT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveStoredEndpoint(endpoint: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (endpoint) {
      window.localStorage.setItem(ENDPOINT_STORAGE_KEY, endpoint);
    } else {
      window.localStorage.removeItem(ENDPOINT_STORAGE_KEY);
    }
  } catch {
    // Ignore storage restriction errors
  }
}

export async function registerPromiseKeeperServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  if (!registrationPromise) {
    registrationPromise = navigator.serviceWorker
      .register('/service-worker.js', { scope: '/' })
      .then((reg) => {
        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        }
        return reg;
      })
      .catch(() => null);
  }
  return registrationPromise;
}

async function getReadyRegistration(timeoutMs = 2500): Promise<ServiceWorkerRegistration | null> {
  const registered = await registerPromiseKeeperServiceWorker();
  if (!registered || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    const ready = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<null>((resolve) => window.setTimeout(() => resolve(null), timeoutMs))
    ]);
    return ready ?? registered;
  } catch {
    return registered;
  }
}

export async function showServiceWorkerDeadlineNotification(
  payload: PromiseDeadlineAlertPayload
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }

  const registration = await getReadyRegistration();
  if (registration) {
    try {
      await registration.showNotification(payload.title || 'PoliVaults Deadline Alert', {
        body: payload.body || 'Check verified promise progress.',
        icon: '/src/assets/images/promise_keeper_logo_1795961830340.jpg',
        badge: '/favicon.svg',
        tag: payload.tag || (payload.promiseId ? `pk-deadline-${payload.promiseId}` : 'pk-deadline'),
        data: {
          url:
            payload.url ||
            `/?view=ledger${payload.promiseId ? `&promise=${encodeURIComponent(payload.promiseId)}` : ''}${payload.state ? `&state=${encodeURIComponent(payload.state)}` : ''}`,
          promiseId: payload.promiseId,
          state: payload.state,
          deadline: payload.deadline
        }
      });
      return true;
    } catch {
      if (registration.active) {
        registration.active.postMessage({ type: 'SHOW_DEADLINE_NOTIFICATION', payload });
        return true;
      }
    }
  }

  try {
    new Notification(payload.title || 'PoliVaults Deadline Alert', {
      body: payload.body,
      icon: '/src/assets/images/promise_keeper_logo_1795961830340.jpg',
      tag: payload.tag || (payload.promiseId ? `pk-deadline-${payload.promiseId}` : 'pk-deadline')
    });
    return true;
  } catch {
    return false;
  }
}

export async function subscribePromisePush(
  promiseMeta?: PromisePushMeta
): Promise<PushSubscriptionResult> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return { mode: 'in-app' };
  }

  let permission: NotificationPermission = Notification.permission;
  if (permission === 'default') {
    try {
      permission = await Notification.requestPermission();
    } catch {
      permission = 'denied';
    }
  }

  if (permission !== 'granted') {
    return { mode: 'in-app' };
  }

  const registration = await getReadyRegistration();
  if (!registration || !('pushManager' in registration)) {
    return { mode: 'service-worker' };
  }

  try {
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      const vapidRes = await fetch('/api/push/vapid-public-key');
      if (!vapidRes.ok) {
        return { mode: 'service-worker' };
      }
      const { publicKey } = (await vapidRes.json()) as { publicKey?: string };
      if (!publicKey) {
        return { mode: 'service-worker' };
      }
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)
      });
    }

    const jsonSub = subscription.toJSON();
    saveStoredEndpoint(subscription.endpoint);

    await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subscription: jsonSub,
        promise: promiseMeta
      })
    });

    return {
      mode: 'web-push',
      endpoint: subscription.endpoint
    };
  } catch {
    return { mode: 'service-worker' };
  }
}

export async function sendPromisePushAlert(params: {
  endpoint?: string;
  promiseId?: string;
  title: string;
  body: string;
  state?: string;
  deadline?: string;
  delayMs?: number;
}): Promise<{ ok: boolean; scheduledDelayMs: number; deliveredCount: number }> {
  const endpoint = params.endpoint ?? getStoredEndpoint() ?? undefined;
  try {
    const res = await fetch('/api/push/send-deadline-alert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        endpoint,
        promiseId: params.promiseId,
        title: params.title,
        body: params.body,
        state: params.state,
        deadline: params.deadline,
        delayMs: params.delayMs ?? 0
      })
    });
    if (!res.ok) {
      return { ok: false, scheduledDelayMs: 0, deliveredCount: 0 };
    }
    return (await res.json()) as {
      ok: boolean;
      scheduledDelayMs: number;
      deliveredCount: number;
    };
  } catch {
    return { ok: false, scheduledDelayMs: 0, deliveredCount: 0 };
  }
}

export async function unsubscribePromisePush(promiseId?: string): Promise<void> {
  const registration = await getReadyRegistration(1200);
  let endpoint = getStoredEndpoint();
  try {
    const sub = await registration?.pushManager?.getSubscription();
    if (sub) {
      endpoint = sub.endpoint;
      if (!promiseId) {
        await sub.unsubscribe();
      }
    }
  } catch {
    // Ignore client unsubscribe failure
  }

  if (!endpoint) return;
  try {
    await fetch('/api/push/unsubscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint, promiseId })
    });
  } catch {
    // Ignore network errors
  }
}
