<script setup lang="ts">
import ScreenInterface from '@/components/Interface.vue';
import OnlineHud from '@/components/OnlineHud.vue';
</script>

<template>
    <ScreenInterface :layer="0" class="hud-layer">
        <OnlineHud />
    </ScreenInterface>
</template>

<style scoped>
.hud-layer {
    pointer-events: none;
}
</style>
