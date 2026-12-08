import * as mint from 'mint-server';

mint.on('playerConnect', (player) => {
    if (!player.valid || player.isSpawned) return;
    player.model = 'mp_m_freemode_01';
    player.spawn(-1037.7, -2737.9, 20.2);
});

mint.on('playerSpawn', (player) => {
    player.health = player.maxHealth;
    player.armour = player.maxArmour;
});
