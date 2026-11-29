
import express from "express";
import cors from "cors";
import http from "node:http";
import jwt from "jsonwebtoken";
import { WebSocket, WebSocketServer } from "ws";

import authRoutes from "./routes/authRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import db from "./config/db.js";

const app = express();
const server = http.createServer(app);
const roomServer = new WebSocketServer({ noServer: true, maxPayload: 64 * 1024 });
const roomMembers = new Map();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/reviews", reviewRoutes);

const PORT = process.env.PORT || 5000;

const sendRoomMessage = (socket, message) => {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
  }
};

server.on("upgrade", (request, socket, head) => {
  let url;
  try {
    url = new URL(request.url, `http://${request.headers.host}`);
  } catch {
    socket.destroy();
    return;
  }

  if (url.pathname !== "/api/rooms") {
    socket.destroy();
    return;
  }

  const sessionId = Number(url.searchParams.get("sessionId"));
  if (!Number.isInteger(sessionId) || sessionId < 1) {
    socket.write("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
    socket.destroy();
    return;
  }

  roomServer.handleUpgrade(request, socket, head, roomSocket => {
    roomSocket.sessionId = sessionId;
    roomSocket.userId = null;
    let authenticated = false;
    let members;
    const roomKey = String(sessionId);

    const addToRoom = userId => {
      roomSocket.userId = userId;
      const roomKey = String(sessionId);
      members = roomMembers.get(roomKey);
      if (!members) {
        members = new Set();
        roomMembers.set(roomKey, members);
      }

      for (const existing of members) {
        if (existing.userId === userId) {
          members.delete(existing);
          existing.close(4001, "Reconnected from another tab");
        }
      }

      const peers = Array.from(members);
      members.add(roomSocket);
      sendRoomMessage(roomSocket, { type: "ready", peerConnected: peers.length > 0 });
      for (const peer of peers) {
        sendRoomMessage(peer, { type: "peer-joined" });
        sendRoomMessage(roomSocket, { type: "peer-joined" });
      }
    };

    roomSocket.on("message", async rawMessage => {
        let message;
        try {
          message = JSON.parse(rawMessage.toString());
        } catch {
          sendRoomMessage(roomSocket, { type: "error", message: "Invalid signaling message" });
          return;
        }

        if (!authenticated) {
          if (message.type !== "authenticate" || typeof message.token !== "string") {
            roomSocket.close(1008, "Authentication required");
            return;
          }
          try {
            const user = jwt.verify(message.token, process.env.JWT_SECRET);
            const userId = Number(user.id);
            const [sessions] = await db.execute(
              `SELECT s.id
               FROM sessions s
               JOIN swap_requests sr ON sr.id = s.request_id
               WHERE s.id = ?
                 AND s.status = 'scheduled'
                 AND (sr.sender_id = ? OR sr.receiver_id = ?)
               LIMIT 1`,
              [sessionId, userId, userId]
            );
            if (!sessions.length) {
              roomSocket.close(1008, "Not a session participant");
              return;
            }
            authenticated = true;
            addToRoom(userId);
          } catch {
            roomSocket.close(1008, "Invalid authentication");
          }
          return;
        }

        if (!["offer", "answer", "ice-candidate"].includes(message.type) || !message.data) {
          sendRoomMessage(roomSocket, { type: "error", message: "Unsupported signaling message" });
          return;
        }

        for (const peer of members) {
          if (peer !== roomSocket) {
            sendRoomMessage(peer, {
              type: message.type,
              data: message.data
            });
          }
        }
    });

    const authenticationTimeout = setTimeout(() => {
      if (!authenticated) roomSocket.close(1008, "Authentication timeout");
    }, 10000);
    roomSocket.on("close", () => {
      clearTimeout(authenticationTimeout);
      if (!members || !members.delete(roomSocket)) return;
      for (const peer of members) {
        sendRoomMessage(peer, { type: "peer-left" });
      }
      if (!members.size) roomMembers.delete(roomKey);
    });
    roomSocket.on("error", error => console.error("Room WebSocket error:", error));
  });
});

server.listen(PORT, () => {
  console.log(`SkillCampus backend running on port ${PORT}`);
});
