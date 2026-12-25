# GOA LIFE — Browser multiplayer game

Browser frontend (Babylon.js) plus real-time multiplayer synchronization using Socket.IO. Players in the same server instance see each other's avatars move in the Goa scene.

## Deploy frontend to Vercel
1. Push this folder to a Git repository.
2. Import the repository in Vercel. Framework preset: **Other**. Root directory: project root.
3. `vercel.json` serves the static client.
4. After deploying the multiplayer server, edit `client/config.js` and set `window.GOA_SERVER_URL` to its HTTPS URL (e.g. `https://goa-life-multiplayer.onrender.com`). Commit and redeploy Vercel.

## Deploy multiplayer server (Render)
Vercel is suitable for the static browser client, but its serverless functions are not a persistent Socket.IO/WebSocket server. Host the game socket server separately.
1. Deploy this repository to Render using included `render.yaml` (or create a Node web service with root directory `server`, build `npm install`, start `npm start`).
2. Set `CLIENT_ORIGIN` to your Vercel origin, e.g. `https://your-game.vercel.app`. For multiple origins, comma-separate them.
3. Copy Render service URL and put it into `client/config.js` as `window.GOA_SERVER_URL`. Redeploy frontend.
4. Test `/health`; it should return JSON with `status: ok`.

## Local run
Terminal A: `cd server && npm install && npm start` (server on port 2567).
Terminal B: `python3 -m http.server 8080 --directory client` then open `http://localhost:8080` in multiple browser windows. `client/config.js` defaults to localhost.

## Multiplayer behavior included
- Socket.IO connections, join roster, disconnect cleanup.
- Server broadcasts player location; clients render remote avatars in the 3D scene.
- Shared room is the single game world on this server.

## Controls
WASD / arrows, or on-screen direction pad; E interacts; Rent opens vehicle choices.

## Scope note
This is a multiplayer-enabled game build, but not a fully finished commercial MMO: assets are procedural primitives, state is not persistent across restarts, no voice chat or matchmaking is included, and gameplay actions/economy are currently client-side. Use a production authoritative server, persistence, rate limits, authentication, and content moderation before public launch.

## Indian meme-style event voices
- Original Hinglish voice lines are generated with the browser SpeechSynthesis API (not copied/copyrighted meme audio clips).
- Driving triggers occasional voice reactions; rentals, cafe/shop actions and club entry trigger event lines.
- The `FIGHT EVENT` button triggers playful, non-graphic confrontation reactions and offers taunt/walk-away choices.
- `VOICES ON/OFF` toggles narration. Audio may require the player to interact/click first and depends on browser-installed Hindi voices.
