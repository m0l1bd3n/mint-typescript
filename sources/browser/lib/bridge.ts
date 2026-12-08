import type { ClientToUiEvents, UiToClientEvents } from '@shared';

type BrowserListener = (value: unknown) => void;

interface WebViewBridge {
    emit(event: keyof UiToClientEvents): void;
    on(event: keyof ClientToUiEvents, listener: BrowserListener): void;
    off(event: keyof ClientToUiEvents, listener: BrowserListener): void;
}

declare global {
    interface Window {
        mint?: WebViewBridge;
        alt?: WebViewBridge;
    }
}

export function subscribeToOnline(
    update: (...args: ClientToUiEvents['hud:online']) => void,
) {
    const bridge = window.mint ?? window.alt;
    if (!bridge) {
        update(12);
        return;
    }

    const listener: BrowserListener = (count) => {
        if (
            typeof count === 'number' &&
            Number.isSafeInteger(count) &&
            count >= 0
        )
            update(count);
    };

    bridge.on('hud:online', listener);
    bridge.emit('hud:ready');
    return () => bridge.off('hud:online', listener);
}
