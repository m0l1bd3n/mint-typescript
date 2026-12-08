import * as mint from 'mint-client';
import { resourceName } from 'mint-shared';
import type { ClientToUiEvents, UiToClientEvents } from '@shared';

const readyEvent = 'hud:ready' satisfies keyof UiToClientEvents;
const onlineEvent = 'hud:online' satisfies keyof ClientToUiEvents;

let hud: mint.WebView | undefined;
let hudReady = false;

function showHud() {
    if (hud?.valid) return;

    hudReady = false;
    const view = new mint.WebView(
        'http://resource/dist/browser/index.html',
        true,
    );
    hud = view;
    view.inputRegions = [];
    view.on(readyEvent, () => {
        hudReady = true;
        mint.emitServer(readyEvent);
    });
}

mint.on('spawned', showHud);
mint.on('resourceStart', (name) => {
    if (name === resourceName && mint.Player.local?.isSpawned) showHud();
});

mint.onServer(onlineEvent, (count) => {
    if (
        hudReady &&
        hud?.valid &&
        typeof count === 'number' &&
        Number.isSafeInteger(count) &&
        count >= 0
    ) {
        hud.emit(onlineEvent, count);
    }
});

mint.on('resourceStop', (name) => {
    if (name !== resourceName) return;

    if (hud?.valid) hud.destroy();
    hud = undefined;
    hudReady = false;
});
