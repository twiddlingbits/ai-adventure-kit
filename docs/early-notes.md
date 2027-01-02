This are instructions / thoughts for you the AI to turn into a requirements document
- This replaces what we were calling "adaptive" (vs classic)
- we need a better name, perhaps you can come up with some suggestions

## requirements docs
Currently we have one game requirements doc:
C:\ai_adventure\GAME_REQUIREMENTS.md

- i recommend we create a new folder "requirements" in docs
- we split the current doc into "common" and "classic" files
- we create a new "thinking" for the thinking requirements

I am not sure how much of the code we wrote for classic applies to this thinking.  That is something i want you to think about and recommend if we should extend the current game engine, or simply have two game engines - one for classic, one for thinking.  that is tbd, but an important early decision

## Thinking Shape
The general philosophy is to allow the AI to be a full on thinking Game Master, that players the role of the GM, acts the parts of the NPCs, and

### Some of the Context We Would Provide

- **Instructions on what the GM does** - Explain the Agents Role, what it should do each Turn.  My goal is that the agent play a thinking and creative role.  It will read the adventure files (see below) and use it to run the adventure.  Follow the quest as described, but improvise and be expressive and guide the player through the quest.  Allow invention and detail changes as it sees fit to improve the game, while not loosing the spirit and the puzzles of the adventure.
- **Plain Language English version of the Adventure.**  Akin to how a D&D module is written, although for our game mechanics. For you to get an idea, i have downloaded some D&D modules that you can study here (C:\ai_adventure\.git\dd-modules) , but we should not commit them  and you review them and save a representative example as an MD file for us to use.  Record relevant observations that are applicable to our requirements for a good adventure description. Should include instruction to the the DM, descriptions and instructions for the player.
- To help wit context use, we could segment the game description into  sections that are self contained so that the can all be in context

### Tools We  Provide

We provide tools for the agent to use so that  it can keep track of what's going on and things that   it commonly makes as a mistake on are handeld with code.  Example:
- **a place for it to keep notes.**  If all AIs have a text file they can use, we dont need to provide a tool, just " **Instructions on what the GM does** " on when it should keep notes
- **Inventory** - what is the player carrying -- add/remove/inspect/etc
- **current location** - where is the player.  The description from the "Plain Language English version of the Adventure".
- **Items in the current location** - add/remove/their description/etc
- **mechanical puzzles** - are there puzzles that are essentially state machines or code that the GM can rely on
- **review the capabilities of our "classic" engine**.  what is the minimum we would want to provide as resources for the agent GM to use, but not to control it.
- **What else would useful?** turn log?

Think about how an agent will approach this problem and what tools do we need to provide to help it, but not do the game for it?

### Per Turn Context
You think, research if helpful,  and propose, but things like: system prompt, summarized history of game turns with essential facts; without duplicating info not in the adventure description.

