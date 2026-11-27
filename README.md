# Matthijs Survivors

A mobile-first, Vampire Survivors–style browser game made with plain HTML, CSS and canvas JavaScript. It has no build step and no dependencies.

## How to play
- **Move:** Drag anywhere on the screen to move with the floating joystick. On desktop you can also use WASD or the arrow keys.
- **Attacks:** Matthijs shoots automatically.
- **Waves:** A new wave starts every 30 seconds and the enemies get stronger each time. Every 5th wave has a boss.
- **Level up:** Defeated enemies drop XP cubes. When you level up, pick 1 of 3 upgrades. Each upgrade has a rarity: Common, Uncommon, Rare or Epic. Higher rarity gives a bigger boost.

## Upgrades (max level 6)
| Item | Effect | Synergy | Max-level special |
|---|---|---|---|
| Rex (herdershond) | Pet dog that bites close enemies | Loempia & Rifle | **Roedelleider**: a second dog joins, and bites stun |
| Redbull Wodka | Move speed; leaves a flame trail from Lv 3 | Snowboard & Motorcycle | **Vleugels**: blue 2x flames and a fire nova every 4s |
| Rifle | Faster attacks and more bullet damage | Rex & Pokémon cards | **Full Auto**: 3-bullet spread that pierces 2 enemies |
| Motorcycle | Bikes orbit around you (more bikes at Lv 3 and 5) | Redbull | **Hells Angels**: 4 bikes with a burning trail |
| Pokémon Cards | Each level throws one more card, one after another | Rifle | **Holo Rare**: cards home in, pierce and explode |
| Loempia | More max HP and HP regeneration | Rex | **Loempia Feest**: revive once, triple regen, healing drops |
| Snowboard | Damages enemies that touch you | Redbull | **Black Diamond**: frost aura that slows and knocks enemies back |

## Run locally
```
python -m http.server 8000
```
Then open http://localhost:8000.

## Deploy to GitHub Pages
1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Set **Source** to *Deploy from a branch*.
4. Select the `main` branch and the `/ (root)` folder.
