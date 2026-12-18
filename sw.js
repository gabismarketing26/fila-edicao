// Service worker mínimo: só torna a página instalável. Não guarda dados do ClickUp.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
