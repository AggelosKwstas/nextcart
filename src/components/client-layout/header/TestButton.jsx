// "use client";
// import { useEffect } from "react";
// import { pusherClient } from "@/lib/pusherClient"; // Import the shared instance
// import { testConnection } from "@/actions";

// export default function TestButton() {
//   useEffect(() => {
//     // 1. Subscribe using the shared client
//     const channel = pusherClient.subscribe("my-channel");

//     // 2. Bind to event
//     channel.bind("my-event", (data) => {
//       console.log("Received:", data);
//       alert(data.message);
//     });

//     // Cleanup: It is good practice to unsubscribe when leaving the component
//     // so you don't get duplicate alerts if you leave and come back.
//     return () => {
//       channel.unbind_all();
//       channel.unsubscribe();
//     };
//   }, []);

//   return <button onClick={() => testConnection()}>Test Pusher</button>;
// }
