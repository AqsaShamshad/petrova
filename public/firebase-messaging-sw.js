importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDACG5jW8v_fElqNufyH7iSpUJn0ccyVpE",
  authDomain: "lapfarm-52955.firebaseapp.com",
  projectId: "lapfarm-52955",
  storageBucket: "lapfarm-52955.appspot.com",
  messagingSenderId: "160346988401",
  appId: "1:160346988401:web:29913f8357de47257da0d0",
});

const messaging = firebase.messaging();

// messaging.onBackgroundMessage((payload) => {
//   console.log("Background message:", payload);
//   self.registration.showNotification(payload.notification.title, {
//     body: payload.notification.body,
//     icon: "/icons/icon-192x192.png",
//   });
// });
