// Check both engine and preview types against the published UAI package.
import type { GameEngine } from "universal-adventure-interface";
import { configuredGame, engine } from "../../api/engine.ts";

const thinking:GameEngine = engine;
export { thinking };

import type { GameOptions } from "universal-adventure-interface/server";
export const preview: (...args: Parameters<typeof configuredGame>) => GameOptions = configuredGame;
