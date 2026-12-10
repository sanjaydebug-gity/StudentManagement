import { io } from "socket.io-client";
import { API_URL, getAuthToken } from "./StudentApi";

const socketUrl =
  import.meta.env.VITE_SOCKET_URL ||
  new URL(API_URL, window.location.origin).origin;

const socket = io(socketUrl, {
  withCredentials: true,
  autoConnect: false,
  auth: (cb) => {
    cb({ token: getAuthToken() });
  },
});

export default socket;
