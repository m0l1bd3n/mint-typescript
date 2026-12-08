<script setup lang="ts">
defineOptions({ name: 'ScreenInterface' });

defineProps<{ layer: number }>();
</script>

<template>
    <div class="screen-interface" :style="{ zIndex: layer }">
        <slot />
    </div>
</template>

<style scoped>
.screen-interface {
    width: 100vw;
    height: 100vh;
    position: absolute;
    inset: 0;
}
</style>
