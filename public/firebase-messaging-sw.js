// const { default: firebase } = require("firebase/compat/app");

// importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js");
// importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging.js");


// const firebaseConfig = {
//   apiKey: "AIzaSyA1gLwcpxOJRnl88iLtLkNzfOUKoihBdOI",
//   authDomain: "push-notification-prastice.firebaseapp.com",
//   projectId: "push-notification-prastice",
//   storageBucket: "push-notification-prastice.firebasestorage.app",
//   messagingSenderId: "926637382592",
//   appId: "1:926637382592:web:1ccb3e4edd9b9593134625",
//   measurementId: "G-RG3YG38MYC"
// };


// // Initialize Firebase
// firebase.initializeApp(firebaseConfig)
// const messaging = firebase.messaging();
// messaging.onBackgroundMessage(function (payload){
//     console.log('recived the background message' , payload)
// })


importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyA1gLwcpxOJRnl88iLtLkNzfOUKoihBdOI",
  authDomain: "push-notification-prastice.firebaseapp.com",
  projectId: "push-notification-prastice",
  storageBucket: "push-notification-prastice.appspot.com",
  messagingSenderId: "926637382592",
  appId: "1:926637382592:web:1ccb3e4edd9b9593134625"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);

  self.registration.showNotification(
    payload.notification.title,
    {
      body: payload.notification.body,
      icon: "/firebase-logo.png"
    }
  );
});
