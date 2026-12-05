# Game State and Level Flow

The game is organized around a small set of player-facing states and a level-specific simulation.

## Main states

- **Ready / active:** the player can interact with the field controls while ions move through the tube.
- **Paused:** simulation progress is suspended until play resumes.
- **Won:** the level objective has been reached.
- **Lost:** too many ions have been lost or the level's failure condition has been met.

## Level progression

Level 1 introduces the shuttle-weft field with a simpler two-node layout. Level 2 adds another control node, moving warp-thread hazards, and two output chutes. The level controls allow the player to move between the available stages.

## Restart behavior

Restarting a level should reset its simulation progress and counters to that level's starting conditions. It should not be interpreted as advancing to the next level. Use the in-game restart control when experimenting with a different field setting.
