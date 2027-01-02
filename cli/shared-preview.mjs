import { readThinkingFolder } from "../adventure/read-folder.mjs";
import { turnLease } from "../game-master/tools.mjs";
import { configuredGame } from "../session/configured.mjs";
import { playtestHistory } from "./playtest-history.mjs";
import { previewCopy } from "./preview-copy.mjs";

// Load the published UAI server only when the author chooses the shared preview.
export async function startPreviewServer(directory, {send, port, assistant = true, speech, playtest}) {
  const { runServer } = await import("universal-adventure-interface/server");
  const story = readThinkingFolder(directory);
  const history = playtest ? playtestHistory(directory,directory,16) : undefined;
  try {
    const onPlaytest = history && Object.assign(history.record,{listen:history.record});
    const game = configuredGame(story, {provider:{send,assistant}, speech, onPlaytest});
    const server = await runServer({...game, port, title:story.title, leaseMs:turnLease(assistant),
      ...previewCopy(assistant,!!speech)});
    return {
      url:server.url, playtestDirectory:history?.directory,
      async close() {
        try { await server.close(); } finally { history?.close(); }
      },
    };
  } catch (error) {
    history?.close();
    throw error;
  }
}
