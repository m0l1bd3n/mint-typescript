import { log, on, Player } from 'mint-client';
import { getNameOfZone } from 'natives';

on('spawned', () => {
    const { x, y, z } = Player.local.pos;
    const zone = getNameOfZone(x, y, z);
    log(`[MiNT Boilerplate] Зона спавна: ${zone}`);
});
