import axios from "axios";
import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;
const user = JSON.parse(localStorage.getItem("user"));

const echo = new Echo({
  broadcaster: "reverb",
  key: import.meta.env.VITE_REVERB_APP_KEY,
  wsHost: import.meta.env.VITE_REVERB_HOST,
  wsPort: import.meta.env.VITE_REVERB_PORT ?? 6001,
  forceTLS: false,
  encrypted: false,
  enabledTransports: ["ws", "wss"],
  authEndpoint: "http://localhost:8000/broadcasting/auth", // 👈 penting!
  auth: {
    headers: user
      ? {
          Authorization: `Bearer ${user.token}`,
        }
      : {},
  },
});

// echo.connector?.pusher?.connection.bind("connected", () => {
//   console.log("✅ Connected to Reverb server");
//   console.log("Socket ID:", echo.socketId());
// });

export default echo;
