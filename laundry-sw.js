// Persistent notifications for browsers without the Notification constructor.
self.addEventListener('notificationclick', event => {
    event.notification.close();
    const url = event.notification.data?.url;
    if (!url || new URL(url).origin !== self.location.origin) return;
    event.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true})
        .then(tabs => tabs.find(tab => tab.url === url)?.focus() || clients.openWindow(url)));
});
