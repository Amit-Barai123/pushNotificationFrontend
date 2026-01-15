// const { initializeApp } = require("firebase/app");

// const firebaseConfig = {
//   apiKey: "AIzaSyA1gLwcpxOJRnl88iLtLkNzfOUKoihBdOI",
//   authDomain: "push-notification-prastice.firebaseapp.com",
//   projectId: "push-notification-prastice",
//   storageBucket: "push-notification-prastice.firebasestorage.app",
//   messagingSenderId: "926637382592",
//   appId: "1:926637382592:web:1ccb3e4edd9b9593134625",
//   measurementId: "G-RG3YG38MYC"
// };

// const vapidKey = "BKGQHY3U8srDvEuTq8N5nCTVbCqjI-WAHhGnzBk_KqC9lbgGYo6YD72YRLN0iMSUHkAQXxUKor5Qtt5_tHixaoI"

// const app = initializeApp(firebaseConfig);

// const message = getMessaging(app);

// export const requestFcmToken= async ()=>{
//     return Notification.requestPermission()
//     .then((permission)=>{
//         if(permission ==="granted"){
//             return getToken(message , {vapidKey})
//         } else {
//             throw new Error("notification not granted")
//         }
//     })
//     .catch((err)=>{
//         console.log("err gtting the fcm token ", err);
//         throw err;
//     })
// }


import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyA1gLwcpxOJRnl88iLtLkNzfOUKoihBdOI",
  authDomain: "push-notification-prastice.firebaseapp.com",
  projectId: "push-notification-prastice",
  storageBucket: "push-notification-prastice.appspot.com",
  messagingSenderId: "926637382592",
  appId: "1:926637382592:web:1ccb3e4edd9b9593134625",
};

const vapidKey =
  "BKGQHY3U8srDvEuTq8N5nCTVbCqjI-WAHhGnzBk_KqC9lbgGYo6YD72YRLN0iMSUHkAQXxUKor5Qtt5_tHixaoI";

/* Initialize Firebase */
const app = initializeApp(firebaseConfig);

/* Initialize Messaging */
const messaging = getMessaging(app);

/* Request FCM Token */
export const requestFcmToken = async () => {
  try {
    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      throw new Error("Notification permission not granted");
    }

    const token = await getToken(messaging, { vapidKey });
    return token;
  } catch (error) {
    console.error("Error getting FCM token:", error);
    throw error;
  }
};

export const onMessageListner=()=>{

return  new Promise((resolve)=>{
    onMessage(messaging,(payload)=>{
      resolve(payload);
    })
  })
}
