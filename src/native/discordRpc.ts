import { Client } from "discord-rpc";

import { config } from "./config";
import { GANGIO_ORIGIN } from "./domain";

// internal state
let rpc: Client;

export async function initDiscordRpc(name = "Gangio") {
  if (!config.discordRpc) return;

  // clean up existing client if one exists
  rpc?.removeAllListeners();

  try {
    rpc = new Client({ transport: "ipc" });

    rpc.on("ready", () =>
      rpc.setActivity({
        state: new URL(GANGIO_ORIGIN).host,
        details: "Chatting with others",
        largeImageKey: "qr",
        largeImageText: `Join ${name}!`,
        buttons: [
          {
            label: `Join ${name}`,
            url: `${GANGIO_ORIGIN}/`,
          },
        ],
      }),
    );

    rpc.on("disconnected", reconnect);

    rpc.login({ clientId: "1489984407849799732" });
  } catch (err) {
    reconnect();
  }
}

const reconnect = () => setTimeout(() => initDiscordRpc(), 1e4);

export async function destroyDiscordRpc() {
  rpc?.destroy();
}
