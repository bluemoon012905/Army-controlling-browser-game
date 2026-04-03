# Army-controlling-browser-game
a small strategy game that a child version of me would've loved 

states:

starting page, contains a start button. 
games starts. starting units + starting money. fight random enemy. 
reward after vict, money, captured people units. 
random enemy vs shop vs rest next stop. 
if enemy, fight enemy, get reward, and continue. 
    there will be different enemy types. 
        siege
        field
        defense
if shop, able to spend money, and continue
if rest, able to covert captured people into army, or heal existing army. 

if all army dies, game ends. a score is given. 
enemy gets harder as time goes on. 



we will be using a factory decoder system. 
We will have dynamic unit making, based on the weapons/ability given to them. 
so, there will be:

Items: 
    weapons
    armor
ability:
    stats based ability 
    action based ability

soldier: 
    which holds the infomration
    it will have an inventory for three items: 
    left hand weapon
    right hand weapon
    armor

    and 3 slots for action based ability. these would be linked to keys on the keyboard (q, w, e)
    and 3 slots for stats based ability, these are passive and only chagne the stat of a soldier 
    a user is able to name a soldier type they created. they cost the total money of the skills + items for the user. 

## Current code structure

This repo is now scaffolded as a static site for GitHub Pages.

Top-level flow:

- `boot`
- `main_menu`
- `playing`
- `paused`
- `game_over`

Gameplay loop inside `playing`:

- `input`
- `simulate`
- `resolve`
- `render`

Folders:

- `index.html` - static site entry point
- `src/main.js` - app bootstrap
- `src/styles.css` - page styling
- `src/systems/core/` - generic state machine + fixed-step loop
- `src/systems/app/` - top-level app states and app orchestration
- `src/systems/gameplay/` - campaign state and route progression
- `src/systems/units/` - item and ability catalogs plus soldier factory decoder
- `src/ui/` - DOM rendering for each app state

Next build steps:

1. Replace mock encounter resolution with actual battle simulation.
2. Add a unit designer UI for creating custom soldier templates.
3. Split combat, shop, and rest into their own dedicated gameplay substates.
