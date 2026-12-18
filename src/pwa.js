const HTTP_PROTOCOLS = new Set(["http:", "https:"]);

/**
 * Schedule offline-shell registration without coupling it to signer availability.
 * Registration is best-effort: a failure must never prevent the app from rendering.
 */
export function scheduleServiceWorkerRegistration({ serviceWorker, protocol, onLoad } = {}) {
  if (!serviceWorker || typeof serviceWorker.register !== "function") return false;
  if (!HTTP_PROTOCOLS.has(protocol) || typeof onLoad !== "function") return false;

  onLoad(() => {
    try {
      Promise.resolve(serviceWorker.register("/sw.js")).catch(() => {});
    } catch {
      // Offline support is an enhancement; keep the application usable without it.
    }
  });

  return true;
}
