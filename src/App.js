// import logo from './logo.svg';
// import './App.css';
// import { useEffect, useState } from 'react';
// import { requestFcmToken , onMessageListner} from './utils/firebaseUtils';
// import { toast, ToastContainer } from 'react-toastify';

// function App() {

//   const [fcmToken, setFcmToken] = useState(null);

//   useEffect(()=>{
//     const fetchFCMToken = async ()=>{
//       try {
//         const token = await requestFcmToken();
//         setFcmToken(token);
//         console.log(token);
//       } catch (error) {
//         console.log("error getting fcm token ",error)
//       }
//     }
//     fetchFCMToken();
//   })

//   onMessageListner().then(payload=>{
//     ToastContainer(
//       <div>
//         {payload.notification.title}
//       </div>
//     )
    
//     console.log(`recived the foreground message` , payload)
//   }).catch(err=>{
//     console.log(err)
//   })

//   return (
//    <>
//    </>
//   );
// }

// export default App;







import './App.css';
import { useEffect, useState } from 'react';
import { requestFcmToken, onMessageListner } from './utils/firebaseUtils';

function App() {

  const [fcmToken, setFcmToken] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Fetch FCM token
    const fetchFCMToken = async () => {
      try {
        const token = await requestFcmToken();
        setFcmToken(token);
        console.log("FCM Token:", token);
      } catch (error) {
        console.error("Error getting FCM token", error);
      }
    };

    fetchFCMToken();

    // Foreground message listener
    onMessageListner()
      .then(payload => {
        console.log("Foreground message received:", payload);

        const newNotification = {
          title: payload.notification?.title,
          body: payload.notification?.body,
          receivedAt: new Date().toLocaleTimeString()
        };

        // Create a new div by updating state
        setNotifications(prev => [...prev, newNotification]);
      })
      .catch(err => console.error(err));

  }, []); // IMPORTANT: runs only once

  return (
    <div className="App">
      <h2>Firebase Notifications</h2>

      {notifications.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px"
          }}
        >
          <strong>{item.title}</strong>
          <p>{item.body}</p>
          <small>{item.receivedAt}</small>
        </div>
      ))}
    </div>
  );
}

export default App;
