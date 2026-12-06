## Description

PAYDAY 2 Heistelago is a **randomizer** for **PAYDAY 2** built on [Archipelago](https://archipelago.gg), a multi-game system where each player's items are scattered across everyone else's games.

**Heists** and **difficulties** are locked behind items found across the multiworld. Securing bags and completing heists send checks to other players. The goal: reach a chosen **infamy rank**. Vanilla gameplay is untouched, only the road through Crime.net changes.

## Features

- Heists and difficulties unlocked as items are received (Progressive Difficulty, from Normal to Death Sentence)
- Checks sent by completing a heist on each difficulty and by reaching secured bag thresholds
- Bonus items (keycard, body bag, extra pager...) and traps sent by other players, with a different effect in stealth and loud
- Separate save profile: the player's normal progress is never touched
- Cleaned-up menus (online entries removed) and a status screen showing goal progress
- Configurable YAML options: owned DLC, starting heists, max difficulty, goal infamy rank, XP multiplier, trap percentage...

## Technical stack

- **In-game mod:** Lua (SuperBLT)
- **APWorld:** Python (items, locations, logic and options for Archipelago)
- **Client:** Python, talking to the game through JSON files exchanged about once per second (PAYDAY 2's Lua can't open a network connection)
