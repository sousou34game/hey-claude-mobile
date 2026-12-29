// Notifications seulement : pas de cache, la page vient toujours du réseau.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
// iOS 18.4+ affiche la notification tout seul, les autres passent par ici (même contenu)
self.addEventListener('push', e => {
  let n = {}
  try { n = e.data.json().notification || {} } catch { /* contenu illisible */ }
  e.waitUntil(self.registration.showNotification(n.title || 'Hey Claude', { body: n.body || '', tag: n.tag, lang: 'fr', icon: './icone.png' }))
})
self.addEventListener('notificationclick', e => {
  e.notification.close()
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./')))
})
