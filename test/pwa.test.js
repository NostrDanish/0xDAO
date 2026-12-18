import test from "node:test";
import assert from "node:assert/strict";
import { scheduleServiceWorkerRegistration } from "../src/pwa.js";

test("does not schedule registration when the service worker API is unavailable", () => {
  let scheduled = false;
  const result = scheduleServiceWorkerRegistration({
    serviceWorker: null,
    protocol: "https:",
    onLoad: () => { scheduled = true; }
  });
  assert.equal(result, false);
  assert.equal(scheduled, false);
});

test("does not schedule registration on unsupported URL schemes", () => {
  let scheduled = false;
  const result = scheduleServiceWorkerRegistration({
    serviceWorker: { register() {} },
    protocol: "file:",
    onLoad: () => { scheduled = true; }
  });
  assert.equal(result, false);
  assert.equal(scheduled, false);
});

test("registers the offline shell after load on HTTP(S) origins", () => {
  let onLoad;
  const calls = [];
  const result = scheduleServiceWorkerRegistration({
    serviceWorker: { register: (path) => { calls.push(path); return Promise.resolve(); } },
    protocol: "https:",
    onLoad: (callback) => { onLoad = callback; }
  });
  assert.equal(result, true);
  assert.deepEqual(calls, []);
  onLoad();
  assert.deepEqual(calls, ["/sw.js"]);
});

test("does not let service worker registration failures break the application", async () => {
  let onLoad;
  const result = scheduleServiceWorkerRegistration({
    serviceWorker: { register: () => Promise.reject(new Error("registration blocked")) },
    protocol: "http:",
    onLoad: (callback) => { onLoad = callback; }
  });
  assert.equal(result, true);
  assert.doesNotThrow(() => onLoad());
  await new Promise((resolve) => setImmediate(resolve));
});

test("ignores a synchronous registration failure", () => {
  let onLoad;
  const result = scheduleServiceWorkerRegistration({
    serviceWorker: { register: () => { throw new Error("registration failed"); } },
    protocol: "https:",
    onLoad: (callback) => { onLoad = callback; }
  });
  assert.equal(result, true);
  assert.doesNotThrow(() => onLoad());
});
