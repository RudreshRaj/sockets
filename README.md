# WebSockets & WebRTC Explorer

A hands-on project for learning real-time communication on the web — starting with WebSockets via Socket.IO and progressively exploring WebRTC for peer-to-peer features.

## What's Built

A real-time group chat app with:

- **Real-time messaging** — messages broadcast instantly to all connected clients via Socket.IO
- **Username system** — users set a display name on join; shown in all messages
- **Active users sidebar** — live list of connected users, updated on join/disconnect
- **Chat history** — messages persisted to a JSON file and replayed to new joiners
- **Clean separation** — socket handlers, services, and routes each in their own layer

## Tech Stack

- **Backend:** Node.js, Express, Socket.IO
- **Frontend:** Vanilla JS, HTML/CSS (no framework)
- **Persistence:** File-based JSON (`db/users.json`, `db/chat.json`)

## Project Structure

```
src/
├── app.js                    # App factory — wires Express + Socket.IO
├── config/                   # Config values
├── routes/index.js           # HTTP routes + static file serving
├── services/
│   ├── chatService.js        # Chat read/write logic
│   └── userService.js        # User CRUD logic
└── socket/
    └── handlers/
        ├── chatHandlers.js   # 'chat message' event handler
        └── userHandlers.js   # 'set username' / 'disconnect' handlers
interface/
├── index.html                # Chat UI
├── script.js                 # Socket.IO client logic
└── styles.css
db/
├── chat.json                 # Persisted messages
└── users.json                # Active users
```

## Getting Started

```bash
npm install
node index.js        # or whatever your entry point is
```

Open `http://localhost:3000` in two browser tabs to test multi-user chat.

---

## WebRTC Exploration Checklist

Things to build and understand as this project grows:

### Fundamentals
- [ ] Understand the WebRTC architecture — signaling vs. media vs. ICE
- [ ] Learn what a peer connection is (`RTCPeerConnection`)
- [ ] Understand SDP (Session Description Protocol) — offers and answers
- [ ] Understand ICE candidates and how NAT traversal works
- [ ] Set up a signaling server (reuse the existing Socket.IO server)

### Audio & Video
- [ ] Access camera and microphone with `getUserMedia`
- [ ] Stream local video to a `<video>` element
- [ ] Add local tracks to a peer connection (`addTrack`)
- [ ] Build a basic 1-on-1 video call (offer → answer → ICE exchange)
- [ ] Handle mute/unmute and camera toggle
- [ ] Display remote stream in a second `<video>` element

### Data Channels
- [ ] Open a `RTCDataChannel` between two peers
- [ ] Send text messages directly peer-to-peer (no server relay)
- [ ] Send binary data (e.g. file chunks) over a data channel
- [ ] Build a simple P2P file transfer feature

### Multi-peer
- [ ] Understand mesh vs. SFU vs. MCU topologies
- [ ] Implement a mesh group call (each peer connects to every other peer)
- [ ] Explore when a mesh breaks down and why an SFU is needed

### Infrastructure
- [ ] Set up a STUN server (use Google's public one first)
- [ ] Understand when TURN is needed (symmetric NAT)
- [ ] Self-host a TURN server (e.g. `coturn`)
- [ ] Test connectivity across different networks (mobile hotspot, VPN)

### Advanced
- [ ] Screen sharing with `getDisplayMedia`
- [ ] Record a call with `MediaRecorder`
- [ ] Implement bandwidth/bitrate constraints
- [ ] Handle reconnection and ICE restarts gracefully
- [ ] Explore `RTCPeerConnection` stats API for debugging
