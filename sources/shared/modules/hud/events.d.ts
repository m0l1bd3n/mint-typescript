export interface UiToClientEvents {
    'hud:ready': [];
}

export interface ClientToUiEvents {
    'hud:online': [count: number];
}
