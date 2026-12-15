importScripts(
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/13.5.0/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyC-F639LeJ6uqT1cPW6IMhqYRT7JwcLxqc",
  authDomain: "quantri-nhacviec-daidoi5.firebaseapp.com",
  projectId: "quantri-nhacviec-daidoi5",
  storageBucket: "quantri-nhacviec-daidoi5.firebasestorage.app",
  messagingSenderId: "266016882085",
  appId: "1:266016882085:web:ae864b20a8e89d52203c4c"
});

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  const url = new URL(
    "quantri.html#nhacviec",
    self.registration.scope
  ).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async clients => {
      for (const client of clients) {
        if (client.url.startsWith(self.registration.scope)) {
          await client.navigate(url);
          return client.focus();
        }
      }

      return self.clients.openWindow(url);
    })
  );
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;

  const data = payload.data || {};

  return self.registration.showNotification(
    data.title || "NHẮC LỊCH CÔNG TÁC",
    {
      body: data.body || "Bạn có công việc cần thực hiện.",
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      tag: data.id || "nhacviec",
      data: {
        url: "./quantri.html#nhacviec"
      }
    }
  );
});
