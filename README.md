# PW RACERS

A React + TypeScript starter for the PW RACERS arcade-racing game concept.

## Included
- All 8 requested characters with departments/interests and custom dialogue lines.
- Character selection garage.
- Character intro, random race line, and optional browser text-to-speech.
- Lobby UI with 8 player slots and room-code input.
- Race briefing screen and responsive dark racing-themed UI.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## GitHub
Create a repository named `pw-racers`, then upload these project files or push the folder using Git.

## Important scope note
This is a working frontend starter, not yet a complete online 3D multiplayer racing game. The lobby currently demonstrates the interface; room creation/joining is not connected to a backend, and the race briefing is not a live 3D race. To enable real 8-player online races, add Supabase authentication/room management and a trusted realtime game server that validates movement, checkpoints, power-ups, and finishing positions. Add original 3D car/character assets and racing physics in the next development phase.
