import * as mint from 'mint-server';
import type { ClientToUiEvents, UiToClientEvents } from '@shared';

const onlineEvent = 'hud:online' satisfies keyof ClientToUiEvents;

mint.onClient('hud:ready' satisfies keyof UiToClientEvents, (player) => {
    if (player.valid) mint.emitClient(player, onlineEvent, mint.Player.count);
});

function scheduleOnlineUpdate() {
    mint.setTimeout(
        () => mint.emitAllClients(onlineEvent, mint.Player.count),
        0,
    );
}

mint.on('playerConnect', scheduleOnlineUpdate);
mint.on('playerDisconnect', scheduleOnlineUpdate);
