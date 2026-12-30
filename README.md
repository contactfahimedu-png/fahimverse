# WILDVERSE – The Lost World
Browser 3D survival adventure (PC and Android), built with three.js.

## Run
`python -m http.server` then open http://localhost:8000

## Deploy
Import this repository in Vercel, preset **Other**, no build command.

## Controls
WASD move, Shift run, drag to look, E collect/tame, C campfire, B hut, F eat, R rain.

## Structure
- `js/core.js` renderer and terrain height
- `js/world.js` textures, terrain, objects
- `js/entities.js` creatures and player
- `js/render.js` lights, rain, reflection, post effects
- `js/game.js` input and game loop
- `js/features.js` save and building

## Roadmap
More chapters, boss fights, vehicles, creature evolution, multiplayer (needs a server).
