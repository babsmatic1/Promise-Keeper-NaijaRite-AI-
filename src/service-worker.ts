// PoliVaults Service Worker
// Handles Web Push API subscriptions and displays browser notifications for
// promise deadline alerts even when the PoliVaults web app tab is closed.

interface PKNotificationAction {
  action: string;
  title: string;
  icon?: string;
}

interface PKNotificationData {
  url?: string;
  promiseId?: string;
  state?: string;
  deadline?: string;
}

interface PKNotificationOptions {
  body?: string;
  icon?: string;
  badge?: string;
  tag?: string;
  renotify?: boolean;
  requireInteraction?: boolean;
  data?: PKNotificationData;
  actions?: PKNotificationAction[];
}

interface PKNotification {
  data?: PKNotificationData;
  close: () => void;
}

interface PKExtendableEvent extends Event {
  waitUntil: (promise: Promise<unknown>) => void;
}

interface PKPushMessageData {
  text: () => string;
  json: <T = unknown>() => T;
}

interface PKPushEvent extends PKExtendableEvent {
  data: PKPushMessageData | null;
}

interface PKNotificationEvent extends PKExtendableEvent {
  action: string;
  notification: PKNotification;
}

interface PKPushSubscriptionOptions {
  userVisibleOnly?: boolean;
  applicationServerKey?: BufferSource | string | null;
}

interface PKPushSubscription {
  endpoint: string;
  options?: PKPushSubscriptionOptions;
  toJSON: () => Record<string, unknown>;
}

interface PKPushSubscriptionChangeEvent extends PKExtendableEvent {
  oldSubscription?: PKPushSubscription | null;
  newSubscription?: PKPushSubscription | null;
}

interface PKWindowClient {
  url: string;
  focused?: boolean;
  focus: () => Promise<PKWindowClient>;
  navigate?: (url: string) => Promise<PKWindowClient | null>;
}

interface PKClients {
  claim: () => Promise<void>;
  matchAll: (options?: {
    type?: 'window' | 'worker' | 'sharedworker' | 'all';
    includeUncontrolled?: boolean;
  }) => Promise<PKWindowClient[]>;
  openWindow: (url: string) => Promise<PKWindowClient | null>;
}

interface PKPushManager {
  getSubscription: () => Promise<PKPushSubscription | null>;
  subscribe: (options?: PKPushSubscriptionOptions) => Promise<PKPushSubscription>;
}

interface PKServiceWorkerRegistration {
  scope: string;
  pushManager: PKPushManager;
  showNotification: (title: string, options?: PKNotificationOptions) => Promise<void>;
}

interface PKExtendableMessageEvent extends PKExtendableEvent {
  data: {
    type?: string;
    payload?: PromiseDeadlineAlertPayload;
  } | null;
}

interface PKServiceWorkerGlobalScope {
  location: Location;
  clients: PKClients;
  registration: PKServiceWorkerRegistration;
  skipWaiting: () => Promise<void>;
  addEventListener: {
    (type: 'install', listener: (event: PKExtendableEvent) => void): void;
    (type: 'activate', listener: (event: PKExtendableEvent) => void): void;
    (type: 'push', listener: (event: PKPushEvent) => void): void;
    (type: 'notificationclick', listener: (event: PKNotificationEvent) => void): void;
    (type: 'pushsubscriptionchange', listener: (event: PKPushSubscriptionChangeEvent) => void): void;
    (type: 'message', listener: (event: PKExtendableMessageEvent) => void): void;
  };
}

export interface PromiseDeadlineAlertPayload {
  title?: string;
  body?: string;
  promiseId?: string;
  state?: string;
  deadline?: string;
  url?: string;
  tag?: string;
}

const sw = globalThis as unknown as PKServiceWorkerGlobalScope;

const DEFAULT_ICON = '/src/assets/images/promise_keeper_logo_1795961830340.jpg';
const DEFAULT_BADGE = '/favicon.svg';

function buildTargetUrl(payload: PKNotificationData | undefined): string {
  if (payload?.url && typeof payload.url === 'string') {
    return new URL(payload.url, sw.location.origin).href;
  }
  const url = new URL('/', sw.location.origin);
  url.searchParams.set('view', 'ledger');
  if (payload?.promiseId) {
    url.searchParams.set('promise', payload.promiseId);
  }
  if (payload?.state) {
    url.searchParams.set('state', payload.state);
  }
  return url.href;
}

function parsePushPayload(event: PKPushEvent): PromiseDeadlineAlertPayload {
  if (!event.data) {
    return {
      title: 'PoliVaults Deadline Alert',
      body: 'A tracked civic commitment has an upcoming deadline update.'
    };
  }
  try {
    const parsed = event.data.json<PromiseDeadlineAlertPayload>();
    if (parsed && typeof parsed === 'object') {
      return parsed;
    }
  } catch {
    // Fall back to plain text push payloads
  }
  const text = event.data.text().trim();
  return {
    title: 'PoliVaults Deadline Alert',
    body: text || 'A tracked civic commitment has an upcoming deadline update.'
  };
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

function displayDeadlineNotification(payload: PromiseDeadlineAlertPayload): Promise<void> {
  const title = payload.title?.trim() || 'PoliVaults Deadline Alert';
  const deadlineSuffix = payload.deadline ? ` (Deadline: ${payload.deadline})` : '';
  const body =
    payload.body?.trim() ||
    `Verify progress and field evidence for this tracked commitment${deadlineSuffix}.`;
  const tag = payload.tag || (payload.promiseId ? `pk-deadline-${payload.promiseId}` : 'pk-deadline-alert');
  const targetUrl = buildTargetUrl({
    url: payload.url,
    promiseId: payload.promiseId,
    state: payload.state,
    deadline: payload.deadline
  });

  return sw.registration.showNotification(title, {
    body,
    icon: DEFAULT_ICON,
    badge: DEFAULT_BADGE,
    tag,
    renotify: true,
    data: {
      url: targetUrl,
      promiseId: payload.promiseId,
      state: payload.state,
      deadline: payload.deadline
    },
    actions: [
      { action: 'view', title: 'View Promise' },
      { action: 'dismiss', title: 'Dismiss' }
    ]
  });
}

sw.addEventListener('install', (event) => {
  event.waitUntil(sw.skipWaiting());
});

sw.addEventListener('activate', (event) => {
  event.waitUntil(sw.clients.claim());
});

sw.addEventListener('push', (event) => {
  const payload = parsePushPayload(event);
  event.waitUntil(displayDeadlineNotification(payload));
});

sw.addEventListener('notificationclick', (event) => {
  event.notification.close();
  if (event.action === 'dismiss') {
    return;
  }

  const targetUrl = buildTargetUrl(event.notification.data);

  event.waitUntil(
    sw.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then(async (clientList) => {
        for (const client of clientList) {
          if (client.url.startsWith(sw.location.origin)) {
            if (typeof client.navigate === 'function') {
              await client.navigate(targetUrl).catch(() => null);
            }
            return client.focus();
          }
        }
        return sw.clients.openWindow(targetUrl);
      })
  );
});

sw.addEventListener('pushsubscriptionchange', (event) => {
  event.waitUntil(
    (async () => {
      try {
        let subscription = event.newSubscription ?? null;
        if (!subscription) {
          let applicationServerKey = event.oldSubscription?.options?.applicationServerKey ?? null;
          if (!applicationServerKey) {
            const keyRes = await fetch('/api/push/vapid-public-key');
            if (keyRes.ok) {
              const keyJson = (await keyRes.json()) as { publicKey?: string };
              if (keyJson.publicKey) {
                applicationServerKey = urlBase64ToUint8Array(keyJson.publicKey);
              }
            }
          }
          if (!applicationServerKey) {
            return;
          }
          subscription = await sw.registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey
          });
        }

        await fetch('/api/push/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subscription: subscription.toJSON(),
            previousEndpoint: event.oldSubscription?.endpoint
          })
        });
      } catch {
        // Ignore transient offline renewal errors; the next app visit refreshes the subscription
      }
    })()
  );
});

sw.addEventListener('message', (event) => {
  const data = event.data;
  if (!data) return;

  if (data.type === 'SKIP_WAITING') {
    event.waitUntil(sw.skipWaiting());
    return;
  }

  if (data.type === 'SHOW_DEADLINE_NOTIFICATION' && data.payload) {
    event.waitUntil(displayDeadlineNotification(data.payload));
  }
});
